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
    period: 'Matric',
    title: 'Cadet College Jhelum',
    description: 'Completed matriculation with 1,052 out of 1,100 marks, building the academic foundation that led me toward computer science.',
    tag: 'Education',
    icon: BookOpen
  },
  {
    period: 'Intermediate',
    title: 'Fazaia Degree College, Risalpur',
    description: 'Completed FSc with 914 out of 1,100 marks before pursuing an undergraduate degree in computing.',
    tag: 'Education',
    icon: GraduationCap
  },
  {
    period: '2024 – Present',
    title: 'BS Computer Science, UET Taxila',
    description: 'Currently in the 5th semester with a 3.60/4.00 CGPA. Building a strong foundation in programming, data structures, algorithms, databases, and software engineering.',
    tag: 'Education',
    icon: GraduationCap
  },
  {
    period: '2025 – Present',
    title: 'From coursework to independent projects',
    description: 'Expanded beyond university assignments into full-stack applications, data science workflows, cloud deployments, and computer-vision systems. The portfolio currently showcases 15 distinct projects.',
    tag: '15 Projects',
    icon: Layers
  },
  {
    period: '2026',
    title: 'MediBook AI — Alibaba Cloud AI Hackathon Pakistan',
    description: 'Led a four-person team to build an AI-powered clinic receptionist with symptom triage and appointment booking. Reached the National Grand Finale as one of 300 finalist projects, selected from more than 16,000 nationwide applications.',
    tag: 'National Finalist',
    icon: Trophy
  },
  {
    period: '2026',
    title: 'RippleNet AI — AI for Climate Youth Hackathon',
    description: 'Collaborated on a climate-resilience and flood-response platform, contributing to its multi-agent workflow and role-based experience during an intensive hackathon build.',
    tag: 'Hackathon',
    icon: HandHeart
  },
  {
    period: '2026',
    title: 'AutoSolver — Meituan International AI Hackathon',
    description: 'Built an AI-assisted delivery dispatch optimization system, combining a map-based React interface with a FastAPI backend for courier-task assignment.',
    tag: 'Hackathon',
    icon: Network
  },
  {
    period: 'Ongoing',
    title: 'AI, Machine Learning & Computer Vision',
    description: 'Developing practical skills in computer vision, video analytics, machine learning, RAG systems, and agentic applications while strengthening the underlying mathematics and software engineering fundamentals.',
    tag: 'Learning',
    icon: BrainCircuit
  },
  {
    period: 'Ongoing',
    title: 'Data Structures & Problem Solving',
    description: 'Continuing to study core data structures and algorithms, practice problem solving, and improve the ability to reason about correctness and complexity.',
    tag: 'Learning',
    icon: Code2
  },
  {
    period: 'Long-term Goal',
    title: 'Graduate Research in AI/ML',
    description: 'Working toward research experience and a fully funded graduate opportunity abroad, with a focus on building a strong academic foundation and contributing to meaningful research.',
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
            From the classroom to building software, competing on national stages, and exploring AI research.
          </p>
          <div className="mt-8 flex justify-center">
            <div
              className="rounded-2xl px-6 py-4 text-center"
              style={{
                backgroundColor: 'var(--bg-glass)',
                border: '1px solid var(--border-subtle)'
              }}
            >
              <span
                className="block font-display text-3xl font-bold"
                style={{ color: 'var(--accent-primary)' }}
              >
                15
              </span>
              <span
                className="font-mono text-xs uppercase tracking-widest"
                style={{ color: 'var(--text-secondary)' }}
              >
                Projects Showcased
              </span>
            </div>
          </div>
        </motion.div>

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
                    className="absolute left-0 top-6 flex h-10 w-10 items-center justify-center rounded-full md:left-1/2 md:-translate-x-1/2"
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
                        ) : <span />}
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
