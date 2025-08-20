"use client";
import { useState, useEffect } from "react";
import DashboardLayout from "../../components/Dashboardlayout";
import Link from "next/link";

const TambahDataPenjualan = () => {
  const [formData, setFormData] = useState({
    jumlah_terjual: "",
    id_produk: "",
  });
  const [dataProduk, setDataProduk] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const fetchDataProduk = async () => {
    try {
      const response = await fetch("https://hgbabykidswear.online/api/produk");
      const data = await response.json();
      setDataProduk(data.payload.datas);
    } catch (error) {
      console.error("Error fetching produk:", error);
    }
  };

  useEffect(() => {
    fetchDataProduk();
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(
        "https://hgbabykidswear.online/api/penjualan/create",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            jumlah_terjual: formData.jumlah_terjual,
            id_produk: formData.id_produk,
          }),
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to add kategori");
      }

      const data = await response.json();
      console.log("Penjualan added:", data);
      setFormData({ nama_kategori: "", id_produk: "" });
      alert("Penjualan berhasil ditambahkan!");
      window.location.href = "/dashboard/Penjualan";
    } catch (error) {
      alert("Harap isi inputan terlebih dahulu!");
      console.error("Error adding penjualan:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <main className="flex flex-col gap-y-5">
        <h1 className="text-2xl font-bold text-[#BA487F]">Tambah Penjualan</h1>
        {error && <p className="text-red-500">{error}</p>}
        <form className="flex flex-col gap-y-3" onSubmit={handleSubmit}>
          <select
            name="id_produk"
            value={formData.id_produk}
            onChange={handleChange}
            className="border border-[#BA487F] rounded-lg p-3"
          >
            <option value="">Pilih Produk</option>
            {dataProduk.map((produk) => (
              <option key={produk.id_produk} value={produk.id_produk}>
                {produk.nama_produk}
              </option>
            ))}
          </select>
          <input
            type="number"
            name="jumlah_terjual"
            value={formData.jumlah_terjual}
            onChange={handleChange}
            placeholder="Input Jumlah Penjualan"
            className="border border-[#BA487F] rounded-lg p-3"
          />
          <section className="w-full flex gap-x-3">
            <Link
              href="/dashboard/Penjualan"
              className="bg-red-500 p-3 text-white rounded-lg w-1/2 text-center"
            >
              Cancel
            </Link>
            <button
              type="submit"
              className={`bg-green-500 p-3 text-white rounded-lg w-1/2 ${
                loading ? "opacity-50 cursor-not-allowed" : ""
              }`}
              disabled={loading}
            >
              {loading ? "Submitting..." : "Submit"}
            </button>
          </section>
        </form>
      </main>
    </DashboardLayout>
  );
};

export default TambahDataPenjualan;
