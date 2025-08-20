import db from "../../../../../lib/db";
import { NextResponse } from "next/server";
export const dynamic = "force-dynamic";

export async function DELETE(request, { params }) {
  const { id } = params;

  if (!id) {
    return NextResponse.json(
      { message: "Kategori ID is required" },
      { status: 400 }
    );
  }

  const sql = "DELETE FROM kategori WHERE id_kategori = ?";
  try {
    const [result] = await db.query(sql, [id]);

    if (result.affectedRows === 0) {
      return NextResponse.json(
        { message: "Kategori not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { message: "Kategori deleted successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.log("Error deleting kategori:", error);
    return NextResponse.json(
      { message: "Failed to delete kategori" },
      { status: 500 }
    );
  }
}
