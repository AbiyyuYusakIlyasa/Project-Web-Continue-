import { useState } from "react";

function Register({ onRegister, keLogin }) {
  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [pesan, setPesan] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setPesan("");
    setLoading(true);

    try {
      await onRegister(nama, email, password);
      setPesan("Registrasi berhasil. Silakan login.");
      setNama("");
      setEmail("");
      setPassword("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container py-5" style={{ maxWidth: "450px" }}>
      <div className="card shadow-sm">
        <div className="card-body p-4">
          <h3 className="text-center mb-3">Register KantongKu</h3>

          {error && <div className="alert alert-danger">{error}</div>}
          {pesan && <div className="alert alert-success">{pesan}</div>}

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Nama</label>
              <input
                className="form-control"
                value={nama}
                onChange={(e) => setNama(e.target.value)}
                required
                minLength={2}
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Email</label>
              <input
                type="email"
                className="form-control"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Password</label>
              <input
                type="password"
                className="form-control"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={8}
              />
              <small className="text-muted">Minimal 8 karakter.</small>
            </div>

            <button className="btn btn-primary w-100" disabled={loading}>
              {loading ? "Memproses..." : "Register"}
            </button>
          </form>

          <p className="text-center mt-3 mb-0">
            Sudah punya akun?{" "}
            <button className="btn btn-link p-0" onClick={keLogin}>
              Login
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Register;
