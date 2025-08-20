"use client";
import { useState, useEffect } from "react";
import Alert from "./alert";

const FormLogin = () => {
  const [dataForm, setDataForm] = useState({
    username: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [alertMessage, setAlertMessage] = useState("");
  const [showAlert, setShowAlert] = useState(false);

  const handleChange = (e) => {
    setDataForm({
      ...dataForm,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch("/api/users/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(dataForm),
      });

      const data = await response.json();

      console.log(data.payload?.datas.user);

      if (data.payload?.datas) {
        localStorage.setItem("users", data.payload.datas.user.role);
        setAlertMessage("Login Berhasil");
        setShowAlert(true);
        setTimeout(() => {
          window.location.href = "/dashboard";
        }, 2000);
      } else {
        setAlertMessage("Login Gagal: " + result.message);
        setShowAlert(true);

        setTimeout(() => {
          setShowAlert(false);
        }, 2000);
      }
    } catch (error) {
      console.error("Error:", error);
      setAlertMessage("Harap isi inputan terlebih dahulu!");
      setShowAlert(true);

      setTimeout(() => {
        setShowAlert(false);
      }, 2000);
    } finally {
      setLoading(false);
      setDataForm({
        username: "",
        password: "",
      });
    }
  };

  const handleShowPassword = () => {
    const passwordInput = document.getElementById("password");
    passwordInput.type =
      passwordInput.type === "password" ? "text" : "password";
  };

  return (
    <main className="relative w-full h-screen flex items-center justify-center bg-gradient-to-r from-[#FF9587] to-[#BA487F]">
      {showAlert && (
        <div className="absolute inset-0 z-30 flex items-center justify-center bg-black/30">
          <Alert message={alertMessage} />
        </div>
      )}

      <section
        className={`flex items-center w-full transition-all duration-300 p-3 ${
          showAlert ? "blur-sm pointer-events-none" : ""
        }`}
      >
        <article className="flex flex-col gap-y-3 justify-center items-center w-full">
          <img
            src="/images/logo.png"
            alt="HG Baby & Kids Wear"
            className="w-96 self-center"
          />
          <h1 className="text-center text-2xl">
            Selamat datang di sistem HG Baby & Kids Wear
          </h1>
        </article>

        <section className="flex flex-col gap-y-3 w-full">
          <form
            className="flex flex-col gap-y-3 border border-gray-400 p-3 rounded-xl w-3/5 self-center bg-white shadow-lg"
            onSubmit={handleLogin}
          >
            <section className="flex flex-col gap-y-3">
              <label>Username</label>
              <input
                type="text"
                placeholder="Input Username"
                id="username"
                name="username"
                value={dataForm.username}
                onChange={handleChange}
                className="p-3 rounded-xl border border-gray-400"
              />
            </section>

            <section className="flex flex-col gap-y-3">
              <label>Password</label>
              <div className="w-full relative">
                <input
                  type="password"
                  placeholder="*****"
                  id="password"
                  name="password"
                  value={dataForm.password}
                  onChange={handleChange}
                  className="p-3 rounded-xl border border-gray-400 w-full"
                />
                <i
                  className="fa-solid fa-eye absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer"
                  onClick={handleShowPassword}
                ></i>
              </div>
            </section>

            <button
              type="submit"
              className="p-3 bg-[#BA487F] text-white rounded-xl cursor-pointer"
              disabled={loading}
            >
              {loading ? "Loading..." : "Submit"}
            </button>
          </form>
        </section>
      </section>
    </main>
  );
};

export default FormLogin;
