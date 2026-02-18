// export interface SelectOption {
//   value: string;
//   label: string;
//   group?: string;
//   disabled?: boolean;
//   icon?: React.ReactNode;
// }

// export interface GroupedOptions {
//   groupName: string;
//   options: SelectOption[];
// }

// export type FlatItem =
//   | { type: 'groupHeader'; label: string; count: number }
//   | { type: 'option'; option: SelectOption };

// export interface AdvancedSelectProps {
//   options: SelectOption[];
//   value: string[];
//   onChange: (value: string[]) => void;
//   placeholder?: string;
//   label?: string;
//   helperText?: string;
//   errorMessage?: string;
//   maxHeight?: number;
//   disabled?: boolean;
//   loading?: boolean;
//   clearable?: boolean;
//   closeOnSelect?: boolean;
//   className?: string;
// }


import type { ReactNode } from 'react';

export interface SelectOption {
  value: string;
  label: string;
  group?: string;
  disabled?: boolean;
  icon?: ReactNode;
}

export type FlatItem =
  | { type: 'groupHeader'; label: string; count: number }
  | { type: 'option'; option: SelectOption };

export interface AdvancedSelectProps {
  options: SelectOption[];
  value: string[];
  onChange: (value: string[]) => void;
  placeholder?: string;
  label?: string;
  helperText?: string;
  errorMessage?: string;
  maxHeight?: number;
  disabled?: boolean;
  loading?: boolean;
  clearable?: boolean;
  closeOnSelect?: boolean;
  className?: string;
}
