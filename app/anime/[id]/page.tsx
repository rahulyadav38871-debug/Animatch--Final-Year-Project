import { notFound } from "next/navigation"
import db from "@/lib/db"

import { AnimeDetailsHeader } from "../../../components/anime-details/details-header"
import { AnimeDetailsActions } from "../../../components/anime-details/details-actions"
import { AnimeDetailsTabs } from "../../../components/anime-details/details-tabs"

interface PageProps {
  params: Promise<{ id: string }>
}

function extractYear(aired?: string | null) {
  if (!aired) return "Unknown"
  const match = aired.match(/\d{4}/)
  return match ? match[0] : "Unknown"
}

function mapAnime(row: any, genres: string[] = []) {
  return {
    id: row.anime_id,
    anime_id: row.anime_id,
    title: row.name,
    name: row.name,
    english_name: row.english_name || "",
    titleJapanese: row.english_name || "",
    image: row.image_url || "/placeholder.png",
    image_url: row.image_url || "/placeholder.png",
    banner: row.image_url || "/placeholder.png",
    synopsis: row.synopsis || "",
    score: row.score ? Number(row.score) : 0,
    rating: row.score ? Number(row.score) : 0,
    rank: row.anime_rank ?? 0,
    year: extractYear(row.aired),
    season: "",
    aired: row.aired || "Unknown",
    format: row.type || "Unknown",
    type: row.type || "Unknown",
    episodes: row.episodes ?? 0,
    status: row.status || "Unknown",
    duration: row.duration || "Unknown",
    source: row.source || "Unknown",
    content_rating: row.rating || "Unknown",
    popularity: row.popularity ?? 0,
    favorites: row.favorites ?? 0,
    studios: [],
    genres: genres ?? [],
    reasons: [],
  }
}

export default async function AnimeDetailsPage({ params }: PageProps) {
  const { id } = await params

  const [animeRows]: any = await db.query(
    "SELECT * FROM anime WHERE anime_id = ? LIMIT 1",
    [id]
  )

  const animeRow = animeRows[0]

  if (!animeRow) {
    notFound()
  }

  const [genreRows]: any = await db.query(
    `
    SELECT g.genre_name
    FROM anime_genres ag
    JOIN genres g ON ag.genre_id = g.genre_id
    WHERE ag.anime_id = ?
    `,
    [id]
  )

  const animeGenres = genreRows.map((g: any) => g.genre_name)
  const anime = mapAnime(animeRow, animeGenres)

  const [recRows]: any = await db.query(
    `
    SELECT DISTINCT a.*
    FROM anime a
    JOIN anime_genres ag ON a.anime_id = ag.anime_id
    WHERE ag.genre_id IN (
      SELECT genre_id
      FROM anime_genres
      WHERE anime_id = ?
    )
    AND a.anime_id != ?
    ORDER BY a.score DESC, a.popularity ASC
    LIMIT 6
    `,
    [id, id]
  )

  const recommendations = recRows.map((row: any) => mapAnime(row))
  const reasons = recommendations.map((rec: any) => {
  const sharedGenres = (rec.genres || []).filter((g: string) =>
    (anime.genres || []).includes(g)
  )

  if (sharedGenres.length > 0) {
    return `Because you liked ${sharedGenres[0]} anime`
  }

  return "Recommended based on similar anime"
})
  return (
    <div className="flex flex-col">
      <AnimeDetailsHeader anime={anime as any} />

      <div className="mx-auto w-full max-w-7xl px-4 py-8">
        <AnimeDetailsActions />

        <AnimeDetailsTabs
          anime={anime as any}
          recommendations={recommendations as any}
          reasons={reasons}
        />
      </div>
    </div>
  )
}