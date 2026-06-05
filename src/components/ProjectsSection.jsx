import { motion } from 'framer-motion';
import { FiExternalLink, FiGithub } from 'react-icons/fi';
import ScrollReveal from './ScrollReveal';
import { projects } from '../data/portfolio';

export default function ProjectsSection() {
  return (
    <section id="projects" className="relative py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <ScrollReveal>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            <span className="neon-text-cyan">项目展示</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-neon-cyan to-neon-magenta mx-auto mb-12 rounded-full" />
        </ScrollReveal>

        <div className="space-y-8">
          {projects.map((project, i) => (
            <ScrollReveal key={project.title} delay={i * 0.15}>
              <motion.div
                whileHover={{ scale: 1.01 }}
                className="glass-light rounded-2xl p-6 md:p-8 transition-all duration-300 group hover:border-neon-cyan/30"
              >
                <div className="md:flex gap-8">
                  <div
                    className="w-full md:w-56 h-40 md:h-auto rounded-xl mb-5 md:mb-0 flex-shrink-0 flex items-center justify-center text-4xl relative overflow-hidden"
                    style={{
                      background: `linear-gradient(135deg, ${project.color}20, ${project.color}05)`,
                    }}
                  >
                    <div
                      className="absolute top-3 left-3 flex gap-1.5"
                    >
                      <span className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
                      <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
                      <span className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
                    </div>
                    <span className="text-5xl opacity-30 select-none">📁</span>
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="text-xl font-bold mb-2 group-hover:text-neon-cyan transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed mb-4">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="px-3 py-1 text-xs rounded-full bg-white/5 border border-white/10 text-gray-300"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="flex gap-4">
                      <a
                        href={project.liveUrl}
                        className="flex items-center gap-1.5 text-sm text-neon-cyan hover:underline"
                      >
                        <FiExternalLink /> 在线预览
                      </a>
                      <a
                        href={project.codeUrl}
                        className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-white transition-colors"
                      >
                        <FiGithub /> 源代码
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
