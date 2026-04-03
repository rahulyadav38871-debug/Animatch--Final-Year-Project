"use client"

import { useState } from "react"
import { SearchBar } from "@/components/search-bar"
import { AnimeGrid } from "@/components/anime-grid"
import { FilterSidebar, FilterDrawer } from "@/components/filter-sidebar"
import { EmptyState } from "@/components/empty-state"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function SearchPage() {
  const [query, setQuery] = useState("")
  const [results, setResults] = useState<any[]>([])
  const [hasSearched, setHasSearched] = useState(false)

  const handleSearch = async (q: string) => {
    setQuery(q)
    setHasSearched(true)

    if (!q.trim()) {
      setResults([])
      return
    }

    try {
      const res = await fetch(`/api/anime?search=${encodeURIComponent(q)}`)
      const data = await res.json()

      const mapped = data.map((row: any) => ({
        id: row.anime_id,
        anime_id: row.anime_id,
        title: row.name,
        titleJapanese: row.english_name || "",
        image: row.image_url || "/placeholder.png",
        banner: row.image_url || "/placeholder.png",
        score: row.score ? Number(row.score) : 0,
        rank: row.anime_rank ?? 0,
        year: row.aired || "Unknown",
        season: "",
        format: row.type || "Unknown",
        episodes: row.episodes ?? 0,
        duration: row.duration || "Unknown",
        studios: [],
        genres: [],
      }))

      setResults(mapped)
    } catch (error) {
      console.error("Search failed:", error)
      setResults([])
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
      <div className="mb-8 flex flex-col gap-4">
        <h1 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-foreground">
          Search Anime
        </h1>

        <div className="flex items-center gap-3">
          <SearchBar
            placeholder="Search by title, genre..."
            onSearch={handleSearch}
            showSuggestions={false}
            className="flex-1"
          />
          <FilterDrawer />
        </div>

        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            {hasSearched
              ? `${results.length} result${results.length !== 1 ? "s" : ""}${query ? ` for "${query}"` : ""}`
              : "Search for anime from the database"}
          </p>

          <Select defaultValue="popularity">
            <SelectTrigger className="w-40 bg-secondary text-foreground border-border">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="popularity">Popularity</SelectItem>
              <SelectItem value="rating">Rating</SelectItem>
              <SelectItem value="release">Release Date</SelectItem>
              <SelectItem value="title">Title</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="flex gap-8">
        <FilterSidebar />

        <div className="flex-1">
          {results.length > 0 ? (
            <AnimeGrid anime={results as any} />
          ) : hasSearched ? (
            <EmptyState
              title="No results found"
              description={`We couldn't find any anime matching "${query}". Try a different search term or adjust your filters.`}
              action={
                <Link href="/">
                  <Button
                    variant="outline"
                    className="border-border text-foreground hover:bg-secondary"
                  >
                    Browse Discover
                  </Button>
                </Link>
              }
            />
          ) : null}
        </div>
      </div>
    </div>
  )
}