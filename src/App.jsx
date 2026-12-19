import { useState } from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import { portfolio } from './data/portfolio';
import BackgroundFX from './components/BackgroundFX';
import Navbar from './components/Navbar';
import TiltCard from './components/TiltCard';
import ProjectModal from './components/ProjectModal';

function DynamicIcon({ name, className = 'w-5 h-5' }) {
  const Icon = Icons[name] || Icons.Sparkles;
  return <Icon className={className} />;
}

export default function App() {
  const [skillFilter, setSkillFilter] = useState('All');
  const [certFilter, setCertFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });

  const { personal, contact } = portfolio;

  const filteredSkills = portfolio.skillCategories.filter(
    (cat) => skillFilter === 'All' || cat.group === skillFilter
  );

  const filteredCerts = portfolio.certifications.filter(
    (c) => certFilter === 'All' || c.category === certFilter
  );

  const handleContactSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${formState.name}`);
    const body = encodeURIComponent(
      `Name: ${formState.name}\nEmail: ${formState.email}\n\nMessage:\n${formState.message}`
    );
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="min-h-screen relative text-offwhite">
      <BackgroundFX />
      <Navbar />

      <main className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pb-24 space-y-24 sm:space-y-28">
        {/* HERO SECTION */}
        <section id="home" className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pt-10 sm:pt-16">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full liquid-glass text-xs font-medium text-cyanaccent">
              <span className="w-2 h-2 rounded-full bg-cyanaccent" />
              <span>{personal.subtitle}</span>
            </div>

            <div className="space-y-3">
              <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-[3.85rem] tracking-tight leading-[1.04]">
                ASHUTOSH{' '}
                <span className="bg-gradient-to-r from-electric via-cyanaccent to-offwhite bg-clip-text text-transparent">
                  YADAV
                </span>
              </h1>
              <p className="font-sora font-medium text-lg sm:text-xl text-offwhite/90">
                {personal.headline}
              </p>
            </div>

            <p className="text-sm sm:text-[15.5px] leading-relaxed text-muted max-w-2xl">
              {personal.intro}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a href="#projects" className="btn-primary inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium text-white">
                <span>View Projects</span>
                <Icons.ArrowUpRight className="w-4 h-4" />
              </a>
              {personal.resumes.map((resume) => (
                <a
                  key={resume.path}
                  href={resume.path}
                  download
                  className="btn-glass inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium text-offwhite"
                >
                  <Icons.Download className="w-4 h-4 text-cyanaccent" />
                  <span>{resume.label}</span>
                </a>
              ))}
              <a href="#contact" className="btn-glass inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium text-offwhite">
                <Icons.Mail className="w-4 h-4 text-electric" />
                <span>Contact Me</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 pt-3 border-t border-white/10">
              <a href={contact.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-medium">
                <Icons.Github className="w-4 h-4 text-cyanaccent" />
                <span>GitHub</span>
              </a>
              {contact.linkedin ? (
                <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-medium">
                  <Icons.Linkedin className="w-4 h-4 text-electric" />
                  <span>LinkedIn</span>
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs text-muted">
                  <Icons.Linkedin className="w-4 h-4 text-electric" />
                  <span>LinkedIn (Add in portfolio.js)</span>
                </span>
              )}
              <div className="text-xs text-muted flex items-center gap-1.5">
                <Icons.MapPin className="w-3.5 h-3.5" />
                <span>{personal.university}, {personal.location} • Class of {personal.graduationYear}</span>
              </div>
            </div>
          </motion.div>

          {/* Editorial Portrait Card */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="w-full max-w-[365px]">
              <TiltCard className="rounded-3xl p-4 sm:p-5">
                <div className="relative aspect-[4/4.5] rounded-2xl bg-gradient-to-b from-[#0E172A] via-[#0A1120] to-[#080D19] border border-dashed border-cyanaccent/35 flex flex-col items-center justify-center p-6 text-center overflow-hidden">
                  {personal.photoPath ? (
                    <img src={personal.photoPath} alt={personal.name} className="w-full h-full object-cover rounded-xl" />
                  ) : (
                    <>
                      <div className="w-20 h-20 rounded-2xl bg-electric/10 border border-electric/30 flex items-center justify-center mb-4">
                        <Icons.UserRound className="w-10 h-10 text-cyanaccent/85" />
                      </div>
                      <div className="font-display font-semibold text-base text-offwhite mb-1">Profile Photograph</div>
                      <p className="text-xs text-muted leading-relaxed">
                        Place your photo in <code className="text-cyanaccent">public/assets/profile/</code> and set <code className="text-cyanaccent">photoPath</code> in <code className="text-cyanaccent">src/data/portfolio.js</code>.
                      </p>
                    </>
                  )}
                </div>
                <div className="mt-4 pt-3.5 border-t border-white/10 flex items-center justify-between text-xs">
                  <div>
                    <div className="font-medium text-offwhite">Final-Year B.Tech CSE</div>
                    <div className="text-[11px] text-muted">8th Semester • Cybersecurity</div>
                  </div>
                  <span className="px-2.5 py-1 rounded-lg bg-electric/15 border border-electric/30 text-[11px] font-medium text-cyanaccent">
                    {personal.graduationYear}
                  </span>
                </div>
              </TiltCard>
            </div>
          </div>
        </section>

        {/* ABOUT & BEYOND THE TECHNICAL SIDE */}
        <section id="about" className="space-y-6">
          <div>
            <div className="text-[11px] font-semibold tracking-widest uppercase text-cyanaccent mb-1">Introduction</div>
            <h2 className="font-display font-semibold text-2xl sm:text-3xl">About Me</h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 space-y-5">
              <div className="liquid-glass rounded-3xl p-6 sm:p-7 space-y-4">
                <p className="text-sm sm:text-[15px] leading-relaxed text-muted">{personal.aboutExtended}</p>
                <div className="flex flex-wrap gap-2">
                  {personal.interests.map((item) => (
                    <span key={item} className="px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/10 text-xs text-offwhite/85">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
              <TiltCard className="rounded-3xl p-6 sm:p-7 border-cyanaccent/20">
                <div className="flex items-center gap-2.5 mb-3">
                  <div className="w-9 h-9 rounded-xl bg-cyanaccent/15 border border-cyanaccent/30 flex items-center justify-center text-cyanaccent">
                    <Icons.Users className="w-4 h-4" />
                  </div>
                  <h3 className="font-display font-semibold text-lg">Beyond the Technical Side</h3>
                </div>
                <p className="text-sm leading-relaxed text-muted">{personal.beyondTechnical}</p>
              </TiltCard>
            </div>

            <div className="lg:col-span-5 liquid-glass rounded-3xl p-6 sm:p-7 space-y-3.5">
              <div className="text-xs font-semibold uppercase tracking-wider text-electric mb-2">Profile Snapshot</div>
              {[
                ['Name', personal.name],
                ['Degree', personal.degree],
                ['University', personal.university],
                ['Status', personal.status],
                ['Graduation Year', personal.graduationYear],
                ['Location', personal.location],
              ].map(([label, val]) => (
                <div key={label} className="flex flex-col sm:flex-row sm:justify-between gap-0.5 pb-2.5 border-b border-white/[0.07] last:border-b-0">
                  <span className="text-xs text-muted">{label}</span>
                  <span className="text-xs sm:text-right font-medium text-offwhite">{val}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="text-[11px] font-semibold tracking-widest uppercase text-cyanaccent mb-1">Technical Foundation</div>
              <h2 className="font-display font-semibold text-2xl sm:text-3xl">Skills &amp; Technical Areas</h2>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {['All', 'Security', 'Development', 'Systems'].map((grp) => (
                <button
                  key={grp}
                  type="button"
                  onClick={() => setSkillFilter(grp)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-medium transition ${
                    skillFilter === grp
                      ? 'bg-electric text-white'
                      : 'bg-white/5 hover:bg-white/10 border border-white/10 text-muted hover:text-white'
                  }`}
                >
                  {grp}
                </button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {filteredSkills.map((cat) => (
              <TiltCard key={cat.id} className="rounded-2xl p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-9 h-9 rounded-xl bg-electric/15 border border-electric/30 flex items-center justify-center text-cyanaccent">
                    <DynamicIcon name={cat.icon} className="w-4 h-4" />
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-[10px] text-muted">{cat.level}</span>
                </div>
                <h3 className="font-display font-semibold text-sm">{cat.title}</h3>
                <div className="flex flex-wrap gap-1.5">
                  {cat.skills.map((skill) => (
                    <span key={skill} className="px-2 py-1 rounded-lg bg-white/[0.04] border border-white/[0.08] text-[11px] text-offwhite/85">
                      {skill}
                    </span>
                  ))}
                </div>
              </TiltCard>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="space-y-6">
          <div>
            <div className="text-[11px] font-semibold tracking-widest uppercase text-cyanaccent mb-1">Practical Builds &amp; Research</div>
            <h2 className="font-display font-semibold text-2xl sm:text-3xl">Projects &amp; Security Findings</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {portfolio.projects.map((proj) => (
              <TiltCard key={proj.id} className="rounded-3xl p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-electric/15 border border-electric/30 flex items-center justify-center text-cyanaccent">
                      <DynamicIcon name={proj.icon} />
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-semibold uppercase tracking-wider text-cyanaccent">
                      {proj.badge}
                    </span>
                  </div>
                  <h3 className="font-display font-semibold text-lg mb-2">{proj.title}</h3>
                  <p className="text-xs sm:text-sm leading-relaxed text-muted mb-4">{proj.summary}</p>
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {proj.tech.map((t) => (
                      <span key={t} className="px-2 py-0.5 rounded-md bg-white/[0.04] border border-white/10 text-[11px] text-offwhite/85">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="pt-3.5 border-t border-white/10 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(proj)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-cyanaccent hover:text-white"
                  >
                    <span>View Project Details</span>
                    <Icons.Maximize2 className="w-3.5 h-3.5" />
                  </button>
                  {proj.githubUrl && (
                    <a href={proj.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs text-muted hover:text-white">
                      <Icons.Github className="w-3.5 h-3.5" />
                      <span>Source Code</span>
                    </a>
                  )}
                </div>
              </TiltCard>
            ))}
          </div>
        </section>

        {/* CTF EXPERIENCE */}
        <section id="ctf" className="space-y-6">
          <div>
            <div className="text-[11px] font-semibold tracking-widest uppercase text-cyanaccent mb-1">Practical Challenges</div>
            <h2 className="font-display font-semibold text-2xl sm:text-3xl">Hands-on Cybersecurity &amp; CTF Experience</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {portfolio.ctfExperience.map((item) => (
              <TiltCard key={item.title} className="rounded-3xl p-6 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-electric/15 border border-electric/30 flex items-center justify-center text-cyanaccent">
                    <DynamicIcon name={item.icon} />
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-semibold uppercase text-muted">
                    {item.badge}
                  </span>
                </div>
                <h3 className="font-display font-semibold text-base">{item.title}</h3>
                <p className="text-xs leading-relaxed text-muted">{item.description}</p>
              </TiltCard>
            ))}
          </div>
        </section>

        {/* ACHIEVEMENTS */}
        <section id="achievements" className="space-y-6">
          <div>
            <div className="text-[11px] font-semibold tracking-widest uppercase text-amber-300 mb-1">Recognition &amp; Merit</div>
            <h2 className="font-display font-semibold text-2xl sm:text-3xl">Key Achievements</h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {portfolio.achievements.map((ach) => (
              <TiltCard key={ach.title} className="rounded-3xl p-6 sm:p-7 space-y-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-electric/15 border border-electric/30 flex items-center justify-center text-cyanaccent">
                    <DynamicIcon name={ach.icon} className="w-6 h-6" />
                  </div>
                  <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] font-semibold text-amber-200">
                    {ach.badge}
                  </span>
                </div>
                <div>
                  <h3 className="font-display font-bold text-xl mb-1">{ach.title}</h3>
                  <div className="text-xs text-cyanaccent/90 mb-2">{ach.subtitle}</div>
                  <p className="text-xs sm:text-sm text-muted leading-relaxed">{ach.description}</p>
                </div>
                <div className="grid grid-cols-2 gap-2.5 pt-4 border-t border-white/10">
                  {ach.metrics.map((m) => (
                    <div key={m.label} className="p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.07]">
                      <div className="text-[10px] text-muted">{m.label}</div>
                      <div className="font-display font-semibold text-sm text-offwhite">{m.value}</div>
                    </div>
                  ))}
                </div>
              </TiltCard>
            ))}
          </div>
        </section>

        {/* EDUCATION & PRACTICAL TRAINING */}
        <section id="education" className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 liquid-glass rounded-3xl p-6 sm:p-7 space-y-5">
            <h2 className="font-display font-semibold text-xl">Education</h2>
            {portfolio.education.map((edu) => (
              <div key={edu.degree} className="pl-5 border-l border-electric/35 space-y-2">
                <div className="text-xs text-cyanaccent font-medium">{edu.period} • {edu.status}</div>
                <h3 className="font-display font-semibold text-lg">{edu.degree}</h3>
                <div className="text-xs text-offwhite/80">{edu.institution} • {edu.location}</div>
                <ul className="space-y-1.5 text-xs text-muted pt-1">
                  {edu.highlights.map((h, i) => <li key={i}>• {h}</li>)}
                </ul>
              </div>
            ))}
          </div>
          <TiltCard className="lg:col-span-5 rounded-3xl p-6 sm:p-7 space-y-3">
            <span className="inline-flex px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-semibold uppercase text-cyanaccent">
              {portfolio.practicalTraining.badge}
            </span>
            <h3 className="font-display font-semibold text-lg">{portfolio.practicalTraining.title}</h3>
            <p className="text-xs sm:text-sm text-muted leading-relaxed">{portfolio.practicalTraining.description}</p>
            <ul className="space-y-2 text-xs text-muted">
              {portfolio.practicalTraining.points.map((pt, i) => <li key={i}>• {pt}</li>)}
            </ul>
          </TiltCard>
        </section>

        {/* CERTIFICATIONS */}
        <section id="certifications" className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="text-[11px] font-semibold tracking-widest uppercase text-cyanaccent mb-1">Credentials</div>
              <h2 className="font-display font-semibold text-2xl sm:text-3xl">Certifications Gallery</h2>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {['All', 'Quick Heal', 'Industry & Academic'].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCertFilter(cat)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-medium transition ${
                    certFilter === cat
                      ? 'bg-electric text-white'
                      : 'bg-white/5 hover:bg-white/10 border border-white/10 text-muted hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredCerts.map((cert) => (
              <TiltCard key={cert.title} className="rounded-2xl p-5 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <Icons.BadgeCheck className="w-5 h-5 text-cyanaccent" />
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-muted">{cert.issuer}</span>
                  </div>
                  <h3 className="font-display font-semibold text-sm">{cert.title}</h3>
                </div>
                <div className="pt-3 border-t border-white/10 text-[11px] text-muted flex justify-between">
                  <span>{cert.credentialUrl ? 'Verified' : 'Editable in portfolio.js'}</span>
                  {cert.credentialUrl && (
                    <a href={cert.credentialUrl} target="_blank" rel="noopener noreferrer" className="text-cyanaccent hover:underline">
                      Verify ↗
                    </a>
                  )}
                </div>
              </TiltCard>
            ))}
          </div>
        </section>

        {/* INTERPERSONAL STRENGTHS & LANGUAGES */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 liquid-glass rounded-3xl p-6 sm:p-7 space-y-4">
            <h2 className="font-display font-semibold text-xl">Interpersonal Strengths</h2>
            <p className="text-xs sm:text-sm text-muted leading-relaxed">{portfolio.interpersonalStrengths.intro}</p>
            <div className="flex flex-wrap gap-2">
              {portfolio.interpersonalStrengths.items.map((item) => (
                <span key={item} className="px-3 py-1.5 rounded-xl bg-white/[0.04] border border-white/10 text-xs font-medium">
                  {item}
                </span>
              ))}
            </div>
          </div>
          <div className="lg:col-span-4 liquid-glass rounded-3xl p-6 sm:p-7 space-y-3">
            <h2 className="font-display font-semibold text-xl">Languages</h2>
            {portfolio.languages.map((lang) => (
              <div key={lang.name} className="flex items-center justify-between p-3 rounded-xl bg-white/[0.03] border border-white/10">
                <span className="text-xs font-semibold">{lang.name}</span>
                <span className="text-[11px] text-muted">{lang.proficiency}</span>
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="liquid-glass rounded-3xl p-6 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 space-y-4">
              <h2 className="font-display font-semibold text-2xl sm:text-3xl">Contact Me</h2>
              <p className="text-sm text-muted leading-relaxed">{contact.closingLine}</p>
              <div className="space-y-2.5 text-xs">
                <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10">
                  <div className="text-muted text-[10px] uppercase">Email</div>
                  <div className="font-medium text-offwhite">{contact.email}</div>
                </div>
                <a href={contact.github} target="_blank" rel="noopener noreferrer" className="block p-3 rounded-xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/10">
                  <div className="text-muted text-[10px] uppercase">GitHub</div>
                  <div className="font-medium text-cyanaccent">{contact.github}</div>
                </a>
              </div>
            </div>
            <form onSubmit={handleContactSubmit} className="lg:col-span-7 space-y-4 p-5 rounded-2xl bg-[#070C17]/80 border border-white/10">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  required
                  placeholder="Your Name"
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  className="px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-offwhite focus:outline-none focus:border-cyanaccent/50"
                />
                <input
                  type="email"
                  required
                  placeholder="Your Email"
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  className="px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-offwhite focus:outline-none focus:border-cyanaccent/50"
                />
              </div>
              <textarea
                rows="4"
                required
                placeholder="Write your message..."
                value={formState.message}
                onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-offwhite focus:outline-none focus:border-cyanaccent/50 resize-none"
              />
              <button type="submit" className="btn-primary inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium text-white">
                <Icons.Send className="w-4 h-4" />
                <span>Send Message</span>
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-white/10 py-8 text-center text-xs text-muted">
        © 2026–2027 {personal.name} • {personal.location}
      </footer>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
}