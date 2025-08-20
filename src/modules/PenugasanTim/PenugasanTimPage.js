"use client";
import DashboardLayout from "../../components/Dashboardlayout";
import { useState, useEffect } from "react";

const PenugasanTimPage = () => {
  const [dataKerusakan, setDataKerusakan] = useState([]);
  const [dataTim, setDataTim] = useState([]);
  const [penugasan, setPenugasan] = useState(null);
  const [listKeahlian, setListKeahlian] = useState([]);
  const [form, setForm] = useState({
    kerusakan1: "",
    kerusakan2: "",
    tim1: "",
    tim2: "",
    titik1: "",
    titik2: "",
  });

  // Fungsi untuk mendapatkan tanggal hari ini dalam format yang konsisten
  const getTodayDate = () => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  // Fungsi untuk memformat tanggal dari database ke format yang sama
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  const fetchDataKerusakan = async () => {
    try {
      const response = await fetch(
        "https://hgbabykidswear.online/api/kerusakan"
      );
      const data = await response.json();

      console.log("Raw kerusakan data:", data);
      console.log("Kerusakan payload:", data.payload?.datas);

      // Filter data kerusakan untuk hari ini saja
      const todayDate = getTodayDate();
      const filteredData = data.payload.datas.filter((item) => {
        const itemDate = formatDate(item.tanggal_kerusakan);
        console.log("Comparing dates:", itemDate, "vs", todayDate);
        return itemDate === todayDate;
      });

      console.log("Filtered kerusakan data:", filteredData);
      setDataKerusakan(filteredData);
    } catch (error) {
      console.error("Error fetching kerusakan data:", error);
      setDataKerusakan([]);
    }
  };

  const fetchDataTim = async () => {
    try {
      const response = await fetch("https://hgbabykidswear.online/api/tim");
      const data = await response.json();

      console.log("Raw tim data:", data);
      console.log("Tim payload:", data.payload?.datas);

      setDataTim(data.payload.datas);
    } catch (error) {
      console.error("Error fetching tim data:", error);
      setDataTim([]);
    }
  };

  const fetchListKeahlian = async () => {
    try {
      const response = await fetch(
        "https://hgbabykidswear.online/api/list_keahlian/allData"
      );
      const data = await response.json();

      console.log("Raw keahlian data:", data);
      console.log("Keahlian payload:", data.payload?.datas);

      if (response.ok) {
        setListKeahlian(data.payload.datas);
      } else {
        console.error("Failed to fetch keahlian:", data.message);
      }
    } catch (error) {
      console.error("Error fetching keahlian:", error);
    }
  };

  useEffect(() => {
    fetchDataKerusakan();
    fetchDataTim();
    fetchListKeahlian();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const hitungWaktu = (posTim, posKerusakan, kecepatan = 60) => {
    const jarak = Math.abs(Number(posKerusakan) - Number(posTim));
    return (jarak / kecepatan) * 60;
  };

  // Fungsi untuk mendapatkan keahlian tim berdasarkan jenis kerusakan
  const getKeahlianTim = (roleNama, jenisKerusakan) => {
    console.log("Getting keahlian for:", roleNama, "vs", jenisKerusakan);
    console.log("Available keahlian data:", listKeahlian);

    // Cari kecocokan berdasarkan jenis kerusakan
    const keahlianItem = listKeahlian.find(
      (item) =>
        item.jenis_kerusakan.toLowerCase() === jenisKerusakan.toLowerCase() ||
        jenisKerusakan
          .toLowerCase()
          .includes(item.jenis_kerusakan.toLowerCase()) ||
        item.jenis_kerusakan
          .toLowerCase()
          .includes(jenisKerusakan.toLowerCase())
    );

    if (!keahlianItem) {
      console.log("Keahlian item not found for:", jenisKerusakan);
      return 3; // Default value
    }

    console.log("Found keahlian item:", keahlianItem);

    // Mapping nama tim ke field yang sesuai di database
    const timMapping = {
      "Tim A Padaleunyi": "tim_a_padeleunyi",
      "Tim B Padaleunyi": "tim_b_padaleunyi",
      "Tim A Cipularang": "tim_a_cipularang",
      "Tim B Cipularang": "tim_b_cipularang",
      "Tim Siaga": "tim_siaga",
    };

    // Cari field yang sesuai berdasarkan nama tim
    let fieldName = null;
    for (const [key, field] of Object.entries(timMapping)) {
      if (
        roleNama.toLowerCase().includes(key.toLowerCase()) ||
        key.toLowerCase().includes(roleNama.toLowerCase())
      ) {
        fieldName = field;
        break;
      }
    }

    // Jika tidak ada mapping yang cocok, coba mapping alternatif berdasarkan kata kunci
    if (!fieldName) {
      const lowerRoleNama = roleNama.toLowerCase();
      if (
        lowerRoleNama.includes("tim a") &&
        lowerRoleNama.includes("padaleunyi")
      ) {
        fieldName = "tim_a_padeleunyi";
      } else if (
        lowerRoleNama.includes("tim b") &&
        lowerRoleNama.includes("padaleunyi")
      ) {
        fieldName = "tim_b_padaleunyi";
      } else if (
        lowerRoleNama.includes("tim a") &&
        lowerRoleNama.includes("cipularang")
      ) {
        fieldName = "tim_a_cipularang";
      } else if (
        lowerRoleNama.includes("tim b") &&
        lowerRoleNama.includes("cipularang")
      ) {
        fieldName = "tim_b_cipularang";
      } else if (lowerRoleNama.includes("siaga")) {
        fieldName = "tim_siaga";
      }
    }

    console.log("Field name mapping:", fieldName);

    if (fieldName && keahlianItem[fieldName] !== undefined) {
      console.log("Returning keahlian value:", keahlianItem[fieldName]);
      return keahlianItem[fieldName];
    }

    console.log("Using default keahlian value: 3");
    return "Tidak ada keahlian yang sesuai"; // Default keahlian jika tidak ditemukan
  };

  const hitungPenugasan = () => {
    // Konversi form values ke tipe yang sesuai untuk perbandingan
    const kerusakan1Id = form.kerusakan1;
    const kerusakan2Id = form.kerusakan2;
    const tim1Id = form.tim1;
    const tim2Id = form.tim2;

    const k1 = dataKerusakan.find((k) => k.kerusakan_id == kerusakan1Id);
    const k2 = dataKerusakan.find((k) => k.kerusakan_id == kerusakan2Id);
    const tim1 = dataTim.find((t) => t.tim_id == tim1Id);
    const tim2 = dataTim.find((t) => t.tim_id == tim2Id);

    if (!k1 || !k2 || !tim1 || !tim2) {
      alert("Pastikan semua field telah dipilih dengan benar!");
      return;
    }

    console.log("Selected kerusakan 1:", k1);
    console.log("Selected kerusakan 2:", k2);
    console.log("Selected tim 1:", tim1);
    console.log("Selected tim 2:", tim2);

    // Parameter sesuai dokumen MILP
    const w_r = 0.4; // Bobot waktu tanggap
    const w_s = 0.4; // Bobot keahlian
    const w_u = 0.2; // Bobot urgensi
    const s_max = 5; // Skala maksimum keahlian (1-5)

    // Data kerusakan
    const a1 = Number(k1.tingkat_kerusakan); // Tingkat urgensi kerusakan 1
    const a2 = Number(k2.tingkat_kerusakan); // Tingkat urgensi kerusakan 2

    // Hitung waktu tempuh (r_i,j) berdasarkan rumus: |lokasi_kerusakan - lokasi_tim| / kecepatan * 60
    const r_tim1_k1 = hitungWaktu(k1.titik_lokasi, form.titik1); // Tim1 ke Kerusakan1
    const r_tim1_k2 = hitungWaktu(k2.titik_lokasi, form.titik1); // Tim1 ke Kerusakan2
    const r_tim2_k1 = hitungWaktu(k1.titik_lokasi, form.titik2); // Tim2 ke Kerusakan1
    const r_tim2_k2 = hitungWaktu(k2.titik_lokasi, form.titik2); // Tim2 ke Kerusakan2

    // Keahlian tim (s_i,j) - Ambil dari database berdasarkan jenis kerusakan
    const s_tim1_k1 = getKeahlianTim(tim1.role, k1.permasalahan); // Tim1 untuk Kerusakan1
    const s_tim1_k2 = getKeahlianTim(tim1.role, k2.permasalahan); // Tim1 untuk Kerusakan2
    const s_tim2_k1 = getKeahlianTim(tim2.role, k1.permasalahan); // Tim2 untuk Kerusakan1
    const s_tim2_k2 = getKeahlianTim(tim2.role, k2.permasalahan); // Tim2 untuk Kerusakan2

    console.log("kerusakan1:", k1.permasalahan);
    console.log("kerusakan2:", k2.permasalahan);

    console.log("Keahlian Tim1 untuk Kerusakan1:", s_tim1_k1);
    console.log("Keahlian Tim1 untuk Kerusakan2:", s_tim1_k2);
    console.log("Keahlian Tim2 untuk Kerusakan1:", s_tim2_k1);
    console.log("Keahlian Tim2 untuk Kerusakan2:", s_tim2_k2);

    // Hitung nilai fungsi tujuan Z untuk setiap kemungkinan penugasan
    // Rumus: Z = w_r × r_(i,j) + w_s × (s_max - s_(i,j)) - w_u × a_j

    // Z untuk Tim1 → Kerusakan1
    const Z_tim1_k1 = w_r * r_tim1_k1 + w_s * (s_max - s_tim1_k1) - w_u * a1;

    // Z untuk Tim1 → Kerusakan2
    const Z_tim1_k2 = w_r * r_tim1_k2 + w_s * (s_max - s_tim1_k2) - w_u * a2;

    // Z untuk Tim2 → Kerusakan1
    const Z_tim2_k1 = w_r * r_tim2_k1 + w_s * (s_max - s_tim2_k1) - w_u * a1;

    // Z untuk Tim2 → Kerusakan2
    const Z_tim2_k2 = w_r * r_tim2_k2 + w_s * (s_max - s_tim2_k2) - w_u * a2;

    // Buat semua kemungkinan solusi (sesuai dengan Tabel 3.5 dalam dokumen)
    const solusi = [
      {
        nama: "Solusi 1",
        penugasan: `${tim1.role} → ${k1.no_LHLKLP}, ${tim2.role} → ${k2.no_LHLKLP}`,
        total_z: Z_tim1_k1 + Z_tim2_k2,
        detail: `Z(${tim1.role},K1) + Z(${tim2.role},K2) = ${Z_tim1_k1.toFixed(
          2
        )} + ${Z_tim2_k2.toFixed(2)}`,
        valid: true,
      },
      {
        nama: "Solusi 2",
        penugasan: `${tim1.role} → ${k2.no_LHLKLP}, ${tim2.role} → ${k1.no_LHLKLP}`,
        total_z: Z_tim1_k2 + Z_tim2_k1,
        detail: `Z(${tim1.role},K2) + Z(${tim2.role},K1) = ${Z_tim1_k2.toFixed(
          2
        )} + ${Z_tim2_k1.toFixed(2)}`,
        valid: true,
      },
    ];

    const tim_1 = tim1.role;
    const tim_2 = tim2.role;

    // Cari solusi optimal (nilai Z terkecil)
    const solusiOptimal = solusi.reduce((min, current) =>
      current.valid && current.total_z < min.total_z ? current : min
    );

    setPenugasan({
      kerusakan1: k1.no_LHLKLP,
      kerusakan2: k2.no_LHLKLP,
      tim1: tim_1,
      tim2: tim_2,
      titik1: tim_1,
      titik2: tim_2,
      rekomendasi: solusiOptimal.penugasan,
      nilai: solusiOptimal.total_z.toFixed(2),
      detail: solusiOptimal.detail,
      semua_solusi: solusi,
      metodologi: {
        bobot: { w_r, w_s, w_u },
        waktu_tempuh: { r_tim1_k1, r_tim1_k2, r_tim2_k1, r_tim2_k2 },
        keahlian: { s_tim1_k1, s_tim1_k2, s_tim2_k1, s_tim2_k2 },
        urgensi: { a1, a2 },
      },
    });
  };

  const handleReset = () => {
    setForm({
      kerusakan1: "",
      kerusakan2: "",
      tim1: "",
      tim2: "",
      titik1: "",
      titik2: "",
    });
    setPenugasan(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    hitungPenugasan();
  };

  return (
    <DashboardLayout>
      <main className="flex flex-col gap-y-5 w-full">
        {/* Tabel Kerusakan dan Tim */}
        <section className="flex justify-between gap-x-3 w-full">
          <div className="w-full">
            <h1 className="text-xl font-bold mb-2">List Kerusakan Hari Ini</h1>
            {dataKerusakan.length > 0 ? (
              <div className="overflow-x-auto w-full">
                <table className="min-w-full divide-y divide-gray-200 border border-gray-300 rounded-xl">
                  <thead className="bg-[#211C84] text-white">
                    <tr>
                      <th className="px-6 py-3 text-center text-sm font-semibold">
                        No
                      </th>
                      <th className="px-6 py-3 text-center text-sm font-semibold">
                        No. LH/LK/LP
                      </th>
                      <th className="px-6 py-3 text-center text-sm font-semibold">
                        Tingkat Kerusakan
                      </th>
                      <th className="px-6 py-3 text-center text-sm font-semibold">
                        Titik Lokasi
                      </th>
                      <th className="px-6 py-3 text-center text-sm font-semibold">
                        Permasalahan
                      </th>
                      <th className="px-6 py-3 text-center text-sm font-semibold">
                        Jalur Tol (Ruas Tol)
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {dataKerusakan.map((item, index) => (
                      <tr key={item.kerusakan_id || item.user_id}>
                        <td className="px-6 py-4 text-gray-700 text-center">
                          {index + 1}
                        </td>
                        <td className="px-6 py-4 text-gray-700 text-center">
                          {item.no_LHLKLP}
                        </td>
                        <td className="px-6 py-4 text-gray-700 text-center">
                          {item.tingkat_kerusakan}
                        </td>
                        <td className="px-6 py-4 text-gray-700 text-center">
                          KM{item.titik_lokasi}
                        </td>
                        <td className="px-6 py-4 text-gray-700 text-center">
                          {item.permasalahan}
                        </td>
                        <td className="px-6 py-4 text-gray-700 text-center">
                          {item.nama_tol} ({item.ruas_tol})
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="border border-black rounded-xl h-full flex justify-center items-center p-8">
                <p className="text-center text-gray-600">
                  Tidak ada kerusakan pada hari ini ({getTodayDate()})
                </p>
              </div>
            )}
          </div>
          <div className="w-1/2">
            <h1 className="text-xl font-bold mb-2">Data Tim</h1>
            <div className="overflow-x-auto w-full">
              <table className="min-w-full divide-y divide-gray-200 border border-gray-300 rounded-xl">
                <thead className="bg-[#211C84] text-white">
                  <tr>
                    <th className="px-6 py-3 text-center text-sm font-semibold">
                      No
                    </th>
                    <th className="px-6 py-3 text-center text-sm font-semibold">
                      Nama Tim
                    </th>
                    <th className="px-6 py-3 text-center text-sm font-semibold">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {dataTim.map((item, index) => (
                    <tr key={item.tim_id}>
                      <td className="px-6 py-4 text-gray-700 text-center">
                        {index + 1}
                      </td>
                      <td className="px-6 py-4 text-gray-700 text-center">
                        {item.role}
                      </td>
                      <td className="px-6 py-4 text-gray-700 font-medium text-center">
                        {item.status}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Debug Info - Hapus setelah debugging selesai */}
        <section className="mt-4 p-4 bg-gray-100 rounded">
          <h3 className="font-bold">Debug Info:</h3>
          <div className="grid grid-cols-3 gap-4 mt-2">
            <div>
              <h4 className="font-semibold">
                Data Kerusakan ({dataKerusakan.length} items):
              </h4>
              <pre className="text-xs bg-white p-2 rounded max-h-32 overflow-y-auto">
                {JSON.stringify(
                  dataKerusakan.map((k) => ({
                    id: k.kerusakan_id,
                    no: k.no_LHLKLP,
                    titik: k.titik_lokasi,
                    permasalahan: k.permasalahan,
                  })),
                  null,
                  2
                )}
              </pre>
            </div>
            <div>
              <h4 className="font-semibold">
                Data Tim ({dataTim.length} items):
              </h4>
              <pre className="text-xs bg-white p-2 rounded max-h-32 overflow-y-auto">
                {JSON.stringify(
                  dataTim.map((t) => ({
                    id: t.tim_id,
                    role: t.role,
                  })),
                  null,
                  2
                )}
              </pre>
            </div>
            <div>
              <h4 className="font-semibold">
                List Keahlian ({listKeahlian.length} items):
              </h4>
              <pre className="text-xs bg-white p-2 rounded max-h-32 overflow-y-auto">
                {JSON.stringify(
                  listKeahlian.map((k) => ({
                    id: k.keahlian_id,
                    jenis: k.jenis_kerusakan,
                    tim_a_pad: k.tim_a_padeleunyi,
                    tim_b_pad: k.tim_b_padaleunyi,
                    tim_a_cip: k.tim_a_cipularang,
                    tim_b_cip: k.tim_b_cipularang,
                    tim_siaga: k.tim_siaga,
                  })),
                  null,
                  2
                )}
              </pre>
            </div>
          </div>
          <div className="mt-2">
            <h4 className="font-semibold">Form Values:</h4>
            <pre className="text-xs bg-white p-2 rounded">
              {JSON.stringify(form, null, 2)}
            </pre>
          </div>
        </section>

        {/* Form Penugasan */}
        <section className="mt-8 space-y-4">
          <h2 className="text-xl font-bold">Form Perhitungan Penugasan Tim</h2>
          <form
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
            onSubmit={handleSubmit}
          >
            <select
              name="kerusakan1"
              onChange={handleChange}
              value={form.kerusakan1}
              className="p-3 border rounded"
            >
              <option value="">Pilih Kerusakan 1</option>
              {dataKerusakan.map((item) => (
                <option key={item.kerusakan_id} value={item.kerusakan_id}>
                  {item.no_LHLKLP} - {item.permasalahan}
                </option>
              ))}
            </select>
            <select
              name="kerusakan2"
              onChange={handleChange}
              value={form.kerusakan2}
              className="p-3 border rounded"
            >
              <option value="">Pilih Kerusakan 2</option>
              {dataKerusakan.map((item) => (
                <option key={item.kerusakan_id} value={item.kerusakan_id}>
                  {item.no_LHLKLP} - {item.permasalahan}
                </option>
              ))}
            </select>
            <select
              name="tim1"
              onChange={handleChange}
              value={form.tim1}
              className="p-3 border rounded"
            >
              <option value="">Pilih Tim 1</option>
              {dataTim.map((tim) => (
                <option key={tim.tim_id} value={tim.tim_id}>
                  {tim.role}
                </option>
              ))}
            </select>
            <select
              name="tim2"
              onChange={handleChange}
              value={form.tim2}
              className="p-3 border rounded"
            >
              <option value="">Pilih Tim 2</option>
              {dataTim.map((tim) => (
                <option key={tim.tim_id} value={tim.tim_id}>
                  {tim.role}
                </option>
              ))}
            </select>
            <input
              type="text"
              name="titik1"
              placeholder="Titik Lokasi Tim 1 (KM)"
              onChange={handleChange}
              value={form.titik1}
              className="p-3 border rounded"
            />
            <input
              type="text"
              name="titik2"
              placeholder="Titik Lokasi Tim 2 (KM)"
              onChange={handleChange}
              value={form.titik2}
              className="p-3 border rounded"
            />

            <button
              type="button"
              onClick={handleReset}
              className="bg-red-600 text-white px-6 py-2 rounded-xl hover:bg-red-700"
            >
              Reset
            </button>

            <button
              type="submit"
              className="bg-blue-600 text-white px-6 py-2 rounded-xl hover:bg-blue-700"
            >
              Hitung Rekomendasi Penugasan
            </button>
          </form>

          {penugasan && (
            <div className="mt-4 space-y-4">
              {/* Hasil Rekomendasi */}
              <div className="p-4 border border-gray-400 rounded-xl bg-green-100">
                <h2 className="text-lg font-semibold mb-2">
                  🎯 Rekomendasi Penugasan Optimal:
                </h2>
                <p className="font-medium text-green-800">
                  {penugasan.rekomendasi}
                </p>
                <p className="text-sm text-green-700">
                  Nilai Fungsi Tujuan (Z): {penugasan.nilai}
                </p>
                <p className="text-xs text-green-600 mt-1">
                  {penugasan.detail}
                </p>
              </div>

              {/* Detail Perhitungan MILP */}
              <div className="p-4 border border-blue-300 rounded-xl bg-blue-50 flex flex-col gap-y-2">
                <h3 className="text-md font-semibold mb-3">
                  📊 Detail Perhitungan MILP:
                </h3>

                {/* Notasi */}
                <section className="flex flex-col gap-y-2">
                  <h4 className="font-semibold">Notasi:</h4>

                  <ul className="bg-white p-3 rounded flex flex-col gap-y-2">
                    <li>
                      <i>i</i> = Tim untuk melakukan penugasan tim (A, B, Siaga)
                    </li>
                    <li>
                      <i>j</i> = Kerusakan (1, 2, 3, ..... n)
                    </li>
                    <li>
                      <i>
                        a<sub>j</sub>
                      </i>{" "}
                      = Tingkat urgensi kerusakan ke-j
                    </li>
                    <li>
                      <i>
                        w<sub>r</sub>
                      </i>{" "}
                      = Bobot waktu tanggap
                    </li>
                    <li>
                      <i>
                        w<sub>s</sub>
                      </i>{" "}
                      = Bobot keahlian
                    </li>
                    <li>
                      <i>
                        w<sub>u</sub>
                      </i>{" "}
                      = Bobot urgensi
                    </li>
                    <li>
                      <i>
                        r<sub>i,j</sub>
                      </i>{" "}
                      = Waktu tempuh tim-i ke lokasi kerusakan ke-j
                    </li>
                    <li>
                      <i>
                        s<sub>i,j</sub>
                      </i>{" "}
                      = Keahlian tim-i terhadap kerusakan ke-j
                    </li>
                    <li>
                      <i>
                        s<sub>max</sub>
                      </i>{" "}
                      = Skala maksimum keahlian
                    </li>
                    <li>
                      <i>Z</i> = Fungsi tujuan yang ingin diminimumkan
                    </li>
                    <li>
                      <i>m</i> = Jumlah tim
                    </li>
                    <li>
                      <i>n</i> = Jumlah kerusakan
                    </li>
                  </ul>
                </section>

                {/* Parameter */}
                <section className="flex flex-col gap-y-2">
                  <h4 className="font-semibold">Parameter:</h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                    <div className="bg-white p-3 rounded flex flex-col gap-y-2">
                      <h5 className="font-medium text-blue-800">
                        Bobot (Weight):
                      </h5>
                      <ul className="text-sm text-blue-700 flex flex-col gap-y-2">
                        <li>
                          <i>
                            w<sub>r</sub>
                          </i>{" "}
                          (Waktu): {penugasan.metodologi.bobot.w_r}
                        </li>
                        <li>
                          <i>
                            w<sub>s</sub>
                          </i>{" "}
                          (Keahlian): {penugasan.metodologi.bobot.w_s}
                        </li>
                        <li>
                          <i>
                            w<sub>u</sub>
                          </i>{" "}
                          (Urgensi): {penugasan.metodologi.bobot.w_u}
                        </li>
                      </ul>
                    </div>

                    <div className="bg-white p-3 rounded">
                      <h5 className="font-medium text-blue-800">
                        Waktu Tempuh (Menit):
                      </h5>
                      <ul className="text-sm text-blue-700">
                        <li>
                          {penugasan.tim1} →{" "}
                          <i>
                            X<sub>1</sub>
                          </i>{" "}
                          : {penugasan.metodologi.waktu_tempuh.r_tim1_k1}
                        </li>
                        <li>
                          {penugasan.tim2} →{" "}
                          <i>
                            X<sub>2</sub>
                          </i>{" "}
                          : {penugasan.metodologi.waktu_tempuh.r_tim1_k2}
                        </li>
                        <li>
                          {penugasan.tim1} →{" "}
                          <i>
                            X<sub>1</sub>
                          </i>{" "}
                          : {penugasan.metodologi.waktu_tempuh.r_tim2_k1}
                        </li>
                        <li>
                          {penugasan.tim2} →{" "}
                          <i>
                            X<sub>2</sub>
                          </i>{" "}
                          : {penugasan.metodologi.waktu_tempuh.r_tim2_k2}
                        </li>
                      </ul>
                    </div>

                    <div className="bg-white p-3 rounded">
                      <h5 className="font-medium text-blue-800">
                        Keahlian (1-5):
                      </h5>
                      <ul className="text-sm text-blue-700">
                        <li>
                          {penugasan.tim1} →{" "}
                          <i>
                            X<sub>1</sub>
                          </i>{" "}
                          : {penugasan.metodologi.keahlian.s_tim1_k1}
                        </li>
                        <li>
                          {penugasan.tim1} →{" "}
                          <i>
                            X<sub>2</sub>
                          </i>{" "}
                          : {penugasan.metodologi.keahlian.s_tim1_k2}
                        </li>
                        <li>
                          {penugasan.tim2} →{" "}
                          <i>
                            X<sub>1</sub>
                          </i>{" "}
                          : {penugasan.metodologi.keahlian.s_tim2_k1}
                        </li>
                        <li>
                          {penugasan.tim2} →{" "}
                          <i>
                            X<sub>2</sub>
                          </i>{" "}
                          : {penugasan.metodologi.keahlian.s_tim2_k2}
                        </li>
                      </ul>
                    </div>
                  </div>
                </section>

                {/* Rumus */}
                <div className="bg-white p-3 rounded mb-4">
                  <h4 className="font-medium text-blue-800">
                    Rumus Fungsi Tujuan:
                  </h4>
                  <p className="text-sm text-blue-700 font-mono">
                    Z = w_r × r_(i,j) + w_s × (s_max - s_(i,j)) - w_u × a_j
                  </p>
                </div>

                {/* Semua Solusi */}
                <div className="bg-white p-3 rounded">
                  <h4 className="font-medium text-blue-800 mb-2">
                    Perbandingan Solusi:
                  </h4>
                  <div className="overflow-x-auto">
                    <table className="min-w-full text-sm">
                      <thead className="bg-blue-100">
                        <tr>
                          <th className="px-3 py-2 text-left">Solusi</th>
                          <th className="px-3 py-2 text-left">Penugasan</th>
                          <th className="px-3 py-2 text-center">Nilai Z</th>
                          <th className="px-3 py-2 text-left">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-blue-200">
                        {penugasan.semua_solusi.map((solusi, index) => (
                          <tr
                            key={index}
                            className={
                              solusi.total_z.toFixed(2) === penugasan.nilai
                                ? "bg-green-100"
                                : ""
                            }
                          >
                            <td className="px-3 py-2 font-medium">
                              {solusi.nama}
                            </td>
                            <td className="px-3 py-2 text-xs">
                              {solusi.penugasan}
                            </td>
                            <td className="px-3 py-2 text-center font-mono">
                              {solusi.total_z.toFixed(2)}
                            </td>
                            <td className="px-3 py-2">
                              {solusi.total_z.toFixed(2) === penugasan.nilai ? (
                                <span className="text-green-600 font-medium">
                                  ✓ Optimal
                                </span>
                              ) : (
                                <span className="text-gray-500">-</span>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          )}
        </section>
      </main>
    </DashboardLayout>
  );
};

export default PenugasanTimPage;
