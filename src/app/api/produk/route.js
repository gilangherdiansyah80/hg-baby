import response from "../../../utils/response";
import db from "../../../lib/db";
export const dynamic = "force-dynamic";

export async function GET(request) {
  try {
    // Melakukan join antara tabel tim dan users berdasarkan FK user_id
    const [rows] = await db.query(`
  SELECT 
    produk.id_produk,
    produk.nama_produk,
    produk.harga,
    produk.stok,
    kategori.id_kategori,
    kategori.nama_kategori
  FROM produk
  JOIN kategori ON produk.id_kategori = kategori.id_kategori
`);

    const responseBody = response(200, rows, "Data retrieved successfully");

    return new Response(JSON.stringify(responseBody), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Database Query Error:", error);

    const responseBody = response(500, null, error.message);

    return new Response(JSON.stringify(responseBody), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
