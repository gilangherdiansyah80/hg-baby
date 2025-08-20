"use client";

import DashboardLayout from "../../../components/Dashboardlayout";
import Link from "next/link";
import { useState, useEffect } from "react";

const UbahDataProduk = ({ params }) => {
  const { id } = params;
  const [formData, setFormData] = useState({
    nama_produk: "",
    harga: "",
    stok: "",
    id_kategori: "",
  });

  const [dataKategori, setDataKategori] = useState([]);

  // Ambil data produk berdasarkan ID
  const fetchProduk = async () => {
    try {
      const response = await fetch(
        `https://hgbabykidswear.online/api/produk/${id}`
      );
      const data = await response.json();
      if (response.ok) {
        setFormData({
          nama_produk: data.payload.datas.nama_produk || "",
          harga: data.payload.datas.harga || "",
          stok: data.payload.datas.stok || "",
          id_kategori: data.payload.datas.id_kategori || "",
        });
      } else {
        console.error("Gagal ambil data produk:", data.message);
      }
    } catch (error) {
      console.error("Error fetch produk:", error);
    }
  };

  // Ambil data kategori untuk dropdown
  const fetchKategori = async () => {
    try {
      const response = await fetch(
        "https://hgbabykidswear.online/api/kategori"
      );
      const data = await response.json();
      setDataKategori(data.payload.datas);
    } catch (error) {
      console.error("Error fetch kategori:", error);
    }
  };

  useEffect(() => {
    fetchProduk();
    fetchKategori();
  }, []);

  // Handle input change
  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // Submit perubahan
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(
        `https://hgbabykidswear.online/api/produk/edit/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const result = await response.json();
      if (response.ok) {
        alert("Produk berhasil diubah!");
        window.location.href = "/dashboard/DataMaster/Produk";
      } else {
        alert("Harap isi inputan terlebih dahulu!");
      }
    } catch (error) {
      console.error("Error update produk:", error);
    }
  };

  return (
    <DashboardLayout>
      <main className="flex flex-col gap-y-5">
        <h1 className="text-2xl font-bold text-[#BA487F]">Edit Produk</h1>
        <form className="flex flex-col gap-y-3" onSubmit={handleSubmit}>
          <input
            type="text"
            name="nama_produk"
            value={formData.nama_produk}
            onChange={handleChange}
            placeholder="Input Nama Produk"
            className="border border-[#BA487F] rounded-lg p-3"
          />
          <input
            type="number"
            name="harga"
            value={formData.harga}
            onChange={handleChange}
            placeholder="Input Harga"
            className="border border-[#BA487F] rounded-lg p-3"
          />
          <input
            type="number"
            name="stok"
            value={formData.stok}
            onChange={handleChange}
            placeholder="Input Stok"
            className="border border-[#BA487F] rounded-lg p-3"
          />
          <select
            name="id_kategori"
            value={formData.id_kategori}
            onChange={handleChange}
            className="border border-[#BA487F] rounded-lg p-3"
          >
            <option value="">Pilih Kategori</option>
            {dataKategori.map((kategori) => (
              <option key={kategori.id_kategori} value={kategori.id_kategori}>
                {kategori.nama_kategori}
              </option>
            ))}
          </select>
          <section className="w-full flex gap-x-3">
            <Link
              href="/dashboard/DataMaster/Produk"
              className="bg-[#BA487F] p-3 text-white rounded-lg w-1/2 text-center"
            >
              Cancel
            </Link>
            <button
              type="submit"
              className="bg-[#BA487F] p-3 text-white rounded-lg w-1/2"
            >
              Submit
            </button>
          </section>
        </form>
      </main>
    </DashboardLayout>
  );
};

export default UbahDataProduk;
