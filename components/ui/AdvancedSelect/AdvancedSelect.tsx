'use client';

import { useVirtualizer } from '@tanstack/react-virtual';
import { useEffect, useRef } from 'react';
import { useAdvancedSelect } from './useAdvancedSelect';
import { OptionRow } from './OptionRow';
import type { AdvancedSelectProps } from './types';

export function AdvancedSelect({
  options,
  value,
  onChange,
  placeholder = 'Select options…',
  label,
  helperText,
  errorMessage,
  maxHeight = 320,
  disabled = false,
  loading = false,
  clearable = true,
  closeOnSelect = false,
  className = '',
}: AdvancedSelectProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const {
    query,
    setQuery,
    isOpen,
    parentRef,
    inputRef,
    flatItems,
    allSelected,
    someSelected,
    displayLabel,
    selectedCount,
    totalCount,
    toggleOption,
    toggleAll,
    deselectAll,
    clearQuery,
    close,
    toggle,
  } = useAdvancedSelect({ options, value, onChange, closeOnSelect });

  /* ───────── Outside click / ESC ───────── */
  useEffect(() => {
    if (!isOpen) return;
    const onClick = (e: MouseEvent) => {
      if (!containerRef.current?.contains(e.target as Node)) close();
    };
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close();

    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [isOpen, close]);

  /* ───────── Virtualizer ───────── */
  const rowVirtualizer = useVirtualizer({
    count: flatItems.length,
    getScrollElement: () => parentRef.current,
    estimateSize: (i) => (flatItems[i]?.type === 'groupHeader' ? 32 : 40),
    overscan: 8,
  });

  const listHeight = Math.min(maxHeight, rowVirtualizer.getTotalSize());

  return (
    <div ref={containerRef} className={`relative w-full ${className}`}>
      {label && (
        <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5">
          {label}
        </label>
      )}

      {/* ✅ Trigger (ONLY button) */}
      <button
        type="button"
        disabled={disabled || loading}
        onClick={toggle}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        className={[
          'relative w-full rounded-xl border',
          'bg-gray-800/80 backdrop-blur-sm',
          'py-2.5 pl-4 pr-12 text-left text-sm',
          'transition-all focus:outline-none focus:ring-2 focus:ring-violet-500',
          disabled || loading
            ? 'opacity-50 cursor-not-allowed'
            : 'hover:border-violet-500/50',
          isOpen
            ? 'border-violet-500 ring-2 ring-violet-500/20'
            : errorMessage
            ? 'border-red-500/50'
            : 'border-white/10',
        ].join(' ')}
      >
        {loading ? (
          <span className="text-gray-500">Loading…</span>
        ) : (
          <span
            className={`block truncate ${
              displayLabel ? 'text-white font-medium' : 'text-gray-500'
            }`}
          >
            {displayLabel ?? placeholder}
          </span>
        )}

        {selectedCount > 1 && (
          <span className="absolute right-9 top-1/2 -translate-y-1/2 min-w-[20px] h-5 px-1 rounded-full bg-violet-600/30 text-violet-300 text-xs font-bold">
            {selectedCount}
          </span>
        )}

        {/* ✅ NO nested button */}
        <span className="absolute inset-y-0 right-3 flex items-center gap-1">
          {clearable && selectedCount > 0 && !disabled && !loading && (
            <span
              role="button"
              tabIndex={0}
              aria-label="Clear selection"
              onClick={(e) => {
                e.stopPropagation();
                deselectAll();
              }}
              onKeyDown={(e) => e.key === 'Enter' && deselectAll()}
              className="p-0.5 rounded text-gray-500 hover:text-gray-300 hover:bg-white/10 cursor-pointer"
            >
              ✕
            </span>
          )}

          <svg
            className={`w-4 h-4 text-gray-500 transition-transform ${
              isOpen ? 'rotate-180' : ''
            }`}
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" />
          </svg>
        </span>
      </button>

      {(helperText || errorMessage) && (
        <p className={`mt-1 text-xs ${errorMessage ? 'text-red-400' : 'text-gray-500'}`}>
          {errorMessage ?? helperText}
        </p>
      )}

      {/* Dropdown */}
      {isOpen && (
        <div
          role="listbox"
          aria-multiselectable="true"
          className="absolute z-50 mt-1.5 w-full rounded-xl border border-white/10 bg-gray-900 shadow-2xl overflow-hidden"
        >
          {/* Search */}
          <div className="p-3 border-b border-white/10">
            <input
              ref={inputRef}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search…"
              className="w-full rounded-lg bg-gray-800 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-violet-500"
            />
          </div>

          {/* Select all */}
          <div className="px-4 py-2 border-b border-white/10 flex justify-between text-sm">
            <span
              role="button"
              tabIndex={0}
              onClick={toggleAll}
              className="text-violet-400 cursor-pointer hover:text-violet-300"
            >
              {allSelected ? 'Deselect All' : 'Select All'}
            </span>
            <span className="text-gray-500">
              {selectedCount}/{totalCount}
            </span>
          </div>

          {/* Virtualized list */}
          <div
            ref={parentRef}
            style={{ height: listHeight, overflowY: 'auto' }}
          >
            <div
              style={{
                height: rowVirtualizer.getTotalSize(),
                position: 'relative',
              }}
            >
              {rowVirtualizer.getVirtualItems().map((row) => {
                const item = flatItems[row.index];

                if (item.type === 'groupHeader') {
                  return (
                    <div
                      key={row.index}
                      style={{ top: row.start, height: row.size }}
                      className="absolute w-full px-4 text-xs uppercase text-gray-500 bg-gray-800"
                    >
                      {item.label}
                    </div>
                  );
                }

                return (
                  <OptionRow
                    key={item.option.value}
                    option={item.option}
                    isSelected={value.includes(item.option.value)}
                    style={{
                      position: 'absolute',
                      top: row.start,
                      height: row.size,
                      width: '100%',
                    }}
                    onToggle={toggleOption}
                  />
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
