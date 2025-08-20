"use client";

import DashboardLayout from "../../../components/Dashboardlayout";
import Link from "next/link";
import { useState, useEffect } from "react";

const UbahDataUser = ({ params }) => {
  const [users, setUsers] = useState({
    username: "",
    password: "",
    role: "",
  });
  const { id } = params;

  // Fungsi untuk mendapatkan data produk
  const fetchData = async () => {
    try {
      const response = await fetch(
        `https://hgbabykidswear.online/api/users/${id}`
      );
      const data = await response.json();

      if (response.ok) {
        setUsers({
          username: data.payload.datas.username || "",
          password: data.payload.datas.password || "",
          role: data.payload.datas.role || "",
        });
      } else {
        console.error("Failed to fetch user:", data.message);
      }
    } catch (error) {
      console.error("Error fetching user:", error);
    }
  };

  // Fungsi untuk menangani perubahan input
  const handleChange = (e) => {
    const { name, value } = e.target;
    setUsers((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  // Fungsi untuk submit data
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(
        `https://hgbabykidswear.online/api/users/edit/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(users),
        }
      );

      const result = await response.json();
      if (response.ok) {
        alert("User updated successfully!");
        // Redirect user to product management page
        window.location.href = "/dashboard/DataMaster/Users";
      } else {
        alert("Failed to update user: " + result.message);
      }
    } catch (error) {
      console.error("Error updating user:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <DashboardLayout>
      <main className="flex flex-col gap-y-5">
        <h1 className="text-2xl font-bold text-[#BA487F]">Edit Pengguna</h1>
        <form className="flex flex-col gap-y-3" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Input Username Product"
            name="username"
            value={users.username}
            onChange={handleChange}
            className="border border-[#BA487F] rounded-lg p-3"
            required
          />
          <input
            type="text"
            placeholder="Input Password"
            name="password"
            value={users.password}
            onChange={handleChange}
            className="border border-[#BA487F] rounded-lg p-3"
            required
          />
          <input
            type="text"
            placeholder="Input Role"
            name="role"
            value={users.role}
            onChange={handleChange}
            className="border border-[#BA487F] rounded-lg p-3"
            required
          />
          <section className="w-full flex gap-x-3">
            <Link
              href="/dashboard/DataMaster/Users"
              className="bg-[#BA487F] p-3 text-white rounded-lg w-1/2 text-center"
            >
              Cancel
            </Link>
            <button
              type="submit"
              className="bg-[#BA487F] p-3 text-white rounded-lg w-1/2"
            >
              Submit
            </button>
          </section>
        </form>
      </main>
    </DashboardLayout>
  );
};

export default UbahDataUser;
