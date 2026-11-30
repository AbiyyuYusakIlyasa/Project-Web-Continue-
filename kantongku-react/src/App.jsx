import { useEffect, useState } from "react";
import Header from "./components/Header";
import Ringkasan from "./components/Ringkasan";
import FormPengeluaran from "./components/FormPengeluaran";
import FormEditPengeluaran from "./components/FormEditPengeluaran";
import DaftarPengeluaran from "./components/DaftarPengeluaran";
import TipsHemat from "./components/TipsHemat";
import Login from "./pages/auth/login";
import Register from "./pages/auth/register";

const API_URL = "http://localhost:3000";
const PENGELUARAN_URL = `${API_URL}/pengeluaran`;

function App() {
  const [token, setToken] = useState(
    () => localStorage.getItem("accessToken") || "",
  );
  const [halaman, setHalaman] = useState("login");
  const [pengeluaran, setPengeluaran] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [dataEdit, setDataEdit] = useState(null);

  function headerToken(json = false) {
    return {
      ...(json ? { "Content-Type": "application/json" } : {}),
      Authorization: `Bearer ${token}`,
    };
  }

  async function login(email, password) {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const hasil = await response.json();

    if (!response.ok) {
      throw new Error(hasil.message || "Login gagal.");
    }

    localStorage.setItem("accessToken", hasil.accessToken);
    setToken(hasil.accessToken);
    setError("");
  }

  async function register(nama, email, password) {
    const response = await fetch(`${API_URL}/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nama, email, password }),
    });

    const hasil = await response.json();

    if (!response.ok) {
      throw new Error(hasil.message || "Registrasi gagal.");
    }
  }

  function logout() {
    localStorage.removeItem("accessToken");
    setToken("");
    setPengeluaran([]);
    setDataEdit(null);
    setError("");
    setHalaman("login");
  }

  async function muatData() {
    if (!token) return;

    try {
      setError("");
      setLoading(true);

      const response = await fetch(PENGELUARAN_URL, {
        headers: headerToken(),
      });

      if (!response.ok) {
        if (response.status === 401) {
          logout();
          throw new Error("Sesi berakhir. Silakan login kembali.");
        }
        throw new Error("Gagal mengambil data pengeluaran.");
      }

      const data = await response.json();
      setPengeluaran(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (token) {
      muatData();
    } else {
      setPengeluaran([]);
      setLoading(false);
    }
  }, [token]);

  async function tambahData(dataBaru) {
    const response = await fetch(PENGELUARAN_URL, {
      method: "POST",
      headers: headerToken(true),
      body: JSON.stringify(dataBaru),
    });

    if (!response.ok) {
      throw new Error("Gagal menambahkan pengeluaran.");
    }

    const hasil = await response.json();
    setPengeluaran((sebelumnya) => [...sebelumnya, hasil]);
  }

  async function hapusData(id) {
    try {
      const response = await fetch(`${PENGELUARAN_URL}/${id}`, {
        method: "DELETE",
        headers: headerToken(),
      });

      if (!response.ok) {
        throw new Error("Gagal menghapus pengeluaran.");
      }

      setPengeluaran((sebelumnya) =>
        sebelumnya.filter((item) => item.id !== id),
      );
    } catch (err) {
      alert(err.message);
    }
  }

  function editData(item) {
    setDataEdit(item);
  }

  async function ubahData(id, dataBaru) {
    const response = await fetch(`${PENGELUARAN_URL}/${id}`, {
      method: "PATCH",
      headers: headerToken(true),
      body: JSON.stringify(dataBaru),
    });

    if (!response.ok) {
      throw new Error("Gagal mengubah pengeluaran.");
    }

    const hasil = await response.json();

    setPengeluaran((sebelumnya) =>
      sebelumnya.map((item) => (item.id === id ? hasil : item)),
    );

    setDataEdit(null);
  }

  if (!token) {
    return (
      <>
        <Header />
        {halaman === "login" ? (
          <Login onLogin={login} keRegister={() => setHalaman("register")} />
        ) : (
          <Register onRegister={register} keLogin={() => setHalaman("login")} />
        )}
      </>
    );
  }

  return (
    <>
      <Header onLogout={logout} />

      <main className="container py-4">
        <h3>Dashboard Pengeluaran</h3>
        <p>Catat dan pantau pengeluaran harian mahasiswa.</p>

        {loading && <p>Memuat data pengeluaran...</p>}

        {error && (
          <div className="alert alert-danger">
            {error}
            <button
              className="btn btn-sm btn-outline-danger ms-2"
              onClick={muatData}
            >
              Coba lagi
            </button>
          </div>
        )}

        {!loading && !error && (
          <>
            <Ringkasan data={pengeluaran} />
            <TipsHemat />

            <FormPengeluaran tambahData={tambahData} />

            {dataEdit && (
              <FormEditPengeluaran
                item={dataEdit}
                ubahData={ubahData}
                batalEdit={() => setDataEdit(null)}
              />
            )}

            <DaftarPengeluaran
              data={pengeluaran}
              hapusData={hapusData}
              editData={editData}
            />
          </>
        )}
      </main>
    </>
  );
}

export default App;
