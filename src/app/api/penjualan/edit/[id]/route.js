import db from "../../../../../lib/db";
import { NextResponse } from "next/server";
export const dynamic = "force-dynamic";

export async function PUT(req, { params }) {
  const { id } = params; // Mengambil ID dari params
  const { jumlah_terjual, id_produk } = await req.json(); // Parsing body request

  // Validasi input
  if (!id || !jumlah_terjual || !id_produk) {
    return NextResponse.json(
      { message: "All fields are required" },
      { status: 400 }
    );
  }

  // Query SQL untuk update data
  const sql =
    "UPDATE penjualan SET jumlah_terjual = ?, id_produk = ? WHERE id_penjualan = ?";
  const queryParams = [jumlah_terjual, id_produk, id]; // Ubah nama variabel params

  try {
    const [result] = await db.query(sql, queryParams);
    return NextResponse.json(
      { message: "Penjualan updated successfully", result },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error updating penjualan:", error);
    return NextResponse.json(
      { message: "Error updating penjualan" },
      { status: 500 }
    );
  }
}
