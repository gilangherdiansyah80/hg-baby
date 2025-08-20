"use client";
import { useState, useEffect } from "react";
import DashboardLayout from "../../../components/Dashboardlayout";
import Link from "next/link";

const TambahDataProduk = () => {
  const [formData, setFormData] = useState({
    nama_produk: "",
    harga: "",
    stok: "",
    id_kategori: "",
  });
  const [loading, setLoading] = useState(false);
  const [dataKategori, setDataKategori] = useState([]);
  const [error, setError] = useState(null);
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value, // Menggunakan `name` daripada `id`
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(
        "https://hgbabykidswear.online/api/produk/create",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json", // kirim sebagai JSON
          },
          body: JSON.stringify(formData), // kirim formData sebagai JSON string
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to add produk");
      }

      const data = await response.json();
      console.log("Produk added:", data);

      setFormData({
        nama_produk: "",
        harga: "",
        stok: "",
        id_kategori: "",
      });

      alert("Produk berhasil ditambahkan!");
      window.location.href = "/dashboard/DataMaster/Produk";
    } catch (error) {
      alert("Harap isi semua inputan terlebih dahulu!");
      console.error("Error adding produk:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchData = async () => {
    try {
      const response = await fetch(
        "https://hgbabykidswear.online/api/kategori"
      );
      const data = await response.json();
      setDataKategori(data.payload.datas);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);
  return (
    <DashboardLayout>
      <main className="flex flex-col gap-y-5">
        <h1 className="text-2xl font-bold text-[#BA487F]">Add Produk</h1>
        {error && <p className="text-red-500">{error}</p>}
        <form className="flex flex-col gap-y-3" onSubmit={handleSubmit}>
          <input
            type="text"
            name="nama_produk" // Menggunakan username untuk referensi state
            value={formData.nama_produk} // Menghubungkan dengan state
            onChange={handleChange} // Memastikan handleChange menangani perubahan
            placeholder="Input Nama Produk"
            className="border border-[#BA487F] rounded-lg p-3"
          />
          <input
            type="number"
            name="harga" // Menggunakan username untuk referensi state
            value={formData.harga} // Menghubungkan dengan state
            onChange={handleChange} // Memastikan handleChange menangani perubahan
            placeholder="Input Harga"
            className="border border-[#BA487F] rounded-lg p-3"
          />
          <input
            type="number"
            name="stok" // Menggunakan username untuk referensi state
            value={formData.stok} // Menghubungkan dengan state
            onChange={handleChange} // Memastikan handleChange menangani perubahan
            placeholder="Input Stok"
            className="border border-[#BA487F] rounded-lg p-3"
          />
          <select
            name="id_kategori" // Menggunakan name untuk referensi state
            value={formData.id_kategori} // Menghubungkan dengan state
            onChange={handleChange} // Memastikan handleChange menangani perubahan
            className="border border-[#BA487F] rounded-lg p-3"
          >
            <option value="">Pilih Kategori</option>
            {dataKategori.map((item) => (
              <option
                key={item.id_kategori}
                value={item.id_kategori}
                name="id_kategori"
              >
                {item.nama_kategori}
              </option>
            ))}
          </select>
          <section className="w-full flex gap-x-3">
            <Link
              href="/dashboard/DataMaster/Produk"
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

export default TambahDataProduk;
