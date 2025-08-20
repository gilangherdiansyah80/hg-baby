import { NextResponse } from "next/server";
import db from "../../../../lib/db"; // Sesuaikan dengan path kamu
export const dynamic = "force-dynamic";

export async function POST(req) {
  try {
    const body = await req.json(); // Ambil data dari body JSON

    const sql = `INSERT INTO produk (nama_produk, harga, stok, id_kategori) VALUES (?, ?, ?, ?)`;

    await db.query(sql, [
      body.nama_produk,
      body.harga,
      body.stok,
      body.id_kategori,
    ]);

    return NextResponse.json(
      { message: "Produk created successfully" },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error in POST function:", error);
    return NextResponse.json(
      { message: "Failed to create produk", error: error.message },
      { status: 500 }
    );
  }
}
