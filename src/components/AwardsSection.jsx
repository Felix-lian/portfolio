import { motion } from 'framer-motion';
import { HiAcademicCap } from 'react-icons/hi';
import ScrollReveal from './ScrollReveal';
import { awards } from '../data/portfolio';

export default function AwardsSection() {
  return (
    <section id="awards" className="relative py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <ScrollReveal>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            <span className="neon-text-purple">荣誉奖项</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-neon-purple to-neon-cyan mx-auto mb-16 rounded-full" />
        </ScrollReveal>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-neon-purple via-neon-cyan to-transparent md:-translate-x-px" />

          {awards.map((award, i) => {
            const isLeft = i % 2 === 0;
            return (
              <ScrollReveal
                key={i}
                direction={isLeft ? 'right' : 'left'}
                delay={i * 0.15}
              >
                <div
                  className={`relative flex items-start gap-6 mb-12 md:mb-16 ${
                    isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Dot */}
                  <div className="absolute left-4 md:left-1/2 -translate-x-1/2 z-10">
                    <motion.div
                      animate={{ scale: [1, 1.3, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="w-4 h-4 rounded-full bg-neon-cyan shadow-[0_0_12px_#00f0ff]"
                    />
                  </div>

                  {/* Content */}
                  <div
                    className={`ml-10 md:ml-0 md:w-[calc(50%-2rem)] ${
                      isLeft ? 'md:pr-8 md:text-right' : 'md:pl-8'
                    }`}
                  >
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      className="glass-light rounded-xl p-5"
                    >
                      <span className="text-xs font-bold text-neon-cyan tracking-wider">
                        {award.year}
                      </span>
                      <h3 className="text-lg font-bold mt-1 mb-1">{award.title}</h3>
                      <div className="flex items-center gap-1.5 text-sm text-gray-400 mb-2">
                        <HiAcademicCap className="text-neon-purple" />
                        {award.org}
                      </div>
                      <p className="text-sm text-gray-500 leading-relaxed">
                        {award.description}
                      </p>
                    </motion.div>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
