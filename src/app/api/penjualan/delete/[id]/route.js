import db from "../../../../../lib/db";
import { NextResponse } from "next/server";
export const dynamic = "force-dynamic";

export async function DELETE(request, { params }) {
  const { id } = params;

  if (!id) {
    return NextResponse.json(
      { message: "Penjualan ID is required" },
      { status: 400 }
    );
  }

  const sql = "DELETE FROM penjualan WHERE id_penjualan = ?";
  try {
    const [result] = await db.query(sql, [id]);

    if (result.affectedRows === 0) {
      return NextResponse.json(
        { message: "Penjualan not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { message: "Penjualan deleted successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.log("Error deleting penjualan:", error);
    return NextResponse.json(
      { message: "Failed to delete penjualan" },
      { status: 500 }
    );
  }
}
