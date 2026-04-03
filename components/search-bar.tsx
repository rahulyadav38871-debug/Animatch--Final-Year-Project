"use client"

import { useState, useRef, useEffect } from "react"
import { Search, X } from "lucide-react"
import { Input } from "@/components/ui/input"
import Link from "next/link"
import Image from "next/image"

interface SearchBarProps {
  placeholder?: string
  onSearch?: (query: string) => void
  showSuggestions?: boolean
  className?: string
}

interface AnimeResult {
  anime_id: number
  name: string
  english_name: string | null
  image_url: string
  type: string
  aired: string
}

export function SearchBar({
  placeholder = "Search anime...",
  onSearch,
  showSuggestions = true,
  className = "",
}: SearchBarProps) {
  const [query, setQuery] = useState("")
  const [open, setOpen] = useState(false)
  const [results, setResults] = useState<AnimeResult[]>([])
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  useEffect(() => {
    const fetchResults = async () => {
      if (!showSuggestions || query.trim().length < 2) {
        setResults([])
        return
      }

      try {
        const res = await fetch(`/api/anime?search=${encodeURIComponent(query)}`)
        const data = await res.json()
        setResults(Array.isArray(data) ? data.slice(0, 5) : [])
      } catch (error) {
        console.error("Search failed:", error)
        setResults([])
      }
    }

    fetchResults()
  }, [query, showSuggestions])

  return (
    <div ref={ref} className={`relative ${className}`}>
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="text"
          placeholder={placeholder}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            setOpen(true)
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              onSearch?.(query)
              setOpen(false)
            }
          }}
          onFocus={() => setOpen(true)}
          className="h-11 rounded-xl bg-secondary pl-10 pr-10"
        />

        {query && (
          <button
            onClick={() => {
              setQuery("")
              setResults([])
              setOpen(false)
            }}
            className="absolute right-3 top-1/2 -translate-y-1/2"
            aria-label="Clear search"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {open && results.length > 0 && (
        <div className="absolute top-full z-50 mt-2 w-full rounded-xl border bg-background shadow-lg">
          {results.map((anime) => (
            <Link
              key={anime.anime_id}
              href={`/anime/${anime.anime_id}`}
              className="flex items-center gap-3 p-3 hover:bg-muted"
              onClick={() => setOpen(false)}
            >
              <Image
                src={anime.image_url || "/placeholder.png"}
                alt={anime.name}
                width={32}
                height={44}
                className="rounded object-cover"
              />
              <div className="flex flex-col">
                <span className="text-sm font-medium">
                  {anime.name}
                </span>
                <span className="text-xs text-muted-foreground">
                  {anime.type} • {anime.aired}
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}