import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import ScrollReveal from './ScrollReveal';
import { skills } from '../data/portfolio';

function SkillCircle({ name, level, color, delay }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const radius = 38;
  const circumference = 2 * Math.PI * radius;

  return (
    <div ref={ref} className="flex flex-col items-center gap-2">
      <div className="relative w-24 h-24">
        <svg className="w-24 h-24 -rotate-90" viewBox="0 0 96 96">
          <circle
            cx="48"
            cy="48"
            r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="4"
          />
          <motion.circle
            cx="48"
            cy="48"
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={
              inView
                ? { strokeDashoffset: circumference - (circumference * level) / 100 }
                : {}
            }
            transition={{ duration: 1.2, delay, ease: 'easeOut' }}
            style={{ filter: `drop-shadow(0 0 6px ${color})` }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-lg font-bold" style={{ color }}>
            {inView ? (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.2, delay }}
              >
                {level}%
              </motion.span>
            ) : (
              '0%'
            )}
          </span>
        </div>
      </div>
      <span className="text-sm text-gray-300">{name}</span>
    </div>
  );
}

export default function SkillsSection() {
  return (
    <section id="skills" className="relative py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            <span className="neon-text-purple">技能专长</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-neon-purple to-neon-cyan mx-auto mb-12 rounded-full" />
        </ScrollReveal>

        <div className="space-y-16">
          {skills.map((group, gi) => (
            <ScrollReveal key={group.category} delay={gi * 0.1}>
              <h3 className="text-xl font-semibold text-center mb-8 text-gray-200">
                {group.category}
              </h3>
              <div className="flex flex-wrap justify-center gap-8 md:gap-12">
                {group.items.map((skill, si) => (
                  <SkillCircle
                    key={skill.name}
                    name={skill.name}
                    level={skill.level}
                    color={skill.color}
                    delay={gi * 0.15 + si * 0.1}
                  />
                ))}
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
