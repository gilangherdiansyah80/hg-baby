"use client";
import { useState, useEffect } from "react";
import DashboardLayout from "../../components/Dashboardlayout";
import Link from "next/link";

const TampilDataPenjualan = () => {
  const [dataProduk, setDataProduk] = useState([]);

  const fetchData = async () => {
    const response = await fetch("https://hgbabykidswear.online/api/penjualan");
    const data = await response.json();
    setDataProduk(data.payload.datas);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDelete = async (id) => {
    try {
      const response = await fetch(
        `https://hgbabykidswear.online/api/penjualan/delete/${id}`,
        {
          method: "DELETE",
        }
      );

      const result = await response.json(); // Tambahkan ini

      if (response.ok) {
        alert("Penjualan Berhasil Dihapus");
        fetchData(); // Perbarui data
      } else {
        console.error(
          "Gagal menghapus penjualan:",
          result.message || response.statusText
        );
      }
    } catch (error) {
      console.error("Error saat menghapus penjualan:", error);
    }
  };

  const userLogin = localStorage.getItem("users");
  return (
    <DashboardLayout>
      <main className="flex flex-col gap-y-10">
        <section
          className={`flex justify-between items-center ${
            userLogin === "Kasir" ? "block" : "hidden"
          }`}
        >
          <button className="flex justify-center items-center bg-[#BA487F] text-white rounded-md p-3">
            <Link
              href="/dashboard/Penjualan/TambahPenjualan"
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
                  Jumlah Terjual
                </th>
                <th
                  className={`px-6 py-3 text-center text-sm font-semibold ${
                    userLogin === "Kasir" ? "block" : "hidden"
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
                    {item.jumlah_terjual}
                  </td>
                  <td
                    className={`px-6 py-4 flex gap-x-3 w-full ${
                      userLogin === "Kasir" ? "block" : "hidden"
                    }`}
                  >
                    <Link
                      href={`/dashboard/DataMaster/Tim/EditTim/${item.id_produk}`}
                      className="w-1/2 bg-green-500 text-white px-4 py-3 rounded-md text-center"
                    >
                      <button>Edit Produk</button>
                    </Link>
                    <button
                      onClick={() => handleDelete(item.id_penjualan)}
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

export default TampilDataPenjualan;
