import { NextRequest, NextResponse } from "next/server";
import db from "@/lib/db";

export async function GET(req: NextRequest) {
  try {
    const search = req.nextUrl.searchParams.get("search");

    let query = "SELECT * FROM anime LIMIT 20";
    let values: string[] = [];

    if (search && search.trim() !== "") {
      query = `
        SELECT * 
        FROM anime
        WHERE name LIKE ? OR english_name LIKE ?
        LIMIT 20
      `;
      values = [`%${search}%`, `%${search}%`];
    }

    const [rows] = await db.query(query, values);
    return NextResponse.json(rows);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Database error" }, { status: 500 });
  }
}