import db from "@/lib/db"
import { AnimeGrid } from "@/components/anime-grid"

interface PageProps {
  params: Promise<{ name: string }>
}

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
    image: row.image_url || "/placeholder.png",
    score: row.score ? Number(row.score) : 0,
    year: extractYear(row.aired),
    format: row.type || "Unknown",
    genres: []
  }
}

export default async function GenrePage({ params }: PageProps) {

  const { name } = await params

  const [rows]: any = await db.query(
    `
    SELECT a.*
    FROM anime a
    JOIN anime_genres ag ON a.anime_id = ag.anime_id
    JOIN genres g ON ag.genre_id = g.genre_id
    WHERE g.genre_name = ?
    `,
    [name]
  )

  const anime = rows.map((row: any) => mapAnime(row))

  return (
    <div className="mx-auto max-w-7xl p-6">

      <h1 className="text-2xl font-bold mb-6">
        {name} Anime
      </h1>

      <AnimeGrid anime={anime as any} />

    </div>
  )
}