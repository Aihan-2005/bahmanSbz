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

  useEffect(() => {
    if (!isOpen) return;
    const handler = (e: MouseEvent) => {
      if (!containerRef.current?.contains(e.target as Node)) close();
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [isOpen, close]);

  useEffect(() => {
    if (!isOpen) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [isOpen, close]);

  const rowVirtualizer = useVirtualizer({
    count: flatItems.length,
    getScrollElement: () => parentRef.current,
    estimateSize: (i) => (flatItems[i]?.type === 'groupHeader' ? 32 : 40),
    overscan: 8,
  });

  const listHeight = Math.min(maxHeight, rowVirtualizer.getTotalSize());

  return (
    <div ref={containerRef} className={`relative w-full ${className}`}>
      {/* Label */}
      {label && (
        <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5">
          {label}
        </label>
      )}

      {/* Trigger button */}
      <button
        type="button"
        disabled={disabled || loading}
        onClick={toggle}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        className={[
          'relative w-full rounded-xl border',
          'bg-gray-800/80 backdrop-blur-sm',
          'py-2.5 pl-4 pr-10 text-left text-sm shadow-sm',
          'transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-violet-500',
          disabled || loading
            ? 'opacity-50 cursor-not-allowed'
            : 'hover:border-violet-500/50 cursor-pointer',
          isOpen
            ? 'border-violet-500 ring-2 ring-violet-500/20'
            : errorMessage
            ? 'border-red-500/50'
            : 'border-white/10',
        ]
          .filter(Boolean)
          .join(' ')}
      >
        {loading ? (
          <span className="flex items-center gap-2 text-gray-500">
            <svg className="animate-spin h-3.5 w-3.5" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
            </svg>
            Loading…
          </span>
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
          <span className="absolute right-8 top-1/2 -translate-y-1/2 flex items-center justify-center min-w-[20px] h-5 px-1 rounded-full bg-violet-600/30 text-violet-300 text-xs font-bold">
            {selectedCount}
          </span>
        )}

        <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center gap-1">
          {clearable && selectedCount > 0 && !disabled && !loading && (
            <button
              type="button"
              className="pointer-events-auto p-0.5 rounded text-gray-500 hover:text-gray-300 hover:bg-white/10 transition-colors"
              onClick={(e) => {
                e.stopPropagation();
                deselectAll();
              }}
              aria-label="Clear selection"
            >
              <svg className="w-3.5 h-3.5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
          )}
          <svg
            className={`w-4 h-4 text-gray-500 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
          </svg>
        </span>
      </button>

      {(helperText || errorMessage) && (
        <p className={`mt-1 text-xs ${errorMessage ? 'text-red-400' : 'text-gray-500'}`}>
          {errorMessage ?? helperText}
        </p>
      )}

      {/* Dropdown panel */}
      {isOpen && (
        <div
          role="listbox"
          aria-multiselectable="true"
          className="absolute z-50 mt-1.5 w-full rounded-xl border border-white/10 bg-gray-900 shadow-2xl ring-1 ring-black/20 overflow-hidden"
        >
          {/* Search input */}
          <div className="px-3 pt-3 pb-2 border-b border-white/10">
            <div className="relative">
              <svg
                className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search…"
                className="w-full rounded-lg border border-white/10 bg-gray-800 py-2 pl-9 pr-8 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent"
              />
              {query && (
                <button
                  type="button"
                  onClick={clearQuery}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 transition-colors"
                  aria-label="Clear search"
                >
                  <svg className="w-3.5 h-3.5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </button>
              )}
            </div>
          </div>

          {/* Select All toolbar */}
          <div className="px-4 py-2 border-b border-white/10 flex items-center justify-between bg-gray-800/50">
            <button
              type="button"
              onClick={toggleAll}
              className="flex items-center gap-2 text-sm text-violet-400 hover:text-violet-300 font-medium transition-colors"
            >
              <div
                className={[
                  'w-4 h-4 rounded border-2 flex items-center justify-center transition-all duration-150',
                  allSelected
                    ? 'bg-violet-600 border-violet-600'
                    : someSelected
                    ? 'border-violet-500 bg-transparent'
                    : 'border-gray-600 bg-transparent',
                ].join(' ')}
                aria-hidden="true"
              >
                {allSelected && (
                  <svg className="w-2.5 h-2.5 text-white" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                )}
                {someSelected && !allSelected && (
                  <div className="w-2 h-0.5 bg-violet-400 rounded" />
                )}
              </div>
              {allSelected ? 'Deselect All' : 'Select All'}
            </button>

            <span className="text-xs text-gray-600 tabular-nums">
              {selectedCount} / {totalCount}
            </span>
          </div>

          {/* Virtualized list */}
          {flatItems.length === 0 ? (
            <div className="py-10 text-center text-sm text-gray-500">
              <svg className="w-8 h-8 mx-auto mb-2 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              No results for "{query}"
            </div>
          ) : (
            <div
              ref={parentRef}
              style={{ height: listHeight, overflowY: 'auto' }}
              className="scroll-smooth scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-transparent"
            >
              <div
                style={{
                  height: rowVirtualizer.getTotalSize(),
                  width: '100%',
                  position: 'relative',
                }}
              >
                {rowVirtualizer.getVirtualItems().map((virtualRow) => {
                  const item = flatItems[virtualRow.index];

                  if (item.type === 'groupHeader') {
                    return (
                      <div
                        key={`header-${virtualRow.index}`}
                        style={{
                          position: 'absolute',
                          top: virtualRow.start,
                          left: 0,
                          width: '100%',
                          height: virtualRow.size,
                        }}
                        className="flex items-center justify-between px-4 bg-gray-800/80 border-b border-white/5"
                      >
                        <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                          {item.label}
                        </span>
                        <span className="text-xs text-gray-700 tabular-nums">
                          {item.count}
                        </span>
                      </div>
                    );
                  }

                  const opt = item.option;
                  const isSelected = value.includes(opt.value);

                  return (
                    <OptionRow
                      key={opt.value}
                      option={opt}
                      isSelected={isSelected}
                      isActive={false}
                      style={{
                        position: 'absolute',
                        top: virtualRow.start,
                        left: 0,
                        width: '100%',
                        height: virtualRow.size,
                      }}
                      onToggle={toggleOption}
                    />
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
