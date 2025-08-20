import { NextResponse } from "next/server";
import db from "../../../../lib/db"; // sesuaikan path
export const dynamic = "force-dynamic";

export async function POST(req) {
  try {
    const body = await req.json();
    const { jumlah_terjual, id_produk } = body;

    // Insert penjualan
    const insertSql = `INSERT INTO penjualan (jumlah_terjual, id_produk) VALUES (?, ?)`;
    await db.query(insertSql, [jumlah_terjual, id_produk]);

    // Update stok produk
    const updateSql = `UPDATE produk SET stok = GREATEST(stok - ?, 0) WHERE id_produk = ?`;
    const [result] = await db.query(updateSql, [jumlah_terjual, id_produk]);

    console.log("Update Result:", result); // Lihat apakah ada baris yang diubah

    return NextResponse.json(
      { message: "Penjualan dan stok berhasil diproses" },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error in POST function:", error.message);
    return NextResponse.json(
      { message: "Gagal menambahkan penjualan", error: error.message },
      { status: 500 }
    );
  }
}
