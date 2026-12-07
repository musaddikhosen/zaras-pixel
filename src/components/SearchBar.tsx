import React, { useEffect, useState } from 'react';
import { Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface SearchBarProps {
  initialQuery?: string;
  placeholder?: string;
  size?: 'compact' | 'hero';
  className?: string;
}

export function SearchBar({
  initialQuery = '',
  placeholder = 'Search home décor products...',
  size = 'compact',
  className = '',
}: SearchBarProps) {
  const [query, setQuery] = useState(initialQuery);
  const navigate = useNavigate();

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (trimmed) {
      navigate(`/search?q=${encodeURIComponent(trimmed)}`);
    } else {
      navigate('/search');
    }
  };

  const isHero = size === 'hero';

  return (
    <form
      onSubmit={handleSubmit}
      role="search"
      aria-label="Search home décor products"
      className={`flex items-center bg-white rounded-full border border-[#EEDBCD] shadow-sm transition-shadow focus-within:shadow-md focus-within:ring-2 focus-within:ring-white/40 ${
        isHero ? 'p-1.5 pl-4' : 'p-1 pl-3 sm:pl-4'
      } ${className}`}
    >
      <Search
        className={`${isHero ? 'w-5 h-5' : 'w-4 h-4 sm:w-4.5 sm:h-4.5'} text-[#786B60] shrink-0 mr-2`}
        aria-hidden="true"
      />
      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={placeholder}
        aria-label="Search home décor products"
        className={`w-full min-w-0 bg-transparent text-[#30261F] placeholder-[#786B60]/80 focus:outline-none ${
          isHero ? 'text-sm sm:text-base py-1.5' : 'text-xs sm:text-sm py-1'
        }`}
      />
      <button
        type="submit"
        className={`shrink-0 rounded-full bg-[#FD5D02] hover:bg-[#E94D00] active:scale-[0.98] text-white font-semibold transition-colors whitespace-nowrap cursor-pointer ${
          isHero
            ? 'px-5 sm:px-7 py-2 sm:py-2.5 text-sm sm:text-base'
            : 'px-3 sm:px-4.5 py-1.5 text-xs sm:text-sm'
        }`}
      >
        Search
      </button>
    </form>
  );
}
