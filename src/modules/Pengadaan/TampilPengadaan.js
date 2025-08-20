"use client";
import { useState, useEffect } from "react";
import DashboardLayout from "../../components/Dashboardlayout";
import { filter } from "framer-motion/client";

const TampilPengadaan = () => {
  const [dataPengadaan, setDataPengadaan] = useState([]);

  const fetchData = async () => {
    const response = await fetch("https://hgbabykidswear.online/api/pengadaan");
    const data = await response.json();
    setDataPengadaan(data.payload.datas);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSubmit = async (id) => {
    try {
      const response = await fetch(
        `https://hgbabykidswear.online/api/pengadaan/edit/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ status: "Konfirmasi" }),
        }
      );

      const result = await response.json();
      if (response.ok) {
        alert("Berhasil Melakukan Konfirmasi");
        window.location.reload(); // ✅ perbaikan
      } else {
        alert("Gagal update: " + result.message);
      }
    } catch (error) {
      console.error("Error updating pengadaan:", error);
    }
  };

  const role = localStorage.getItem("users");

  const filteredData = dataPengadaan.filter((item) => {
    if (role === "Owner") {
      return item.status === "Menunggu Konfirmasi";
    } else if (role === "Staff") {
      return item.status === "Konfirmasi";
    } else {
      return true;
    }
  });

  return (
    <DashboardLayout>
      <main>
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
                  Jumlah yang Dibeli
                </th>
                <th className="px-6 py-3 text-center text-sm font-semibold">
                  Stok Tersedia
                </th>
                <th className="px-6 py-3 text-center text-sm font-semibold">
                  Safety Stok
                </th>
                <th className="px-6 py-3 text-center text-sm font-semibold">
                  Hasil Peramalan
                </th>
                <th
                  className={`px-6 py-3 text-center text-sm font-semibold ${
                    role === "Staff" ? "block" : "hidden"
                  }`}
                >
                  Status
                </th>
                <th
                  className={`px-6 py-3 text-center text-sm font-semibold ${
                    role === "Owner" ? "block" : "hidden"
                  }`}
                >
                  Aksi
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredData.length > 0 ? (
                filteredData.map((item, index) => (
                  <tr key={item.id_pengadaan} className="hover:bg-gray-100">
                    <td className="px-6 py-4 text-gray-700 text-center">
                      {index + 1}
                    </td>
                    <td className="px-6 py-4 text-gray-700 text-center">
                      {item.nama_produk}
                    </td>
                    <td className="px-6 py-4 text-gray-700 text-center">
                      {item.jumlah_pembelian}
                    </td>
                    <td className="px-6 py-4 text-gray-700 font-medium text-center">
                      {item.stok}
                    </td>
                    <td className="px-6 py-4 text-gray-700 font-medium text-center">
                      {item.safety_stok}
                    </td>
                    <td className="px-6 py-4 text-gray-700 font-medium text-center">
                      {item.hasil_peramalan}
                    </td>
                    <td
                      className={`px-6 py-4 text-gray-700 font-medium text-center ${
                        role === "Staff" ? "block" : "hidden"
                      }`}
                    >
                      {item.status}
                    </td>
                    <td
                      className={`px-6 py-4 text-gray-700 font-medium text-center ${
                        role === "Owner" ? "block" : "hidden"
                      }`}
                    >
                      <button
                        type="submit"
                        onClick={() => handleSubmit(item.id_pengadaan)}
                        className="bg-[#BA487F] text-white px-2 py-1 rounded-md"
                      >
                        Konfirmasi Peramalan
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="8"
                    className="px-6 py-4 text-gray-700 text-center"
                  >
                    Tidak ada data
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </main>
    </DashboardLayout>
  );
};

export default TampilPengadaan;
