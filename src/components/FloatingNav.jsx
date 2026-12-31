import { useState, useRef } from 'react';
import { MdLightMode, MdDarkMode, MdArrowUpward } from 'react-icons/md';
import { RiRobot2Line } from 'react-icons/ri';
import { LuGithub } from 'react-icons/lu';
import { useDarkMode } from '../context/DarkModeContext';

const SUGGESTIONS = [
  'What did you build on HMBITS?',
  'Can you build my web app?',
  'Which project are you proudest of?',
  'How can I hire you?',
];

const iconButton = 'group relative w-11 h-11 max-[400px]:w-9 max-[400px]:h-9 flex-shrink-0 rounded-full flex items-center justify-center text-gray-700 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white';
const tooltip = 'pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 px-2 py-1 rounded-md bg-gray-900 dark:bg-white text-white dark:text-gray-900 text-xs font-semibold whitespace-nowrap opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 transition-all duration-150 shadow-md';
const SPRING = 'all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)';

// The bar is still at rest and only morphs on hover or touch.
// Slime shapes it stretches into: leftmost, middle, rightmost item.
// The compact bar (chat open) is nearly round, so it uses percentages. The wide
// bar uses pixels, because percentages would turn it into one big oval.
const REST = {
  compact: '52% 48% 51% 49% / 48% 52% 48% 52%',
  wide: '32px 30px 31px 30px / 32px 30px 31px 30px',
};
const STRETCH = [
  'scale(1.025, 1.08) translateX(-2px) rotate(-1deg)',
  'scale(1.02, 1.06) translateY(-1px)',
  'scale(1.025, 1.08) translateX(2px) rotate(1deg)',
];
const SHAPES = {
  compact: [
    '75% 25% 25% 75% / 60% 40% 60% 40%',
    '58% 42% 45% 55% / 55% 45% 52% 48%',
    '25% 75% 75% 25% / 40% 60% 40% 60%',
  ],
  wide: [
    '90px 22px 22px 90px / 34px 20px 20px 34px',
    '44px 64px 38px 70px / 32px 20px 34px 22px',
    '22px 90px 90px 22px / 20px 34px 34px 20px',
  ],
};

