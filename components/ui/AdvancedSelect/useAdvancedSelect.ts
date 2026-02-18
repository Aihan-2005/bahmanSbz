// import { useState, useMemo, useCallback, useRef } from 'react';
// import type { SelectOption, FlatItem } from './types';

// interface UseAdvancedSelectProps {
//   options: SelectOption[];
//   value: string[];
//   onChange: (value: string[]) => void;
//   closeOnSelect?: boolean;
// }

// export function useAdvancedSelect({
//   options,
//   value,
//   onChange,
//   closeOnSelect = false,
// }: UseAdvancedSelectProps) {
//   const [query, setQuery] = useState('');
//   const [isOpen, setIsOpen] = useState(false);
//   const parentRef = useRef<HTMLDivElement>(null);
//   const inputRef = useRef<HTMLInputElement>(null);

//   // ── Derived state ────────────────────────────────────────────────────────
//   const filtered = useMemo(() => {
//     const q = query.trim().toLowerCase();
//     if (!q) return options;
//     return options.filter(
//       (o) =>
//         o.label.toLowerCase().includes(q) ||
//         o.group?.toLowerCase().includes(q)
//     );
//   }, [options, query]);

//   const flatItems = useMemo<FlatItem[]>(() => {
//     const grouped: Record<string, SelectOption[]> = {};
//     const ungrouped: SelectOption[] = [];

//     filtered.forEach((o) => {
//       if (o.group) {
//         if (!grouped[o.group]) grouped[o.group] = [];
//         grouped[o.group].push(o);
//       } else {
//         ungrouped.push(o);
//       }
//     });

//     const result: FlatItem[] = [];

//     ungrouped.forEach((o) => result.push({ type: 'option', option: o }));

//     Object.entries(grouped).forEach(([groupName, opts]) => {
//       result.push({ type: 'groupHeader', label: groupName, count: opts.length });
//       opts.forEach((o) => result.push({ type: 'option', option: o }));
//     });

//     return result;
//   }, [filtered]);

//   // ── Selection state ───────────────────────────────────────────────────────
//   const enabledOptions = useMemo(
//     () => options.filter((o) => !o.disabled),
//     [options]
//   );
//   const allValues = enabledOptions.map((o) => o.value);
//   const allSelected = allValues.length > 0 && allValues.every((v) => value.includes(v));
//   const someSelected = value.length > 0 && !allSelected;
//   const noneSelected = value.length === 0;

//   // ── Handlers ──────────────────────────────────────────────────────────────
//   const toggleOption = useCallback(
//     (optionValue: string) => {
//       const isSelected = value.includes(optionValue);
//       const next = isSelected
//         ? value.filter((v) => v !== optionValue)
//         : [...value, optionValue];
//       onChange(next);
//       if (closeOnSelect) setIsOpen(false);
//     },
//     [value, onChange, closeOnSelect]
//   );

//   const selectAll = useCallback(() => {
//     onChange(allValues);
//   }, [allValues, onChange]);

//   const deselectAll = useCallback(() => {
//     onChange([]);
//   }, [onChange]);

//   const toggleAll = useCallback(() => {
//     if (allSelected) deselectAll();
//     else selectAll();
//   }, [allSelected, selectAll, deselectAll]);

//   const clearQuery = useCallback(() => {
//     setQuery('');
//     inputRef.current?.focus();
//   }, []);

//   const open = useCallback(() => {
//     setIsOpen(true);
//     setTimeout(() => inputRef.current?.focus(), 10);
//   }, []);

//   const close = useCallback(() => {
//     setIsOpen(false);
//     setQuery('');
//   }, []);

//   const toggle = useCallback(() => {
//     if (isOpen) close();
//     else open();
//   }, [isOpen, open, close]);

//   // ── Display label ─────────────────────────────────────────────────────────
//   const displayLabel = useMemo(() => {
//     if (value.length === 0) return null;
//     if (value.length === 1) {
//       return options.find((o) => o.value === value[0])?.label ?? value[0];
//     }
//     return `${value.length} items selected`;
//   }, [value, options]);

//   return {
//     // State
//     query,
//     setQuery,
//     isOpen,
//     parentRef,
//     inputRef,
//     // Derived
//     flatItems,
//     filtered,
//     allSelected,
//     someSelected,
//     noneSelected,
//     displayLabel,
//     selectedCount: value.length,
//     totalCount: options.length,
//     // Handlers
//     toggleOption,
//     toggleAll,
//     selectAll,
//     deselectAll,
//     clearQuery,
//     open,
//     close,
//     toggle,
//   };
// }

'use client';

import { useState, useMemo, useCallback, useRef } from 'react';
import type { SelectOption, FlatItem } from './types';

interface Props {
  options: SelectOption[];
  value: string[];
  onChange: (value: string[]) => void;
  closeOnSelect?: boolean;
}

export function useAdvancedSelect({
  options,
  value,
  onChange,
  closeOnSelect = false,
}: Props) {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  const parentRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  /* ───────── Filtering ───────── */
  const filtered = useMemo(() => {
    if (!query) return options;
    const q = query.toLowerCase();
    return options.filter(
      (o) =>
        o.label.toLowerCase().includes(q) ||
        o.group?.toLowerCase().includes(q)
    );
  }, [options, query]);

  /* ───────── Flatten groups ───────── */
  const flatItems = useMemo<FlatItem[]>(() => {
    const groups: Record<string, SelectOption[]> = {};
    const ungrouped: SelectOption[] = [];

    filtered.forEach((o) => {
      if (o.group) {
        groups[o.group] ??= [];
        groups[o.group].push(o);
      } else {
        ungrouped.push(o);
      }
    });

    const result: FlatItem[] = [];
    ungrouped.forEach((o) => result.push({ type: 'option', option: o }));

    Object.entries(groups).forEach(([label, opts]) => {
      result.push({ type: 'groupHeader', label, count: opts.length });
      opts.forEach((o) => result.push({ type: 'option', option: o }));
    });

    return result;
  }, [filtered]);

  /* ───────── Selection ───────── */
  const enabled = options.filter((o) => !o.disabled);
  const allValues = enabled.map((o) => o.value);

  const allSelected =
    allValues.length > 0 && allValues.every((v) => value.includes(v));
  const someSelected = value.length > 0 && !allSelected;

  const toggleOption = useCallback(
    (val: string) => {
      const next = value.includes(val)
        ? value.filter((v) => v !== val)
        : [...value, val];
      onChange(next);
      if (closeOnSelect) setIsOpen(false);
    },
    [value, onChange, closeOnSelect]
  );

  const toggleAll = useCallback(() => {
    onChange(allSelected ? [] : allValues);
  }, [allSelected, allValues, onChange]);

  const open = () => {
    setIsOpen(true);
    setTimeout(() => inputRef.current?.focus(), 10);
  };

  const close = () => {
    setIsOpen(false);
    setQuery('');
  };

  return {
    query,
    setQuery,
    isOpen,
    open,
    close,
    toggle: () => (isOpen ? close() : open()),
    parentRef,
    inputRef,
    flatItems,
    allSelected,
    someSelected,
    selectedCount: value.length,
    totalCount: options.length,
    toggleOption,
    toggleAll,
    clearQuery: () => setQuery(''),
    displayLabel:
      value.length === 0
        ? null
        : value.length === 1
        ? options.find((o) => o.value === value[0])?.label
        : `${value.length} items selected`,
  };
}
