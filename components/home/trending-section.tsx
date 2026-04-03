import { AnimeRow } from "@/components/anime-row"
import db from "@/lib/db"

function extractYear(aired?: string | null) {
  if (!aired) return "Unknown"
  const match = aired.match(/\d{4}/)
  return match ? match[0] : "Unknown"
}

function mapAnime(row: any) {
  return {
    id: row.anime_id,
    anime_id: row.anime_id,
    title: row.name,
    titleJapanese: row.english_name || "",
    image: row.image_url || "/placeholder.png",
    banner: row.image_url || "/placeholder.png",
    score: row.score ? Number(row.score) : 0,
    rank: row.anime_rank ?? 0,
    year: extractYear(row.aired),
    season: "",
    format: row.type || "Unknown",
    episodes: row.episodes ?? 0,
    duration: row.duration || "Unknown",
    studios: [],
    genres: [],
  }
}

export async function TrendingSection() {
  const [rows]: any = await db.query(
    "SELECT * FROM anime ORDER BY popularity ASC LIMIT 10"
  )

  const trending = rows.map((row: any) => mapAnime(row))

  return <AnimeRow title="Trending Now" anime={trending} />
}