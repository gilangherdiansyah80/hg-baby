"use client";
import { data } from "framer-motion/client";
import DashboardLayout from "../../components/Dashboardlayout";
import { useState, useEffect } from "react";

const PenentuanPembelianSection = () => {
  const [dataPenjualan, setDataPenjualan] = useState([]);
  const [dataForm, setDataForm] = useState({
    bulan: "",
    produk: "",
  });
  const [showHasilPeramalan, setShowHasilPeramalan] = useState(false);
  const [safetyStok, setSafetyStok] = useState(0);
  const [dataSelected, setDataSelected] = useState({
    selectProduk: "",
    selectBulan: "",
    selectTahun: "",
  });
  const [periode, setPeriode] = useState(3);
  const [hasilPeramalan, setHasilPeramalan] = useState(0);
  const [penentuanPembelian, setPenentuanPembelian] = useState(0);
  const [stokBarang, setStokBarang] = useState(0);
  const [inputProduk, setInputProduk] = useState([]);

  const handleChange = (e) => {
    setDataForm({
      ...dataForm,
      [e.target.name]: e.target.value,
    });
  };

  const handleChangeSelect = (e) => {
    setDataSelected({
      ...dataSelected,
      [e.target.name]: e.target.value,
    });
  };

  const fetchDataPenjualan = async () => {
    const response = await fetch("https://hgbabykidswear.online/api/penjualan");
    const data = await response.json();
    setDataPenjualan(data.payload.datas);
  };

  useEffect(() => {
    fetchDataPenjualan();
  }, []);

  const changeNumberToMonth = (number) => {
    const months = [
      "Januari",
      "Februari",
      "Maret",
      "April",
      "Mei",
      "Juni",
      "Juli",
      "Agustus",
      "September",
      "Oktober",
      "November",
      "Desember",
    ];
    return months[number - 1];
  };

  const filteredDataPenjualan = dataPenjualan.filter((item) => {
    const bulan = changeNumberToMonth(item.tanggal_penjualan.slice(5, 7));
    const tahun = item.tanggal_penjualan.slice(0, 4);

    return (
      (dataSelected.selectProduk === "" ||
        item.nama_produk === dataSelected.selectProduk) &&
      (dataSelected.selectBulan === "" || bulan === dataSelected.selectBulan) &&
      (dataSelected.selectTahun === "" || tahun === dataSelected.selectTahun)
    );
  });

  const uniqueMonths = dataPenjualan.filter((item, index, self) => {
    const month = changeNumberToMonth(item.tanggal_penjualan.slice(5, 7));
    return (
      self.findIndex(
        (i) => changeNumberToMonth(i.tanggal_penjualan.slice(5, 7)) === month
      ) === index
    );
  });

  const uniqueProducts = dataPenjualan.filter((item, index, self) => {
    return self.findIndex((i) => i.nama_produk === item.nama_produk) === index;
  });

  const hitungPeramalan = (e) => {
    e.preventDefault();
    setShowHasilPeramalan(true);

    // ambil semua data penjualan sesuai dengan produk yang diinputkan
    const filteredData = dataPenjualan.filter(
      (item) =>
        item.nama_produk === dataForm.produk &&
        item.tanggal_penjualan.slice(0, 4) === dataForm.bulan.slice(0, 4)
    );

    // hitung penjualan terbanyak untuk 12 bulan
    const penjualanPerBulan = Array.from({ length: 12 }, () => 0);
    filteredData.map((item) => {
      penjualanPerBulan[item.tanggal_penjualan.slice(5, 7) - 1] +=
        item.jumlah_terjual;
    });

    const penjualanTerbanyak = Math.max(
      ...filteredData.map((item) => item.jumlah_terjual)
    );

    // hitung rata-rata penjualan per bulan
    const rataRataPenjualan =
      penjualanPerBulan.reduce((total, penjualan) => total + penjualan, 0) /
      penjualanPerBulan.length;

    // safety stok
    const safetyStok = Math.abs((penjualanTerbanyak - rataRataPenjualan) * 1);

    setSafetyStok(parseInt(safetyStok));

    // ambil target bulan yang diinputkan
    const targetBulan = filteredData.findIndex((item) => {
      const tanggalItem = new Date(item.tanggal_penjualan);
      const tanggalForm = new Date(dataForm.bulan);

      return (
        tanggalItem.getFullYear() === tanggalForm.getFullYear() &&
        tanggalItem.getMonth() === tanggalForm.getMonth()
      );
    });

    if (targetBulan >= periode) {
      const windowData = filteredData.slice(targetBulan - periode, targetBulan);

      const totalPenjualan = windowData.reduce(
        (total, item) => total + item.jumlah_terjual,
        0
      );

      const hasilPeramalan = totalPenjualan / periode;

      setHasilPeramalan(parseInt(hasilPeramalan));
    } else console.log("tidak ada data");

    // hitung penentuan pembelian
    const findInput = filteredData.find((item) => {
      return item.tanggal_penjualan === dataForm.bulan;
    });

    setInputProduk(findInput);

    const penentuanPembelian = hasilPeramalan + safetyStok - findInput.stok;

    setStokBarang(findInput.stok);
    setPenentuanPembelian(parseInt(penentuanPembelian));
  };

  const handleReset = () => {
    setShowHasilPeramalan(false);
    setDataForm({
      bulan: "",
      produk: "",
    });
  };

  const months = [
    "Januari",
    "Februari",
    "Maret",
    "April",
    "Mei",
    "Juni",
    "Juli",
    "Agustus",
    "September",
    "Oktober",
    "November",
    "Desember",
  ];

  const years = [
    "2022",
    "2023",
    "2024",
    "2025",
    "2026",
    "2027",
    "2028",
    "2029",
    "2030",
  ];

  const handleSubmit = async () => {
    try {
      const response = await fetch(
        "https://hgbabykidswear.online/api/pengadaan/create",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            jumlah_pembelian: penentuanPembelian,
            safety_stok: safetyStok,
            hasil_peramalan: hasilPeramalan,
            status: "Menunggu Konfirmasi",
            id_penjualan: inputProduk.id_penjualan,
          }),
        }
      );

      if (!response.ok) {
        alert("Gagal menambahkan data penjualan");
        console.log(response);
      } else {
        alert("Penjualan berhasil ditambahkan");
        window.location.reload();
      }
    } catch (err) {
      console.log(err);
    }
  };
  return (
    <DashboardLayout>
      <main className="flex flex-col gap-y-3">
        <article className="flex flex-col gap-y-2 bg-[#BA487F] p-3 rounded-lg text-white">
          <h1 className="text-2xl">
            Peramalan untuk Penentuan Pembelian Produk
          </h1>
          <p>
            Penentuan pembelian produk ini menggunakan metode{" "}
            <i>Single Moving Average</i> (SMA).
          </p>
        </article>

        <section className="flex gap-x-3 self-end">
          <select
            className="border border-gray-300 rounded-lg p-2"
            name="selectProduk"
            onChange={handleChangeSelect}
            value={dataSelected.selectProduk}
          >
            <option value="">Pilih Produk</option>
            {uniqueProducts.map((item) => (
              <option key={item.id_penjualan} value={item.nama_produk}>
                {item.nama_produk}
              </option>
            ))}
          </select>
          <select
            className="border border-gray-300 rounded-lg p-2"
            value={dataSelected.selectBulan}
            onChange={handleChangeSelect}
            name="selectBulan"
          >
            <option value="">Pilih Bulan</option>
            {months.map((month, index) => (
              <option key={index} value={month}>
                {month}
              </option>
            ))}
          </select>
          <select
            className="border border-gray-300 rounded-lg p-2"
            value={dataSelected.selectTahun}
            onChange={handleChangeSelect}
            name="selectTahun"
          >
            <option value="">Pilih Tahun</option>
            {years.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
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
                  Bulan
                </th>
                <th className="px-6 py-3 text-center text-sm font-semibold">
                  Stok
                </th>
                <th className="px-6 py-3 text-center text-sm font-semibold">
                  Jumlah Terjual
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredDataPenjualan.map((item, index) => (
                <tr key={item.id_produk} className="hover:bg-gray-100">
                  <td className="px-6 py-4 text-gray-700 text-center">
                    {index + 1}
                  </td>
                  <td className="px-6 py-4 text-gray-700 text-center">
                    {item.nama_produk}
                  </td>
                  <td className="px-6 py-4 text-gray-700 font-medium text-center">
                    {changeNumberToMonth(item.tanggal_penjualan.slice(5, 7))}
                  </td>
                  <td className="px-6 py-4 text-gray-700 font-medium text-center">
                    {item.stok}
                  </td>
                  <td className="px-6 py-4 text-gray-700 font-medium text-center">
                    {item.jumlah_terjual}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <section className="w-full flex flex-col gap-y-3">
          <h2 className="text-2xl">Form Peramalan Pembelian Produk</h2>
          <form
            className="flex flex-col gap-y-3 w-full border border-gray-300 rounded-md p-3"
            onSubmit={hitungPeramalan}
          >
            <section className="flex gap-x-3 w-full">
              <div className="flex flex-col gap-y-3 w-1/2">
                <label htmlFor="bulan">Bulan:</label>
                <select
                  className="p-3 border border-gray-300 rounded-md"
                  onChange={handleChange}
                  value={dataForm.bulan}
                  name="bulan"
                >
                  <option>Pilih Bulan</option>
                  {uniqueMonths.map((item) => (
                    <option
                      key={item.id_penjualan}
                      value={item.tanggal_penjualan}
                    >
                      {changeNumberToMonth(item.tanggal_penjualan.slice(5, 7))}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex flex-col gap-y-3 w-1/2">
                <label htmlFor="produk">Produk:</label>
                <select
                  className="p-3 border border-gray-300 rounded-md"
                  onChange={handleChange}
                  value={dataForm.produk}
                  name="produk"
                >
                  <option>Pilih Produk</option>
                  {uniqueProducts.map((item) => (
                    <option key={item.id_produk} value={item.nama_produk}>
                      {item.nama_produk}
                    </option>
                  ))}
                </select>
              </div>
            </section>

            <div className="flex gap-x-3 w-full">
              <button
                className="w-1/2 p-3 bg-gray-300 rounded-md"
                onClick={handleReset}
              >
                Reset
              </button>
              <button className="p-3 bg-green-400 text-black rounded-md w-1/2">
                Hitung Peramalan
              </button>
            </div>
          </form>
        </section>

        {showHasilPeramalan && (
          <section className="w-full flex flex-col gap-y-3">
            <h2 className="text-2xl">Hasil Peramalan Pembelian Produk</h2>
            <div className="flex flex-col gap-y-3 border border-gray-300 rounded-md p-3 w-full">
              <p>Safety Stok: {safetyStok}</p>
              <p>Peramalan Stok: {hasilPeramalan}</p>
              <p>Penentuan Pembelian Produk : {penentuanPembelian}</p>
            </div>

            <div className="overflow-x-auto w-full">
              <table className="min-w-full divide-y divide-gray-200 border border-gray-300 rounded-xl">
                <thead className="bg-[#BA487F] text-white">
                  <tr>
                    <th className="px-6 py-3 text-center text-sm font-semibold">
                      Nama Produk
                    </th>
                    <th className="px-6 py-3 text-center text-sm font-semibold">
                      Jumlah yang Harus Dibeli
                    </th>
                    <th className="px-6 py-3 text-center text-sm font-semibold">
                      Stok Tersedia
                    </th>
                    <th className="px-6 py-3 text-center text-sm font-semibold">
                      Hasil Peramalan
                    </th>
                    <th className="px-6 py-3 text-center text-sm font-semibold">
                      Aksi
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  <tr className="hover:bg-gray-100">
                    <td className="px-6 py-4 text-gray-700 text-center">
                      {dataForm.produk}
                    </td>
                    <td className="px-6 py-4 text-gray-700 text-center">
                      {penentuanPembelian}
                    </td>
                    <td className="px-6 py-4 text-gray-700 font-medium text-center">
                      {stokBarang}
                    </td>
                    <td className="px-6 py-4 text-gray-700 font-medium text-center">
                      {hasilPeramalan}
                    </td>
                    <td className="px-6 py-4 text-white font-medium text-center">
                      <button
                        type="submit"
                        onClick={handleSubmit}
                        className="bg-[#BA487F] p-3 rounded-md"
                      >
                        Kirim Peramalan
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
        )}
      </main>
    </DashboardLayout>
  );
};

export default PenentuanPembelianSection;
