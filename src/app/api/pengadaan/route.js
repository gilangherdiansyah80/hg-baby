import db from "../../../lib/db";
import response from "../../../utils/response";
export const dynamic = "force-dynamic";

export async function GET(request) {
  try {
    const [rows] = await db.query(`SELECT  
    pengadaan.id_pengadaan, pengadaan.jumlah_pembelian, pengadaan.safety_stok, pengadaan.hasil_peramalan, pengadaan.status, pengadaan.id_penjualan, penjualan.jumlah_terjual, penjualan.tanggal_penjualan, produk.nama_produk, produk.harga, produk.stok
    FROM pengadaan
    JOIN penjualan ON pengadaan.id_penjualan = penjualan.id_penjualan
    JOIN produk ON penjualan.id_produk = produk.id_produk
  `);

    // Menggunakan fungsi response
    const responseBody = response(200, rows, "Data retrieved successfully");

    return new Response(JSON.stringify(responseBody), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Database Query Error:", error);

    // Menggunakan fungsi response untuk error
    const responseBody = response(500, null, error.message);

    return new Response(JSON.stringify(responseBody), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
