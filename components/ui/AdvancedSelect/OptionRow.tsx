// 'use client';

// import { memo } from 'react';
// import type { SelectOption } from './types';

// interface OptionRowProps {
//   option: SelectOption;
//   isSelected: boolean;
//   isActive: boolean;
//   style: React.CSSProperties;
//   onToggle: (value: string) => void;
// }

// export const OptionRow = memo(function OptionRow({
//   option,
//   isSelected,
//   isActive,
//   style,
//   onToggle,
// }: OptionRowProps) {
//   return (
//     <div
//       role="option"
//       aria-selected={isSelected}
//       aria-disabled={option.disabled}
//       style={style}
//       className={[
//         'flex items-center gap-3 px-4 text-sm select-none transition-colors duration-100',
//         option.disabled ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer',
//         !option.disabled && isActive
//           ? 'bg-violet-900/40 text-violet-200'
//           : 'text-gray-300 hover:bg-white/5',
//         isSelected && !isActive ? 'bg-violet-900/20' : '',
//       ]
//         .filter(Boolean)
//         .join(' ')}
//       onClick={() => !option.disabled && onToggle(option.value)}
//     >
//       {/* Checkbox */}
//       <div
//         className={[
//           'flex-shrink-0 w-4 h-4 rounded border-2 flex items-center justify-center transition-all duration-150',
//           isSelected
//             ? 'bg-violet-600 border-violet-600'
//             : 'border-gray-600 bg-transparent',
//         ]
//           .filter(Boolean)
//           .join(' ')}
//         aria-hidden="true"
//       >
//         {isSelected && (
//           <svg className="w-2.5 h-2.5 text-white" viewBox="0 0 20 20" fill="currentColor">
//             <path
//               fillRule="evenodd"
//               d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
//               clipRule="evenodd"
//             />
//           </svg>
//         )}
//       </div>

//       {option.icon && (
//         <span className="flex-shrink-0 w-4 h-4 text-gray-500" aria-hidden="true">
//           {option.icon}
//         </span>
//       )}

//       <span
//         className={[
//           'truncate flex-1',
//           isSelected ? 'font-medium text-violet-300' : '',
//         ]
//           .filter(Boolean)
//           .join(' ')}
//       >
//         {option.label}
//       </span>
//     </div>
//   );
// });


'use client';

import { memo } from 'react';
import type { SelectOption } from './types';

interface Props {
  option: SelectOption;
  isSelected: boolean;
  style: React.CSSProperties;
  onToggle: (value: string) => void;
}

export const OptionRow = memo(function OptionRow({
  option,
  isSelected,
  style,
  onToggle,
}: Props) {
  return (
    <div
      role="option"
      aria-selected={isSelected}
      aria-disabled={option.disabled}
      style={style}
      onClick={() => !option.disabled && onToggle(option.value)}
      className={[
        'flex items-center gap-3 px-4 text-sm select-none',
        option.disabled ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer',
        isSelected ? 'bg-violet-900/30 text-violet-300' : 'hover:bg-white/5',
      ].join(' ')}
    >
      <div
        className={`w-4 h-4 rounded border ${
          isSelected ? 'bg-violet-600 border-violet-600' : 'border-gray-600'
        }`}
      />
      <span className="truncate">{option.label}</span>
    </div>
  );
});