// Bottom bar: ask the AI from any screen, plus GitHub and the theme toggle.
// While the chat is open the input gives way to a button that closes it.
const FloatingNav = ({ chatOpen, onChatToggle, onAsk, style }) => {
  const [question, setQuestion] = useState('');
  const [focused, setFocused] = useState(false);
  const [activeIcon, setActiveIcon] = useState(null);
  const { isDarkMode, toggleDarkMode } = useDarkMode();
  const touchTimerRef = useRef(null);
  const navRef = useRef(null);

  const settle = (delay) => {
    clearTimeout(touchTimerRef.current);
    touchTimerRef.current = setTimeout(() => setActiveIcon(null), delay);
  };

  // Lets a finger slide across the bar and drag the blob with it
  const handleTouchMove = (e) => {
    const { clientX, clientY } = e.touches[0];
    navRef.current?.querySelectorAll('[data-nav]').forEach((el) => {
      const r = el.getBoundingClientRect();
      if (clientX >= r.left && clientX <= r.right && clientY >= r.top && clientY <= r.bottom) {
        clearTimeout(touchTimerRef.current);
        setActiveIcon(Number(el.dataset.nav));
      }
    });
  };

  // Hover, touch and lift behaviour shared by the three items
  const item = (index) => ({
    'data-nav': index,
    onMouseEnter: () => setActiveIcon(index),
    onMouseLeave: () => setActiveIcon(null),
    onTouchStart: () => { setActiveIcon(index); settle(1500); },
  });
  const lift = (index, extra = '') => ({
    transform: activeIcon === index
      ? `translateY(-3px) scale(1.15) ${extra}`
      : activeIcon !== null && Math.abs(activeIcon - index) > 1
        ? `scale(0.9) translateY(${Math.abs(activeIcon - index) * 1.5}px)`
        : 'scale(1)',
    transition: SPRING,
  });

  const stretch = () => {
    const size = chatOpen ? 'compact' : 'wide';
    // Stays at rest while typing so the text field does not move under the cursor
    if (activeIcon === null || (focused && activeIcon === 0)) return { borderRadius: REST[size] };
    return { borderRadius: SHAPES[size][activeIcon], transform: STRETCH[activeIcon] };
  };

  const ask = (text) => {
    if (!text.trim()) return;
    onAsk(text.trim());
    setQuestion('');
    setFocused(false);
    document.activeElement?.blur();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    ask(question);
  };

  // Stay open while focus moves between the input and the suggestions
  const handleBlur = (e) => {
    if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false);
  };

  // Sized from the screen edges, not 100vw, which in-app browsers can report wider than what is visible
  return (
    <div className={`fixed bottom-8 inset-x-5 mx-auto z-50 ${chatOpen ? 'w-fit' : 'max-w-md'}`} style={style}>
      <div className="touch-none" onFocus={() => setFocused(true)} onBlur={handleBlur}>
        {focused && !chatOpen && (
          <div className="absolute bottom-full left-0 right-0 mb-2 flex flex-wrap justify-center gap-1.5">
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                type="button"
                // Keeps the input focused so the list does not close before the click lands
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => ask(s)}
                className="px-3 py-1.5 rounded-full text-xs font-semibold bg-white dark:bg-[#1C1C1E] border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 shadow-md hover:border-yellow-500 transition-colors"
              >
                {s}
              </button>
            ))}
          </div>
        )}

        <div
          ref={navRef}
          onTouchMove={handleTouchMove}
          onTouchEnd={() => settle(1000)}
          className={`relative flex items-center gap-1 p-2.5 bg-white dark:bg-[#1C1C1E] border-2 border-gray-200 dark:border-gray-700 transition-all duration-700 ease-out`}
          style={{ ...stretch(), boxShadow: '0 8px 32px rgba(0, 0, 0, 0.15), 0 2px 8px rgba(0, 0, 0, 0.1)' }}
        >
          {chatOpen ? (
            <button type="button" onClick={onChatToggle} aria-label="Close chat" className={iconButton} {...item(0)} style={lift(0)}>
              <RiRobot2Line className="text-xl" />
              <span className={tooltip}>Close chat</span>
            </button>
          ) : (
            <form {...item(0)} onSubmit={handleSubmit} className="flex flex-1 min-w-0 items-center gap-2 pl-3 pr-1 rounded-full bg-gray-100 dark:bg-white/8 focus-within:ring-2 focus-within:ring-yellow-500">
              <RiRobot2Line className="text-lg flex-shrink-0 text-yellow-600 dark:text-yellow-500" />
              <input
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                maxLength={500}
                aria-label="Ask my AI about my work"
                placeholder="Ask about me…"
                // 16px stops iOS from zooming in on focus
                className="flex-1 min-w-0 h-10 bg-transparent outline-none text-base placeholder:text-sm text-gray-900 dark:text-white placeholder:text-gray-500 dark:placeholder:text-gray-400"
              />
              <button
                type="submit"
                disabled={!question.trim()}
                aria-label="Send question"
                className="w-8 h-8 flex-shrink-0 rounded-full flex items-center justify-center bg-yellow-500 text-gray-900 disabled:opacity-40 transition-opacity"
              >
                <MdArrowUpward className="text-base" />
              </button>
            </form>
          )}

          {/* Divider */}
          <div
            className="w-px h-6 flex-shrink-0 max-[400px]:hidden bg-gray-300 dark:bg-gray-800 mx-1 transition-all duration-500"
            style={{ opacity: activeIcon !== null ? 0.2 : 0.5, transform: activeIcon !== null ? 'scaleY(0.7)' : 'scaleY(1)' }}
          />

          <a href="https://github.com/ItsyBinsy" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className={iconButton} {...item(1)} style={lift(1)}>
            <LuGithub className="text-lg" />
            <span className={tooltip}>GitHub</span>
          </a>
          <button type="button" onClick={toggleDarkMode} aria-label={isDarkMode ? 'Light mode' : 'Dark mode'} className={iconButton} {...item(2)} style={lift(2, 'rotate(15deg)')}>
            {isDarkMode ? <MdDarkMode className="text-lg" /> : <MdLightMode className="text-lg" />}
            <span className={tooltip}>{isDarkMode ? 'Light mode' : 'Dark mode'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default FloatingNav;
