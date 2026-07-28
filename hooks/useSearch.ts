import { useEffect, useMemo, useState } from "react";

export interface SearchItem {
  id: string;
  title: string;
  description?: string;
  category?: string;
  slug?: string;
  tags?: string[];
  image?: string;
}

interface UseSearchProps {
  data: SearchItem[];
  initialQuery?: string;
}

interface UseSearchReturn {
  query: string;
  setQuery: React.Dispatch<React.SetStateAction<string>>;
  results: SearchItem[];
  totalResults: number;
  isSearching: boolean;
  clearSearch: () => void;
}

export default function useSearch({
  data,
  initialQuery = "",
}: UseSearchProps): UseSearchReturn {
  const [query, setQuery] = useState(initialQuery);
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    if (!query.trim()) {
      setIsSearching(false);
      return;
    }

    setIsSearching(true);

    const timer = setTimeout(() => {
      setIsSearching(false);
    }, 250);

    return () => clearTimeout(timer);
  }, [query]);

  const results = useMemo(() => {
    if (!query.trim()) return data;

    const search = query.toLowerCase();

    return data.filter((item) => {
      const title = item.title.toLowerCase();
      const description = item.description?.toLowerCase() ?? "";
      const category = item.category?.toLowerCase() ?? "";
      const slug = item.slug?.toLowerCase() ?? "";
      const tags = item.tags?.join(" ").toLowerCase() ?? "";

      return (
        title.includes(search) ||
        description.includes(search) ||
        category.includes(search) ||
        slug.includes(search) ||
        tags.includes(search)
      );
    });
  }, [data, query]);

  const clearSearch = () => {
    setQuery("");
  };

  return {
    query,
    setQuery,
    results,
    totalResults: results.length,
    isSearching,
    clearSearch,
  };
}