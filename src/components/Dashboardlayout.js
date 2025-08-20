"use client";
import { useEffect, useState } from "react";
import Alert from "./alert";
import Link from "next/link";

const navItems = [
  { href: "/dashboard", icon: "fa-gauge", label: "Dashboard" },
  {
    href: "#",
    icon: "fa-database",
    icon2: "fa-chevron-down",
    label: "Data Master",
    hasDropdown: true,
  },
  {
    href: "/dashboard/PengadaanBarang",
    icon: "fa-filter",
    label: "Pembelian",
    role: "Owner",
  },
  {
    href: "/dashboard/PengadaanBarang",
    icon: "fa-filter",
    label: "Pembelian",
    role: "Staff",
  },
  {
    href: "/dashboard/Penjualan",
    icon: "fa-chart-line",
    label: "Penjualan",
    role: "Kasir",
  },
  {
    href: "/dashboard",
    icon: "fa-chart-line",
    label: "Peramalan",
    role: "Owner",
  },
  {
    href: "/dashboard/Peramalan/PenentuanPembelian",
    icon: "fa-chart-line",
    label: "Peramalan",
    role: "Staff",
  },
  {
    href: "/dashboard",
    icon: "fa-chart-line",
    label: "Pembelian",
    role: "Owner",
  },
  {
    href: "/dashboard",
    icon: "fa-chart-line",
    label: "Riwayat Pelaporan",
    role: "Direktur",
  },
  {
    href: "/dashboard",
    icon: "fa-chart-line",
    label: "Penugasan Tim",
    role: "Direktur",
  },
];

const subNavItems = [
  { href: "/dashboard/DataMaster/Users", label: "Pengguna", role: "Owner" },
  { href: "/dashboard/DataMaster/Produk", label: "Produk", role: "Owner" },
  { href: "/dashboard/DataMaster/Produk", label: "Produk", role: "Staff" },
  { href: "/dashboard/DataMaster/Produk", label: "Produk", role: "Kasir" },
  { href: "/dashboard/DataMaster/Kategori", label: "Kategori", role: "Owner" },
  { href: "/dashboard/DataMaster/Kategori", label: "Kategori", role: "Staff" },
];

const DashboardLayout = ({ title, children }) => {
  const [alertShow, setAlertShow] = useState(false);
  const [alertMessage, setAlertMessage] = useState("");
  const [userRole, setUserRole] = useState("");
  const [activeMenu, setActiveMenu] = useState(null);

  useEffect(() => {
    const userData = localStorage.getItem("users");
    if (userData) {
      try {
        const parsedUser = userData.replace(/"/g, "");
        setUserRole(parsedUser || "");
      } catch (error) {
        console.error("Invalid user data in localStorage");
      }
    }
  }, []);

  const toggleDropdown = (label) => {
    setActiveMenu(activeMenu === label ? null : label);
  };

  const handleLogout = () => {
    setAlertMessage("Logout Berhasil");
    setAlertShow(true);
    localStorage.removeItem("users");

    setTimeout(() => {
      setAlertShow(false);
      window.location.href = "/";
    }, 2000);
  };

  return (
    <main className="bg-white flex w-full h-screen justify-between">
      {/* Sidebar */}
      <aside className="text-white bg-gradient-to-b from-[#FF9587] to-[#BA487F] flex flex-col w-1/6">
        <section className="flex flex-col gap-y-10">
          {/* Logo */}
          <div className="flex flex-col items-center mt-10">
            <div className="bg-[#FFECCC] rounded-full flex justify-center items-center w-32 h-32">
              <img
                src="/images/logo.png"
                alt="logo"
                className="rounded-full w-20 h-20"
              />
            </div>
            <h1 className="text-2xl font-bold mt-3">HG Baby & Kids Wear</h1>
            <hr className="bg-white w-72 h-1 rounded-full mt-10" />
          </div>

          {/* Navigation */}
          <nav>
            <ul className="flex flex-col gap-y-4">
              {navItems
                .filter((item) => !item.role || item.role === userRole)
                .map(({ href, icon, icon2, label, hasDropdown }) => (
                  <li key={label}>
                    <div
                      onClick={() =>
                        hasDropdown ? toggleDropdown(label) : null
                      }
                      className="flex items-center gap-x-4 px-6 text-white cursor-pointer"
                    >
                      <Link
                        href={href}
                        className="flex justify-between items-center w-full"
                      >
                        <section className="flex gap-x-3">
                          <i className={`fa-solid ${icon} text-2xl`}></i>
                          <span>{label}</span>
                        </section>
                        {hasDropdown && (
                          <i
                            className={`fa-solid ${
                              activeMenu === label
                                ? "fa-chevron-up"
                                : "fa-chevron-down"
                            } text-xs`}
                          ></i>
                        )}
                      </Link>
                    </div>

                    {hasDropdown && activeMenu === label && (
                      <ul className="pl-12 mt-2 flex flex-col gap-y-3 bg-[#722323] p-3">
                        {subNavItems
                          .filter((sub) => !sub.role || sub.role === userRole)
                          .map((sub) => (
                            <li key={sub.href}>
                              <Link
                                href={sub.href}
                                className="flex items-center gap-x-2 text-white"
                              >
                                <span>{sub.label}</span>
                              </Link>
                            </li>
                          ))}
                      </ul>
                    )}
                  </li>
                ))}
            </ul>
          </nav>
        </section>

        {/* User & Logout */}
      </aside>

      {/* Main Content */}
      <div className="w-5/6 h-full flex flex-col p-3 gap-y-5">
        <header className="flex justify-between items-center shadow p-4 bg-gradient-to-b from-[#FF9587] to-[#BA487F] rounded-lg">
          <h1 className="text-xl md:text-2xl text-white font-bold">
            Dashboard Penentuan Pembelian Produk
          </h1>

          <div className="flex gap-x-6">
            <div className="flex items-center gap-x-3 cursor-pointer">
              <div className="border-2 border-white rounded-full w-12 h-12 flex justify-center items-center">
                <i className="fas fa-user text-white text-2xl"></i>
              </div>
              <h1 className="text-xl font-bold text-white capitalize">
                {userRole}
              </h1>
            </div>

            <div
              onClick={handleLogout}
              className="flex items-center gap-x-3 cursor-pointer"
            >
              <i className="fa-solid fa-right-from-bracket text-white text-2xl"></i>
              <h1 className="text-xl font-bold text-white">Logout</h1>
            </div>
          </div>
        </header>

        <section className=" bg-white w-full overflow-y-auto flex-1">
          {children}
        </section>
      </div>

      {/* Alert */}
      {alertShow && (
        <div className="absolute inset-0 z-30 flex items-center justify-center bg-black/30">
          <Alert message={alertMessage} />
        </div>
      )}
    </main>
  );
};

export default DashboardLayout;
