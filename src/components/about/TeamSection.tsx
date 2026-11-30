import React, { useMemo, useState } from 'react';
import {
  teamMembers,
  teamConfig,
  type TeamMember,
} from '../../data/team';
import { Linkedin, Info, Users } from 'lucide-react';
import { withBase } from '../../utils/url';

interface TeamSectionProps {
  isDev: boolean;
}

const filterCategories = [
  'All Team',
  'Cloud & Infrastructure',
  'DevOps',
  'Security',
  'Data & AI',
  'Business',
] as const;

const departmentColor: Record<string, string> = {
  'Cloud & Infrastructure': '#00C8FF',
  DevOps: '#FF9900',
  Security: '#66E6A0',
  'Data & AI': '#9561FF',
  Business: '#38BDF8',
};

export const TeamSection: React.FC<TeamSectionProps> = ({ isDev }) => {
  const [selectedDept, setSelectedDept] = useState<string>('All Team');
  const showDemo = isDev ? teamConfig.showDemoProfilesInDev : teamConfig.showDemoProfilesInProd;

  const visibleMembers = useMemo(() => {
    return teamMembers
      .filter((m) => (m.isPlaceholder ? showDemo : true))
      .sort((a, b) => a.order - b.order);
  }, [showDemo]);

  const hasDemoEntries = visibleMembers.some((m) => m.isPlaceholder);

  const filteredMembers = useMemo(() => {
    if (selectedDept === 'All Team') return visibleMembers;
    return visibleMembers.filter((m) => m.department === selectedDept);
  }, [visibleMembers, selectedDept]);

  const [featuredId, setFeaturedId] = useState<string>(visibleMembers[0]?.id || '');

  const featuredMember: TeamMember | undefined =
    filteredMembers.find((m) => m.id === featuredId) || filteredMembers[0];

  const handleFilterChange = (dept: string) => {
    setSelectedDept(dept);
    const nextList =
      dept === 'All Team'
        ? visibleMembers
        : visibleMembers.filter((m) => m.department === dept);
    if (nextList[0]) setFeaturedId(nextList[0].id);
  };

  return (
    <section id="team" className="py-16 sm:py-24 scroll-mt-24">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#00C8FF] mb-2">
            Meet Our Team
          </p>
          <h2 className="heading-section font-heading font-bold text-[#F5F9FF] mb-3">
            The Minds Behind the Cloud.
          </h2>
          <p className="text-base sm:text-lg text-[#A7B7CC] leading-relaxed">
            Our team brings together cloud engineering, cybersecurity, DevOps, business consulting, and customer-focused expertise to help organizations achieve their technology goals.
          </p>
        </div>

        {hasDemoEntries && (
          <div className="mb-8 p-4 rounded-2xl bg-[#FF9900]/10 border border-[#FF9900]/40 text-xs sm:text-sm text-[#F5F9FF] flex items-start gap-3">
            <Info className="w-4 h-4 text-[#FF9900] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <strong>Demo Team Profiles (Development Preview):</strong> The eight team profiles below are fictional placeholders stored in{' '}
              <code className="text-[#00C8FF]">src/data/team.ts</code>. They are hidden automatically in production builds until replaced with approved employee profiles.
            </div>
          </div>
        )}

        {visibleMembers.length === 0 ? (
          <div className="surface-card-elevated rounded-3xl p-8 text-center max-w-2xl mx-auto">
            <div className="w-12 h-12 rounded-2xl bg-[#00C8FF]/10 border border-[#00C8FF]/30 flex items-center justify-center text-[#00C8FF] mx-auto mb-4">
              <Users className="w-6 h-6" aria-hidden="true" />
            </div>
            <h3 className="font-heading text-xl font-bold text-[#F5F9FF] mb-2">
              Team Directory Updating
            </h3>
            <p className="text-sm text-[#A7B7CC] leading-relaxed">
              Verified team member profiles are currently being prepared for public release. Please connect with our leadership or reach out through the Contact page for project inquiries.
            </p>
          </div>
        ) : (
          <>
            {/* Mobile Filter Dropdown */}
            <div className="md:hidden mb-6">
              <label htmlFor="team-dept-select" className="block text-xs font-semibold text-[#A7B7CC] mb-2">
                Filter by Department
              </label>
              <select
                id="team-dept-select"
                value={selectedDept}
                onChange={(e) => handleFilterChange(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-[#030712] border border-[#1E324D] text-sm text-[#F5F9FF] focus:border-[#00C8FF] focus:outline-none"
              >
                {filterCategories.map((dept) => (
                  <option key={dept} value={dept}>
                    {dept}
                  </option>
                ))}
              </select>
            </div>

            {/* Desktop Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter team members by department"
              className="hidden md:flex flex-wrap gap-2 mb-8 p-1.5 rounded-2xl bg-[#030712]/80 border border-[#1E324D] w-fit"
            >
              {filterCategories.map((dept) => {
                const active = selectedDept === dept;
                return (
                  <button
                    key={dept}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleFilterChange(dept)}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                      active
                        ? 'bg-[#14122B] text-[#F5F9FF] border border-[#00C8FF]/60 shadow-[0_0_16px_-4px_rgba(0,200,255,0.4)]'
                        : 'text-[#A7B7CC] hover:text-[#F5F9FF] border border-transparent'
                    }`}
                  >
                    {dept}
                  </button>
                );
              })}
            </div>

            {/* Desktop Asymmetric Spotlight + Cards | Mobile Swipeable Row */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left: Featured Profile Spotlight */}
              {featuredMember && (
                <div className="lg:col-span-5 surface-gradient-panel rounded-3xl p-6 sm:p-8">
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#1E324D] bg-[#071127] mb-5">
                    <img
                      src={withBase(featuredMember.image)}
                      alt={`${featuredMember.name} — ${featuredMember.role}`}
                      className="w-full h-full object-cover"
                    />
                    <span
                      className="absolute top-3 left-3 px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-[#030712]/85 border backdrop-blur-sm"
                      style={{
                        borderColor: `${departmentColor[featuredMember.department] || '#00C8FF'}66`,
                        color: departmentColor[featuredMember.department] || '#00C8FF',
                      }}
                    >
                      {featuredMember.department}
                    </span>
                  </div>
                  <h3 className="font-heading text-2xl font-bold text-[#F5F9FF]">
                    {featuredMember.name}
                  </h3>
                  <p className="text-sm font-semibold text-[#FF9900] mt-1 mb-3">
                    {featuredMember.role}
                  </p>
                  <p className="text-sm text-[#A7B7CC] leading-relaxed">{featuredMember.bio}</p>

                  {featuredMember.linkedin && (
                    <a
                      href={featuredMember.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#00C8FF] hover:text-[#F5F9FF]"
                    >
                      <Linkedin className="w-4 h-4" aria-hidden="true" />
                      <span>LinkedIn Profile</span>
                    </a>
                  )}
                </div>
              )}

              {/* Right: Selectable Team Cards (Swipeable on mobile, Grid on desktop) */}
              <div className="lg:col-span-7 flex lg:grid lg:grid-cols-2 gap-4 overflow-x-auto pb-2 lg:pb-0 snap-x snap-mandatory">
                {filteredMembers.map((member) => {
                  const isFeatured = featuredMember?.id === member.id;
                  const accent = departmentColor[member.department] || '#00C8FF';
                  return (
                    <button
                      key={member.id}
                      type="button"
                      onClick={() => setFeaturedId(member.id)}
                      className={`snap-start min-w-[260px] lg:min-w-0 text-left rounded-2xl p-4 border transition-all duration-300 flex items-center gap-4 group ${
                        isFeatured
                          ? 'bg-[#14122B] border-[#00C8FF] shadow-[0_0_24px_-6px_rgba(0,200,255,0.4)]'
                          : 'surface-card-elevated hover:-translate-y-1 hover:border-[#9561FF]/60'
                      }`}
                    >
                      <img
                        src={withBase(member.image)}
                        alt={`${member.name} — ${member.role}`}
                        loading="lazy"
                        className="w-16 h-16 rounded-xl object-cover border border-[#1E324D] shrink-0 transition-transform duration-300 group-hover:scale-105"
                      />
                      <div className="min-w-0">
                        <span
                          className="text-[10px] font-semibold uppercase tracking-wider block"
                          style={{ color: accent }}
                        >
                          {member.department}
                        </span>
                        <h4 className="font-heading text-base font-bold text-[#F5F9FF] truncate">
                          {member.name}
                        </h4>
                        <p className="text-xs text-[#A7B7CC] group-hover:text-[#00C8FF] transition-colors truncate">
                          {member.role}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
};
