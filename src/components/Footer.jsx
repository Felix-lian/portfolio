import { HiArrowUp } from 'react-icons/hi';

export default function Footer() {
  return (
    <footer className="relative py-8 px-6 border-t border-white/5">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-gray-500">
          &copy; 2026 Made with <span className="text-red-400">&hearts;</span> by 张三
        </p>

        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-neon-cyan transition-colors"
        >
          <HiArrowUp />
          回到顶部
        </button>
      </div>
    </footer>
  );
}
