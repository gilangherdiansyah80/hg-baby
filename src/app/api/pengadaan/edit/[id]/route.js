import db from "../../../../../lib/db";
import { NextResponse } from "next/server";
export const dynamic = "force-dynamic";

export async function PUT(req, { params }) {
  const { id } = params; // Mengambil ID dari params
  const { status } = await req.json(); // Parsing body request

  // Validasi input
  if (!id || !status) {
    return NextResponse.json(
      { message: "All fields are required" },
      { status: 400 }
    );
  }

  // Query SQL untuk update data
  const sql = "UPDATE pengadaan SET status = ? WHERE id_pengadaan = ?";
  const queryParams = [status, id]; // Ubah nama variabel params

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
