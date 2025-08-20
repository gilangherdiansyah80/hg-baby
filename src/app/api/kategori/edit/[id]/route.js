import db from "../../../../../lib/db";
import { NextResponse } from "next/server";
export const dynamic = "force-dynamic";

export async function PUT(req, { params }) {
  const { id } = params; // Mengambil ID dari params
  const { nama_kategori } = await req.json(); // Parsing body request

  // Validasi input
  if (!id || !nama_kategori) {
    return NextResponse.json(
      { message: "All fields are required" },
      { status: 400 }
    );
  }

  // Query SQL untuk update data
  const sql = "UPDATE kategori SET nama_kategori = ? WHERE id_kategori = ?";
  const queryParams = [nama_kategori, id]; // Ubah nama variabel params

  try {
    const [result] = await db.query(sql, queryParams);
    return NextResponse.json(
      { message: "Kategori updated successfully", result },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error updating kategori:", error);
    return NextResponse.json(
      { message: "Error updating kategori" },
      { status: 500 }
    );
  }
}
