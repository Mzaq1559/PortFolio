import { motion } from 'motion/react';
import {
  BookOpen,
  GraduationCap,
  BrainCircuit,
  Code2,
  Trophy,
  HandHeart,
  Network,
  Layers,
  Target,
  type LucideIcon
} from 'lucide-react';
import { useReducedMotion } from '../../../hooks/useReducedMotion';

interface Milestone {
  period?: string;
  title: string;
  description: string;
  tag: string;
  icon: LucideIcon;
}

const milestones: Milestone[] = [
  {
    period: 'Middle School',
    title: 'Cadet College Jhelum',
    description: 'Completed middle school at Cadet College Jhelum with an overall score of 1052 out of 1100.',
    tag: 'Academic',
    icon: BookOpen
  },
  {
    title: 'Fazaia Degree College, Risalpur',
    description: 'Completed high school at Fazaia Degree College, Risalpur with an overall score of 914 out of 1100.',
    tag: 'Academic',
    icon: GraduationCap
  },
  {
    period: 'Current',
    title: 'BS Computer Science, UET Taxila',
    description: 'Studying Computer Science at UET Taxila with a CGPA of 3.6 out of 4. Focused on programming, data structures, and software development.',
    tag: 'Academic',
    icon: GraduationCap
  },
  {
    period: 'Ongoing',
    title: 'Self-directed AI/ML learning',
    description: "Following Andrej Karpathy's neural network series and Hugging Face courses, and building a RAG (retrieval-augmented generation) pipeline as a hands-on project.",
    tag: 'Learning',
    icon: BrainCircuit
  },
  {
    period: 'Ongoing',
    title: 'Competitive programming and DSA',
    description: 'Regular LeetCode practice on data structures and algorithms.',
    tag: 'Learning',
    icon: Code2
  },
  {
    title: 'Alibaba Cloud AI Hackathon Pakistan 2026',
    description: 'Built MediBook AI, an AI virtual receptionist for clinics with RAG-based patient triage.',
    tag: 'Hackathon',
    icon: Trophy
  },
  {
    title: 'RippleNet AI (flood-relief platform)',
    description: 'Worked on RippleNet AI, a flood-relief triage platform built with Next.js and Prisma, designed around a multi-agent workflow.',
    tag: 'Hackathon',
    icon: HandHeart
  },
  {
    period: '2026-27 season',
    title: 'Huawei ICT Competition',
    description: 'Registered on the Huawei Talent portal for the Network Track and planning to apply for the 2026-27 edition.',
    tag: 'Competition',
    icon: Network
  },
  {
    title: 'Full-stack projects',
    description: 'Built production-style apps with React, TypeScript, FastAPI, and SQL Server, including SiteFlowAI (deployed to Azure App Service via Docker) and an interactive anime-inspired portfolio built with React, Vite, and GSAP.',
    tag: 'Project',
    icon: Layers
  },
  {
    period: 'Upcoming',
    title: "Master's abroad in AI/ML",
    description: 'Aiming for a fully funded Master\'s in AI/ML research abroad.',
    tag: 'Goal',
    icon: Target
  }
];

export function Story() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="story"
      className="py-24 px-6 md:px-16 lg:px-32"
      style={{ backgroundColor: 'var(--bg-primary)' }}
    >
      <div className="max-w-5xl mx-auto">
        {/* Section Heading */}
        <motion.div
          className="text-center mb-20"
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
          whileInView={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p
            className="font-mono text-sm uppercase tracking-widest mb-4"
            style={{ color: 'var(--accent-primary)' }}
          >
            &lt; MY STORY /&gt;
          </p>
          <h2
            className="font-display text-4xl md:text-5xl font-bold"
            style={{ color: 'var(--text-primary)' }}
          >
            My Story
          </h2>
          <p
            className="mt-4 max-w-xl mx-auto text-base"
            style={{ color: 'var(--text-secondary)' }}
          >
            From the classroom to building software and exploring AI.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute left-5 top-0 bottom-0 w-px md:left-1/2 md:-translate-x-1/2"
            style={{ backgroundColor: 'var(--border-glass)' }}
          />

          <ol className="space-y-10">
            {milestones.map((milestone, index) => {
              const Icon = milestone.icon;
              const isLeft = index % 2 === 0;

              return (
                <motion.li
                  key={milestone.title}
                  className="relative pl-14 md:pl-0 md:grid md:grid-cols-2 md:gap-12"
                  initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
                  whileInView={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                >
                  <div
                    aria-hidden="true"
                    className="absolute left-0 top-6 flex h-10 w-10 -translate-x-0 items-center justify-center rounded-full md:left-1/2 md:-translate-x-1/2"
                    style={{
                      backgroundColor: 'var(--accent-primary)',
                      color: '#ffffff',
                      boxShadow: '0 0 0 4px var(--bg-primary)'
                    }}
                  >
                    <Icon className="w-4 h-4" />
                  </div>

                  <div className={isLeft ? 'md:col-start-1' : 'md:col-start-2'}>
                    <div
                      className="p-6 rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_30px_var(--accent-glow)]"
                      style={{
                        backgroundColor: 'var(--bg-glass)',
                        border: '1px solid var(--border-subtle)'
                      }}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        {milestone.period ? (
                          <span
                            className="font-mono text-xs uppercase tracking-widest"
                            style={{ color: 'var(--accent-primary)' }}
                          >
                            {milestone.period}
                          </span>
                        ) : (
                          <span />
                        )}
                        <span
                          className="font-mono text-[11px] uppercase tracking-wider px-2.5 py-1 rounded-full"
                          style={{
                            color: 'var(--text-secondary)',
                            border: '1px solid var(--border-subtle)'
                          }}
                        >
                          {milestone.tag}
                        </span>
                      </div>

                      <h3
                        className="font-display text-lg font-bold mb-2"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {milestone.title}
                      </h3>
                      <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                        {milestone.description}
                      </p>
                    </div>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
