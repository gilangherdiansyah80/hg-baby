"use client";

import DashboardLayout from "../../../components/Dashboardlayout";
import Link from "next/link";
import { useState, useEffect } from "react";

const UbahDataKategori = ({ params }) => {
  const [dataForm, setDataForm] = useState({
    nama_kategori: "",
  });
  const { id } = params;

  // Fungsi untuk mendapatkan data produk
  const fetchData = async () => {
    try {
      const response = await fetch(
        `https://hgbabykidswear.online/api/kategori/${id}`
      );
      const data = await response.json();

      if (response.ok) {
        setDataForm({
          nama_tol: data.payload.datas.nama_tol || "",
          ruas_tol: data.payload.datas.ruas_tol || "",
        });
      } else {
        console.error("Failed to fetch jalur tol:", data.message);
      }
    } catch (error) {
      console.error("Error fetching jalur tol:", error);
    }
  };

  // Fungsi untuk menangani perubahan input
  const handleChange = (e) => {
    const { name, value } = e.target;
    setDataForm((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  // Fungsi untuk submit data
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(
        `https://hgbabykidswear.online/api/kategori/edit/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(dataForm),
        }
      );

      const result = await response.json();
      if (response.ok) {
        alert("Kategori Berhasil Diubah!");
        // Redirect user to product management page
        window.location.href = "/dashboard/DataMaster/Kategori";
      } else {
        alert("Harap isi inputan terlebih dahulu!");
      }
    } catch (error) {
      console.error("Error updating kategori:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <DashboardLayout>
      <main className="flex flex-col gap-y-5">
        <h1 className="text-2xl font-bold text-[#BA487F]">Edit Kategori</h1>
        <form className="flex flex-col gap-y-3" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Input Nama Kategori"
            name="nama_kategori"
            value={dataForm.nama_kategori}
            onChange={handleChange}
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
              className="bg-green-500 p-3 text-white rounded-lg w-1/2"
            >
              Submit
            </button>
          </section>
        </form>
      </main>
    </DashboardLayout>
  );
};

export default UbahDataKategori;
