import { NextResponse } from "next/server";
import db from "../../../../lib/db"; // sesuaikan path
export const dynamic = "force-dynamic";

export async function POST(req) {
  try {
    const body = await req.json();
    const {
      jumlah_pembelian,
      safety_stok,
      hasil_peramalan,
      status,
      id_penjualan,
    } = body;

    // Insert pengadaan
    const insertSql = `INSERT INTO pengadaan (jumlah_pembelian, safety_stok, hasil_peramalan, status, id_penjualan) VALUES (?, ?, ?, ?, ?)`;
    await db.query(insertSql, [
      jumlah_pembelian,
      safety_stok,
      hasil_peramalan,
      status,
      id_penjualan,
    ]);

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
