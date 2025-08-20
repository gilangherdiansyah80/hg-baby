"use client";
import { useState, useEffect } from "react";
import DashboardLayout from "../../../components/Dashboardlayout";
import Link from "next/link";

const TampilDataKategori = () => {
  const [dataKategori, setDataKategori] = useState([]);

  const fetchData = async (id) => {
    const response = await fetch("https://hgbabykidswear.online/api/kategori");
    const data = await response.json();
    setDataKategori(data.payload.datas);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDelete = async (id) => {
    try {
      const response = await fetch(
        `https://hgbabykidswear.online/api/kategori/delete/${id}`,
        {
          method: "DELETE",
        }
      );

      if (response.ok) {
        alert("Kategori Berhasil Dihapus");
        fetchData();
      } else {
        console.error("Failed to delete kategori:", response.statusText);
      }
    } catch (error) {
      console.error("Error deleting kategori:", error);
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
              href="/dashboard/DataMaster/Kategori/TambahKategori"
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
                  Nama Kategori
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
              {dataKategori.map((item, index) => (
                <tr key={item.id_kategori}>
                  <td className="px-6 py-4 text-gray-500 text-center">
                    {index + 1}
                  </td>
                  <td className="px-6 py-4 text-gray-500 text-center">
                    {item.nama_kategori}
                  </td>
                  <td
                    className={`px-6 py-4 flex gap-x-3 w-full ${
                      userLogin === "Staff" ? "block" : "hidden"
                    }`}
                  >
                    <Link
                      href={`/dashboard/DataMaster/Kategori/UbahKategori/${item.id_kategori}`}
                      className="w-1/2 bg-green-500 text-white px-4 py-2 rounded-md text-center"
                    >
                      <button>Edit Kategori</button>
                    </Link>
                    <button
                      onClick={() => handleDelete(item.id_kategori)}
                      className="bg-red-600 text-white px-4 py-2 rounded-md w-1/2"
                    >
                      Hapus Kategori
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

export default TampilDataKategori;
