import React, { useEffect, useState } from 'react';
import { siteConfig } from '../../config/site';
import { Send, AlertCircle, CheckCircle2, Mail } from 'lucide-react';
import { withBase } from '../../utils/url';

const serviceInterests = [
  'AWS Cloud Migration',
  'Cloud Infrastructure',
  'DevOps & Automation',
  'Security',
  'Backup & Disaster Recovery',
  'Data & Analytics',
  'Cost Optimization',
  'Managed Cloud Services',
  'Careers & Opportunities',
  'General Consultation',
];

export const ContactForm: React.FC = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [interest, setInterest] = useState('AWS Cloud Migration');
  const [requirements, setRequirements] = useState('');
  const [consent, setConsent] = useState(false);

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const paramInterest = params.get('interest');
    if (paramInterest) {
      const matched = serviceInterests.find((opt) =>
        opt.toLowerCase().includes(paramInterest.toLowerCase())
      );
      if (matched) setInterest(matched);
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!fullName.trim() || !email.trim() || !company.trim() || !requirements.trim()) {
      setStatus('error');
      setErrorMessage('Please complete all required fields before submitting.');
      return;
    }

    if (!consent) {
      setStatus('error');
      setErrorMessage('Please confirm consent so we can respond to your inquiry.');
      return;
    }

    const endpoint = siteConfig.contact.formEndpoint;

    // Static hosting fallback: if no third-party form endpoint is configured,
    // open a pre-populated mailto draft rather than faking an API submission.
    if (!endpoint) {
      const targetEmail = siteConfig.contact.email || 'contact@ecocloudtech.example';
      const subject = encodeURIComponent(`[Ecocloud Tech Inquiry] ${interest} — ${company}`);
      const body = encodeURIComponent(
        `Full Name: ${fullName}\nBusiness Email: ${email}\nCompany: ${company}\nPhone: ${phone || 'Not provided'}\nService Interest: ${interest}\n\nProject Requirements:\n${requirements}`
      );
      window.location.href = `mailto:${targetEmail}?subject=${subject}&body=${body}`;
      return;
    }

    setStatus('submitting');
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          fullName,
          email,
          company,
          phone,
          interest,
          requirements,
        }),
      });

      if (!response.ok) {
        throw new Error(`Submission failed with status ${response.status}`);
      }

      setStatus('success');
      setFullName('');
      setEmail('');
      setCompany('');
      setPhone('');
      setRequirements('');
      setConsent(false);
    } catch {
      setStatus('error');
      setErrorMessage(
        'We could not deliver your request through the form endpoint. Please try again or email us directly.'
      );
    }
  };

  const hasEndpoint = Boolean(siteConfig.contact.formEndpoint);

  return (
    <form onSubmit={handleSubmit} noValidate className="glass-panel rounded-3xl p-6 sm:p-8 space-y-5">
      {!hasEndpoint && (
        <div className="p-3.5 rounded-xl bg-[#00C8FF]/10 border border-[#00C8FF]/30 text-xs text-[#E2E8F0] flex items-start gap-2.5">
          <Mail className="w-4 h-4 text-[#00C8FF] shrink-0 mt-0.5" aria-hidden="true" />
          <span>
            Static Email Draft Mode: Submitting this form opens your email client pre-addressed to{' '}
            <strong className="text-white">{siteConfig.contact.email}</strong>. Configure{' '}
            <code className="text-[#00C8FF]">formEndpoint</code> in{' '}
            <code className="text-[#00C8FF]">src/config/site.ts</code> to enable direct API delivery.
          </span>
        </div>
      )}

      {status === 'success' && (
        <div role="status" className="p-4 rounded-xl bg-[#5CE65C]/15 border border-[#5CE65C]/40 text-sm text-[#E2E8F0] flex items-start gap-2.5">
          <CheckCircle2 className="w-5 h-5 text-[#5CE65C] shrink-0 mt-0.5" aria-hidden="true" />
          <span>Thank you. Your inquiry has been received by the Ecocloud Tech team.</span>
        </div>
      )}

      {status === 'error' && errorMessage && (
        <div role="alert" className="p-4 rounded-xl bg-red-500/15 border border-red-400/40 text-sm text-red-200 flex items-start gap-2.5">
          <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{errorMessage}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="fullName" className="block text-xs font-semibold text-[#E2E8F0] mb-1.5">
            Full Name <span className="text-[#FF9900]">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Jordan Taylor"
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#020817]/80 border border-[#233957] text-sm text-white placeholder-[#64748B] focus:border-[#00C8FF] focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-xs font-semibold text-[#E2E8F0] mb-1.5">
            Business Email <span className="text-[#FF9900]">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@company.com"
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#020817]/80 border border-[#233957] text-sm text-white placeholder-[#64748B] focus:border-[#00C8FF] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="company" className="block text-xs font-semibold text-[#E2E8F0] mb-1.5">
            Company Name <span className="text-[#FF9900]">*</span>
          </label>
          <input
            id="company"
            name="company"
            type="text"
            required
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Acme Enterprise Inc."
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#020817]/80 border border-[#233957] text-sm text-white placeholder-[#64748B] focus:border-[#00C8FF] focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="phone" className="block text-xs font-semibold text-[#E2E8F0] mb-1.5">
            Phone Number <span className="text-[#A8B4C9] font-normal">(Optional)</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+1 (555) 000-0000"
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#020817]/80 border border-[#233957] text-sm text-white placeholder-[#64748B] focus:border-[#00C8FF] focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label htmlFor="interest" className="block text-xs font-semibold text-[#E2E8F0] mb-1.5">
          Service Interest
        </label>
        <select
          id="interest"
          name="interest"
          value={interest}
          onChange={(e) => setInterest(e.target.value)}
          className="w-full px-3.5 py-2.5 rounded-xl bg-[#020817] border border-[#233957] text-sm text-white focus:border-[#00C8FF] focus:outline-none"
        >
          {serviceInterests.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="requirements" className="block text-xs font-semibold text-[#E2E8F0] mb-1.5">
          Project Requirements <span className="text-[#FF9900]">*</span>
        </label>
        <textarea
          id="requirements"
          name="requirements"
          rows={4}
          required
          value={requirements}
          onChange={(e) => setRequirements(e.target.value)}
          placeholder="Tell us about your current infrastructure, target timeline, and cloud objectives..."
          className="w-full px-3.5 py-2.5 rounded-xl bg-[#020817]/80 border border-[#233957] text-sm text-white placeholder-[#64748B] focus:border-[#00C8FF] focus:outline-none"
        />
      </div>

      <div className="flex items-start gap-2.5">
        <input
          id="consent"
          name="consent"
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-1 h-4 w-4 rounded border-[#233957] bg-[#020817] text-[#FF9900] focus:ring-[#00C8FF]"
        />
        <label htmlFor="consent" className="text-xs text-[#A8B4C9] leading-relaxed">
          I agree to allow Ecocloud Tech to use the submitted details to respond to my cloud consultation inquiry in accordance with the{' '}
          <a href={withBase('/privacy-policy/')} className="text-[#00C8FF] underline hover:text-white">
            Privacy Policy
          </a>
          .
        </label>
      </div>

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="w-full btn-primary py-3.5 px-6 rounded-xl text-sm inline-flex items-center justify-center gap-2 disabled:opacity-60"
      >
        <Send className="w-4 h-4" aria-hidden="true" />
        <span>
          {status === 'submitting'
            ? 'Sending Request...'
            : hasEndpoint
            ? 'Send Consultation Request'
            : 'Prepare Consultation Email'}
        </span>
      </button>
    </form>
  );
};

