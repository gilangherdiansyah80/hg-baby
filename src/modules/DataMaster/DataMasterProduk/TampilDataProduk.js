"use client";
import { useState, useEffect } from "react";
import DashboardLayout from "../../../components/Dashboardlayout";
import Link from "next/link";

const TampilDataProduk = () => {
  const [dataProduk, setDataProduk] = useState([]);

  const fetchData = async () => {
    const response = await fetch("https://hgbabykidswear.online/api/produk");
    const data = await response.json();
    setDataProduk(data.payload.datas);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDelete = async (id) => {
    try {
      const response = await fetch(
        `https://hgbabykidswear.online/api/produk/delete/${id}`,
        {
          method: "DELETE",
        }
      );

      const result = await response.json(); // Tambahkan ini

      if (response.ok) {
        alert("Produk Berhasil Dihapus");
        fetchData(); // Perbarui data
      } else {
        console.error(
          "Gagal menghapus produk:",
          result.message || response.statusText
        );
      }
    } catch (error) {
      console.error("Error saat menghapus produk:", error);
    }
  };

  const userLogin = localStorage.getItem("users");
  return (
    <DashboardLayout>
      <main className="flex flex-col gap-y-10">
        <section
          className={`flex justify-between items-center ${
            userLogin === "Staff" ? "block" : "hidden"
          }`}
        >
          <button className="flex justify-center items-center bg-[#BA487F] text-white rounded-md p-3">
            <Link
              href="/dashboard/DataMaster/Produk/TambahProduk"
              className="flex gap-x-3 items-center"
            >
              <i className="fas fa-add"></i>
              <h1>Tambah Data</h1>
            </Link>
          </button>
        </section>

        <div className="overflow-x-auto w-full">
          <table className="min-w-full divide-y divide-gray-200 border border-gray-300 rounded-xl">
            <thead className="bg-[#BA487F] text-white">
              <tr>
                <th className="px-6 py-3 text-center text-sm font-semibold">
                  No
                </th>
                <th className="px-6 py-3 text-center text-sm font-semibold">
                  Nama Produk
                </th>
                <th className="px-6 py-3 text-center text-sm font-semibold">
                  Harga
                </th>
                <th className="px-6 py-3 text-center text-sm font-semibold">
                  Stok
                </th>
                <th className="px-6 py-3 text-center text-sm font-semibold">
                  Kategori
                </th>
                <th
                  className={`px-6 py-3 text-center text-sm font-semibold ${
                    userLogin === "Staff" ? "block" : "hidden"
                  }`}
                >
                  Aksi
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {dataProduk.map((item, index) => (
                <tr key={item.id_produk}>
                  <td className="px-6 py-4 text-gray-700 text-center">
                    {index + 1}
                  </td>
                  <td className="px-6 py-4 text-gray-700 text-center">
                    {item.nama_produk}
                  </td>
                  <td className="px-6 py-4 text-gray-700 font-medium text-center">
                    {item.harga.toLocaleString("id-ID", {
                      style: "currency",
                      currency: "IDR",
                    })}
                  </td>
                  <td className="px-6 py-4 text-gray-700 font-medium text-center">
                    {item.stok}
                  </td>
                  <td className="px-6 py-4 text-gray-700 font-medium text-center">
                    {item.nama_kategori}
                  </td>
                  <td
                    className={`px-6 py-4 flex gap-x-3 w-full ${
                      userLogin === "Staff" ? "block" : "hidden"
                    }`}
                  >
                    <Link
                      href={`/dashboard/DataMaster/Produk/UbahProduk/${item.id_produk}`}
                      className="w-1/2 bg-green-500 text-white px-4 py-3 rounded-md text-center"
                    >
                      <button>Edit Produk</button>
                    </Link>
                    <button
                      onClick={() => handleDelete(item.id_produk)}
                      className="bg-red-600 text-white px-4 py-2 rounded-md w-1/2"
                    >
                      Hapus Produk
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </DashboardLayout>
  );
};

export default TampilDataProduk;
