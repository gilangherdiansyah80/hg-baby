"use client";
import DashboardLayout from "../../components/Dashboardlayout";
import { useState, useEffect } from "react";
export const dynamic = "force-dynamic";

const Home = () => {
  const [dataProduk, setDataProduk] = useState([]);
  const [dataKategori, setDataKategori] = useState([]);
  const [dataPenjualan, setDataPenjualan] = useState([]);

  useEffect(() => {
    fetch("https://hgbabykidswear.online/api/produk")
      .then((response) => response.json())
      .then((data) => setDataProduk(data.payload.datas));
  }, []);

  useEffect(() => {
    fetch("https://hgbabykidswear.online/api/kategori")
      .then((response) => response.json())
      .then((data) => setDataKategori(data.payload.datas));
  }, []);

  useEffect(() => {
    fetch("https://hgbabykidswear.online/api/penjualan")
      .then((response) => response.json())
      .then((data) => setDataPenjualan(data.payload.datas));
  });

  return (
    <DashboardLayout>
      <main className="flex flex-col gap-y-3">
        <ul className="flex gap-x-3 w-full">
          <li className="bg-[#BA487F] p-3 rounded-lg text-white w-1/2 flex gap-y-3 items-center justify-between">
            <i className="fa-solid fa-users text-4xl"></i>
            <section className="flex flex-col gap-y-1 items-center">
              <h1>Total Produk</h1>
              <h2>{dataProduk.length}</h2>
            </section>
          </li>
          <li className="bg-[#BA487F] p-3 rounded-lg text-white w-1/2 flex gap-y-3 items-center justify-between">
            <i className="fa-solid fa-bug text-4xl"></i>
            <section className="flex flex-col gap-y-1 items-center">
              <h1>Total Kategori</h1>
              <h2>{dataKategori.length}</h2>
            </section>
          </li>
          <li className="bg-[#BA487F] p-3 rounded-lg text-white w-1/2 flex gap-y-3 items-center justify-between">
            <i className="fa-solid fa-bug text-4xl"></i>
            <section className="flex flex-col gap-y-1 items-center">
              <h1>Total Penjualan</h1>
              <h2>{dataPenjualan.length}</h2>
            </section>
          </li>
        </ul>
      </main>
    </DashboardLayout>
  );
};

export default Home;
