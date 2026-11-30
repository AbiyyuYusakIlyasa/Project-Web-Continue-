import { useState } from "react";

function Login({ onLogin, keRegister }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await onLogin(email, password);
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
          <h3 className="text-center mb-2">Login KantongKu</h3>
          <p className="text-center text-muted">
            Masuk untuk mengelola pengeluaranmu.
          </p>

          {error && <div className="alert alert-danger">{error}</div>}

          <form onSubmit={handleSubmit}>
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
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary w-100"
              disabled={loading}
            >
              {loading ? "Memproses..." : "Login"}
            </button>
          </form>

          <p className="text-center mt-3 mb-0">
            Belum punya akun?{" "}
            <button className="btn btn-link p-0" onClick={keRegister}>
              Register
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
