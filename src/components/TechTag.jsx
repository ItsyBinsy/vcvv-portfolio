import { useState } from 'react';

// One tag style for the whole site: quiet, neutral, small radius.
const SIZES = {
  sm: 'rounded-md px-1.5 py-[3px] text-[11px]',
  md: 'rounded-lg px-2.5 py-1 text-[11.5px]',
  lg: 'rounded-lg px-3 py-1.5 text-xs',
};

const BASE =
  'inline-flex items-center gap-1.5 font-medium leading-none tracking-[-0.005em] whitespace-nowrap ' +
  'bg-black/[0.045] dark:bg-white/[0.08] ring-1 ring-inset ring-black/[0.04] dark:ring-white/[0.06] transition-colors';

export default function TechTag({ children, size = 'md', muted = false, className = '', ...rest }) {
  const tone = muted ? 'text-gray-500 dark:text-gray-400 tabular-nums' : 'text-gray-700 dark:text-gray-300';
  return (
    <span className={`${BASE} ${SIZES[size]} ${tone} ${className}`} {...rest}>
      {children}
    </span>
  );
}

// Shows the first `limit` tags and folds the rest behind a "+N" toggle,
// so a long stack never pushes the highlights down the page.
export function TechTagList({ tech, limit = 3, size = 'md', className = 'gap-1.5' }) {
  const [open, setOpen] = useState(false);
  const hidden = tech.length - limit;
  const shown = open || hidden <= 0 ? tech : tech.slice(0, limit);

  return (
    <div className={`flex flex-wrap ${className}`}>
      {shown.map((t, i) => (
        <TechTag key={`${t}-${i}`} size={size}>{t}</TechTag>
      ))}
      {hidden > 0 && (
        <button
          type="button"
          onClick={() => setOpen(o => !o)}
          aria-expanded={open}
          className={`${BASE} ${SIZES[size]} text-gray-500 dark:text-gray-400 tabular-nums cursor-pointer hover:bg-black/[0.08] dark:hover:bg-white/[0.14] hover:text-gray-800 dark:hover:text-gray-100`}
        >
          {open ? 'Show less' : `+${hidden}`}
        </button>
      )}
    </div>
  );
}
