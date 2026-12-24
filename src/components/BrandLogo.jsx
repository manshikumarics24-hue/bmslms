import { Code2 } from 'lucide-react';

export default function BrandLogo({ showText = true, gradientText = false, size = 'md' }) {
  const boxSize = size === 'sm' ? 'w-7 h-7' : 'w-8 h-8';
  const iconSize = size === 'sm' ? 15 : 17;

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <span
        className={`${boxSize} rounded-lg flex items-center justify-center shrink-0 shadow-sm`}
        style={{
          background: 'linear-gradient(135deg, #C084FC 0%, #A855F7 100%)',
        }}
      >
        <Code2 size={iconSize} className="text-[#111015]" strokeWidth={2.5} />
      </span>
      {showText && (
        <span
          className={`font-bold tracking-tight ${
            size === 'sm' ? 'text-base' : 'text-lg'
          } ${
            gradientText
              ? 'bg-gradient-to-r from-purple-300 via-fuchsia-200 to-purple-400 bg-clip-text text-transparent'
              : 'text-white'
          }`}
        >
          BMSCE LMS
        </span>
      )}
    </span>
  );
}
