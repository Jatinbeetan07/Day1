import { useState, useEffect, useRef } from 'react';
import { Search, MapPin, Loader2, X, AlertCircle } from 'lucide-react';
import { searchCities } from '../services/weatherApi';

export default function CitySearch({ onSelectCity }) {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState(null);
  const [hasSearchedEmpty, setHasSearchedEmpty] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const containerRef = useRef(null);
  const inputRef = useRef(null);
  const suppressNextSearchRef = useRef(false);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(e) {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Debounced live city autocomplete
  useEffect(() => {
    if (suppressNextSearchRef.current) {
      suppressNextSearchRef.current = false;
      return;
    }

    const trimmed = query.trim();
    if (trimmed.length < 2) {
      setSuggestions([]);
      setHasSearchedEmpty(false);
      setSearchError(null);
      setIsSearching(false);
      return;
    }

    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setIsSearching(true);
      setSearchError(null);
      setHasSearchedEmpty(false);

      try {
        const results = await searchCities(trimmed, controller.signal);
        setSuggestions(results);
        setHasSearchedEmpty(results.length === 0);
        setActiveIndex(results.length > 0 ? 0 : -1);
        setIsOpen(true);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setSearchError(err.message || 'Search failed. Please try again.');
          setSuggestions([]);
          setIsOpen(true);
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsSearching(false);
        }
      }
    }, 320);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  const handleChooseCity = (city) => {
    suppressNextSearchRef.current = true;
    setQuery(city.country ? `${city.name}, ${city.country}` : city.name);
    setSuggestions([]);
    setIsOpen(false);
    setHasSearchedEmpty(false);
    setSearchError(null);
    setActiveIndex(-1);
    onSelectCity(city);
    inputRef.current?.blur();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;

    if (suggestions.length > 0) {
      const chosen = activeIndex >= 0 ? suggestions[activeIndex] : suggestions[0];
      handleChooseCity(chosen);
      return;
    }

    // Immediate lookup if user hits Enter quickly before debounce finishes
    setIsSearching(true);
    setSearchError(null);
    setHasSearchedEmpty(false);
    try {
      const results = await searchCities(trimmed);
      if (results.length > 0) {
        handleChooseCity(results[0]);
      } else {
        setSuggestions([]);
        setHasSearchedEmpty(true);
        setIsOpen(true);
      }
    } catch (err) {
      setSearchError(err.message || 'Search failed.');
      setIsOpen(true);
    } finally {
      setIsSearching(false);
    }
  };

  const handleKeyDown = (e) => {
    if (!isOpen && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
      if (suggestions.length > 0) setIsOpen(true);
      return;
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (prev < suggestions.length - 1 ? prev + 1 : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (prev > 0 ? prev - 1 : suggestions.length - 1));
    } else if (e.key === 'Escape') {
      setIsOpen(false);
      setActiveIndex(-1);
    }
  };

  const handleClear = () => {
    setQuery('');
    setSuggestions([]);
    setHasSearchedEmpty(false);
    setSearchError(null);
    setIsOpen(false);
    inputRef.current?.focus();
  };

  return (
    <div ref={containerRef} className="relative w-full">
      <form onSubmit={handleSubmit} role="search" aria-label="Search city weather">
        <div className="relative flex items-center">
          <Search
            size={18}
            className="pointer-events-none absolute left-3.5 text-slate-500 dark:text-slate-400"
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              if (!isOpen) setIsOpen(true);
            }}
            onFocus={() => {
              if (suggestions.length > 0 || hasSearchedEmpty || searchError) {
                setIsOpen(true);
              }
            }}
            onKeyDown={handleKeyDown}
            placeholder="Search any city worldwide (e.g. Tokyo, Paris)..."
            aria-label="Search city"
            aria-autocomplete="list"
            aria-expanded={isOpen}
            aria-controls="city-search-listbox"
            className="glass-pill w-full rounded-2xl py-2.5 pl-10 pr-10 text-sm text-slate-800 placeholder-slate-500 outline-none transition-all duration-200 focus:border-sky-400 focus:ring-2 focus:ring-sky-400/30 dark:text-slate-100 dark:placeholder-slate-400"
          />

          <div className="absolute right-3 flex items-center">
            {isSearching ? (
              <Loader2 size={17} className="animate-spin text-sky-500" aria-label="Searching" />
            ) : query ? (
              <button
                type="button"
                onClick={handleClear}
                aria-label="Clear search"
                className="rounded-full p-1 text-slate-500 transition-colors hover:bg-slate-900/10 hover:text-slate-700 dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-slate-200"
              >
                <X size={15} />
              </button>
            ) : null}
          </div>
        </div>
      </form>

      {isOpen && (suggestions.length > 0 || hasSearchedEmpty || searchError) && (
        <div
          id="city-search-listbox"
          role="listbox"
          aria-label="City suggestions"
          className="glass-card absolute left-0 right-0 top-[calc(100%+0.5rem)] z-50 max-h-80 overflow-y-auto rounded-2xl p-1.5 shadow-2xl"
        >
          {searchError && (
            <div className="flex items-center gap-2.5 rounded-xl px-3.5 py-3 text-sm text-rose-600 dark:text-rose-400">
              <AlertCircle size={17} className="shrink-0" />
              <span>{searchError}</span>
            </div>
          )}

          {!searchError && hasSearchedEmpty && (
            <div className="flex items-center gap-2.5 rounded-xl px-3.5 py-3 text-sm text-slate-600 dark:text-slate-300">
              <AlertCircle size={17} className="shrink-0 text-amber-500" />
              <span>
                No matching cities found for <strong>&ldquo;{query.trim()}&rdquo;</strong>. Check
                the spelling and try again.
              </span>
            </div>
          )}

          {suggestions.map((city, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={city.id}
                type="button"
                role="option"
                aria-selected={isActive}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => handleChooseCity(city)}
                className={`flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition-colors ${
                  isActive
                    ? 'bg-sky-500/15 text-slate-900 dark:bg-sky-400/20 dark:text-white'
                    : 'text-slate-700 hover:bg-slate-900/5 dark:text-slate-200 dark:hover:bg-white/5'
                }`}
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <MapPin
                    size={16}
                    className="shrink-0 text-sky-600 dark:text-sky-400"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <div className="truncate text-sm font-semibold">{city.name}</div>
                    <div className="truncate text-xs text-slate-500 dark:text-slate-400">
                      {[city.admin1, city.country].filter(Boolean).join(', ')}
                    </div>
                  </div>
                </div>
                {city.countryCode && (
                  <span className="shrink-0 rounded-md bg-slate-900/5 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:bg-white/10 dark:text-slate-300">
                    {city.countryCode}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
