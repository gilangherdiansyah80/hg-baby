import { NextResponse } from "next/server";
import db from "../../../../lib/db";
export const dynamic = "force-dynamic";

export async function POST(req) {
  try {
    const { nama_kategori } = await req.json();

    if (!nama_kategori || nama_kategori.trim() === "") {
      return NextResponse.json(
        { message: "Field nama_kategori harus diisi" },
        { status: 400 }
      );
    }

    const sql = `INSERT INTO kategori (nama_kategori) VALUES (?)`;
    const [result] = await db.query(sql, [nama_kategori]);

    return NextResponse.json(
      { message: "Kategori created successfully", result },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error in POST function:", error);
    return NextResponse.json(
      { message: "Failed to create kategori", error: error.message },
      { status: 500 }
    );
  }
}
