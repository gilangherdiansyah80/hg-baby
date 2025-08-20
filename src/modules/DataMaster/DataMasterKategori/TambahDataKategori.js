"use client";
import { useState } from "react";
import DashboardLayout from "../../../components/Dashboardlayout";
import Link from "next/link";

const TambahDataKategori = () => {
  const [formData, setFormData] = useState({
    nama_kategori: "", // Sinkron dengan backend
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(
        "https://hgbabykidswear.online/api/kategori/create",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json", // ✅ kirim dalam format JSON
          },
          body: JSON.stringify({
            nama_kategori: formData.nama_kategori, // ✅ sesuai backend
          }),
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to add kategori");
      }

      if (formData.nama_kategori.length === 0) {
        alert("Harap isi nama kategori terlebih dahulu!");
      }

      const data = await response.json();
      console.log("Kategori added:", data);
      setFormData({ nama_kategori: "" });
      alert("Kategori berhasil ditambahkan!");
      window.location.href = "/dashboard/DataMaster/Kategori";
    } catch (error) {
      // setError(error.message || "Something went wrong");
      alert("Harap isi nama kategori terlebih dahulu!");
      console.error("Error adding kategori:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <main className="flex flex-col gap-y-5">
        <h1 className="text-2xl font-bold text-[#BA487F]">Tambah Kategori</h1>
        {error && <p className="text-red-500">{error}</p>}
        <form className="flex flex-col gap-y-3" onSubmit={handleSubmit}>
          <input
            type="text"
            name="nama_kategori"
            value={formData.nama_kategori}
            onChange={handleChange}
            placeholder="Input Nama Kategori"
            className="border border-[#BA487F] rounded-lg p-3"
          />
          <section className="w-full flex gap-x-3">
            <Link
              href="/dashboard/DataMaster/Kategori"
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

export default TambahDataKategori;
