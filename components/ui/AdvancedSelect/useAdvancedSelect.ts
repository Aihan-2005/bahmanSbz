import { useState, useMemo, useCallback, useRef } from 'react';
import type { SelectOption, FlatItem } from './types';

interface UseAdvancedSelectProps {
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
}: UseAdvancedSelectProps) {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const parentRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // ── Derived state ────────────────────────────────────────────────────────
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return options;
    return options.filter(
      (o) =>
        o.label.toLowerCase().includes(q) ||
        o.group?.toLowerCase().includes(q)
    );
  }, [options, query]);

  const flatItems = useMemo<FlatItem[]>(() => {
    const grouped: Record<string, SelectOption[]> = {};
    const ungrouped: SelectOption[] = [];

    filtered.forEach((o) => {
      if (o.group) {
        if (!grouped[o.group]) grouped[o.group] = [];
        grouped[o.group].push(o);
      } else {
        ungrouped.push(o);
      }
    });

    const result: FlatItem[] = [];

    ungrouped.forEach((o) => result.push({ type: 'option', option: o }));

    Object.entries(grouped).forEach(([groupName, opts]) => {
      result.push({ type: 'groupHeader', label: groupName, count: opts.length });
      opts.forEach((o) => result.push({ type: 'option', option: o }));
    });

    return result;
  }, [filtered]);

  // ── Selection state ───────────────────────────────────────────────────────
  const enabledOptions = useMemo(
    () => options.filter((o) => !o.disabled),
    [options]
  );
  const allValues = enabledOptions.map((o) => o.value);
  const allSelected = allValues.length > 0 && allValues.every((v) => value.includes(v));
  const someSelected = value.length > 0 && !allSelected;
  const noneSelected = value.length === 0;

  // ── Handlers ──────────────────────────────────────────────────────────────
  const toggleOption = useCallback(
    (optionValue: string) => {
      const isSelected = value.includes(optionValue);
      const next = isSelected
        ? value.filter((v) => v !== optionValue)
        : [...value, optionValue];
      onChange(next);
      if (closeOnSelect) setIsOpen(false);
    },
    [value, onChange, closeOnSelect]
  );

  const selectAll = useCallback(() => {
    onChange(allValues);
  }, [allValues, onChange]);

  const deselectAll = useCallback(() => {
    onChange([]);
  }, [onChange]);

  const toggleAll = useCallback(() => {
    if (allSelected) deselectAll();
    else selectAll();
  }, [allSelected, selectAll, deselectAll]);

  const clearQuery = useCallback(() => {
    setQuery('');
    inputRef.current?.focus();
  }, []);

  const open = useCallback(() => {
    setIsOpen(true);
    setTimeout(() => inputRef.current?.focus(), 10);
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
    setQuery('');
  }, []);

  const toggle = useCallback(() => {
    if (isOpen) close();
    else open();
  }, [isOpen, open, close]);

  // ── Display label ─────────────────────────────────────────────────────────
  const displayLabel = useMemo(() => {
    if (value.length === 0) return null;
    if (value.length === 1) {
      return options.find((o) => o.value === value[0])?.label ?? value[0];
    }
    return `${value.length} items selected`;
  }, [value, options]);

  return {
    // State
    query,
    setQuery,
    isOpen,
    parentRef,
    inputRef,
    // Derived
    flatItems,
    filtered,
    allSelected,
    someSelected,
    noneSelected,
    displayLabel,
    selectedCount: value.length,
    totalCount: options.length,
    // Handlers
    toggleOption,
    toggleAll,
    selectAll,
    deselectAll,
    clearQuery,
    open,
    close,
    toggle,
  };
}
