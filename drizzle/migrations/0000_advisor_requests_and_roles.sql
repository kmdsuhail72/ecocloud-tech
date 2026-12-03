CREATE TYPE public.app_role AS ENUM ('admin');

CREATE TABLE public.user_roles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role public.app_role NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, role)
);
GRANT SELECT ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can read their own roles" ON public.user_roles
  FOR SELECT TO authenticated USING (auth.uid() = user_id);

CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role public.app_role)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role)
$$;

-- Grant admin to the team email once it is confirmed (email sign-up confirmation or Google sign-in).
CREATE OR REPLACE FUNCTION public.grant_team_admin()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF lower(NEW.email) = 'idris@ecocloud.in' AND NEW.email_confirmed_at IS NOT NULL THEN
    INSERT INTO public.user_roles (user_id, role) VALUES (NEW.id, 'admin')
    ON CONFLICT (user_id, role) DO NOTHING;
  END IF;
  RETURN NEW;
END;
$$;

CREATE TRIGGER on_auth_user_team_admin
AFTER INSERT OR UPDATE OF email_confirmed_at ON auth.users
FOR EACH ROW EXECUTE FUNCTION public.grant_team_admin();

CREATE TABLE public.advisor_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  name text NOT NULL CHECK (char_length(name) BETWEEN 2 AND 100),
  email text NOT NULL CHECK (char_length(email) BETWEEN 3 AND 255),
  company text NOT NULL DEFAULT '' CHECK (char_length(company) <= 120),
  industry text NOT NULL CHECK (char_length(industry) <= 80),
  company_size text NOT NULL CHECK (char_length(company_size) <= 20),
  hosting text NOT NULL CHECK (char_length(hosting) <= 60),
  goals text NOT NULL CHECK (char_length(goals) <= 2000),
  current_setup text NOT NULL CHECK (char_length(current_setup) <= 2000),
  priorities text[] NOT NULL DEFAULT '{}',
  plan jsonb NOT NULL,
  status text NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'closed'))
);
GRANT INSERT ON public.advisor_requests TO anon, authenticated;
GRANT SELECT, UPDATE ON public.advisor_requests TO authenticated;
GRANT ALL ON public.advisor_requests TO service_role;
ALTER TABLE public.advisor_requests ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit an advisor request" ON public.advisor_requests
  FOR INSERT TO anon, authenticated WITH CHECK (status = 'new');
CREATE POLICY "Admins can view advisor requests" ON public.advisor_requests
  FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins can update advisor requests" ON public.advisor_requests
  FOR UPDATE TO authenticated USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE INDEX advisor_requests_created_at_idx ON public.advisor_requests (created_at DESC);