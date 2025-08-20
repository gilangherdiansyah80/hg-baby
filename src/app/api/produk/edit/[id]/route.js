import db from "../../../../../lib/db";
import { NextResponse } from "next/server";
export const dynamic = "force-dynamic";

export async function PUT(req, { params }) {
  const { id } = params;
  const { nama_produk, harga, stok, id_kategori } = await req.json();

  // Validasi
  if (!id || !nama_produk || !harga || !stok || !id_kategori) {
    return NextResponse.json(
      { message: "Semua field harus diisi" },
      { status: 400 }
    );
  }

  const sql = `
    UPDATE produk 
    SET nama_produk = ?, harga = ?, stok = ?, id_kategori = ? 
    WHERE id_produk = ?
  `;
  const queryParams = [nama_produk, harga, stok, id_kategori, id];

  try {
    const [result] = await db.query(sql, queryParams);

    if (result.affectedRows === 0) {
      return NextResponse.json(
        { message: "Produk tidak ditemukan" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { message: "Produk berhasil diperbarui", result },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error updating produk:", error);
    return NextResponse.json(
      { message: "Gagal memperbarui produk", error: error.message },
      { status: 500 }
    );
  }
}
