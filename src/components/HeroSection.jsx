import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { HiChevronDown } from 'react-icons/hi';
import { personalInfo } from '../data/portfolio';

const titles = [personalInfo.title, personalInfo.tagline];

export default function HeroSection() {
  const [titleIdx, setTitleIdx] = useState(0);
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = titles[titleIdx];
    let timer;

    if (!isDeleting && text === current) {
      timer = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && text === '') {
      setIsDeleting(false);
      setTitleIdx((prev) => (prev + 1) % titles.length);
    } else {
      timer = setTimeout(
        () => {
          setText(current.slice(0, isDeleting ? text.length - 1 : text.length + 1));
        },
        isDeleting ? 40 : 80
      );
    }

    return () => clearTimeout(timer);
  }, [text, isDeleting, titleIdx]);

  return (
    <section
      id="hero"
      className="relative h-screen flex flex-col items-center justify-center text-center px-6"
    >
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="text-gray-400 text-lg mb-4 tracking-wider"
      >
        你好，我是
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.6, duration: 0.8 }}
        className="text-5xl md:text-7xl font-bold neon-text-cyan mb-6"
      >
        {personalInfo.name}
      </motion.h1>

      <div className="h-8 mb-8">
        <span className="text-xl md:text-2xl text-neon-purple">
          {text}
          <span className="animate-pulse text-neon-cyan">|</span>
        </span>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5 }}
        className="flex gap-4"
      >
        <button
          onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
          className="px-6 py-3 rounded-full bg-gradient-to-r from-neon-cyan to-neon-blue text-black font-semibold hover:shadow-[0_0_20px_#00f0ff] transition-shadow duration-300"
        >
          查看作品
        </button>
        <button
          onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          className="px-6 py-3 rounded-full border border-neon-cyan/50 text-neon-cyan font-semibold hover:bg-neon-cyan/10 hover:shadow-[0_0_15px_#00f0ff] transition-all duration-300"
        >
          联系我
        </button>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2 }}
        className="absolute bottom-8"
      >
        <HiChevronDown className="text-neon-cyan text-3xl animate-bounce cursor-pointer" />
      </motion.div>
    </section>
  );
}
