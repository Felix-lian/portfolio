import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiGithub, FiLinkedin } from 'react-icons/fi';
import { SiWechat } from 'react-icons/si';
import ScrollReveal from './ScrollReveal';
import { personalInfo } from '../data/portfolio';

const contactItems = [
  { icon: FiMail, label: '邮箱', value: personalInfo.email, href: `mailto:${personalInfo.email}`, color: '#00f0ff' },
  { icon: FiGithub, label: 'GitHub', value: personalInfo.github, href: personalInfo.github, color: '#fff' },
  { icon: FiLinkedin, label: 'LinkedIn', value: personalInfo.linkedin, href: personalInfo.linkedin, color: '#006eff' },
  { icon: SiWechat, label: '微信', value: personalInfo.wechat, color: '#00d48a' },
];

export default function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="relative py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <ScrollReveal>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            <span className="neon-text-cyan">联系我</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-neon-cyan to-neon-purple mx-auto mb-12 rounded-full" />
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-12">
          <ScrollReveal direction="right">
            <div className="space-y-6">
              <h3 className="text-xl font-semibold mb-6">联系方式</h3>
              {contactItems.map((item) => (
                <motion.a
                  key={item.label}
                  href={item.href || '#'}
                  target={item.href?.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  whileHover={{ x: 8 }}
                  className="flex items-center gap-4 glass-light rounded-xl p-4 transition-all duration-300 hover:border-white/20"
                >
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center text-lg"
                    style={{ color: item.color, background: `${item.color}15` }}
                  >
                    <item.icon />
                  </div>
                  <div>
                    <div className="text-xs text-gray-500">{item.label}</div>
                    <div className="text-sm font-medium">{item.value}</div>
                  </div>
                </motion.a>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal direction="left">
            <form onSubmit={handleSubmit} className="glass-light rounded-2xl p-6 space-y-4">
              <h3 className="text-xl font-semibold mb-2">发送消息</h3>

              <div>
                <input
                  type="text"
                  placeholder="你的姓名"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                  className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-neon-cyan/50 focus:shadow-[0_0_15px_rgba(0,240,255,0.1)] transition-all duration-300"
                />
              </div>

              <div>
                <input
                  type="email"
                  placeholder="你的邮箱"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                  className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-neon-cyan/50 focus:shadow-[0_0_15px_rgba(0,240,255,0.1)] transition-all duration-300"
                />
              </div>

              <div>
                <textarea
                  placeholder="你的留言..."
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  required
                  className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-neon-cyan/50 focus:shadow-[0_0_15px_rgba(0,240,255,0.1)] transition-all duration-300 resize-none"
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className={`w-full py-3 rounded-lg font-semibold transition-all duration-300 ${
                  submitted
                    ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                    : 'bg-gradient-to-r from-neon-cyan to-neon-blue text-black hover:shadow-[0_0_25px_rgba(0,240,255,0.4)]'
                }`}
              >
                {submitted ? '消息已发送！' : '发送消息'}
              </motion.button>
            </form>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
