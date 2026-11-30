function Header({ onLogout }) {
  return (
    <nav className="navbar navbar-dark" style={{ backgroundColor: "#28527a" }}>
      <div className="container">
        <span className="navbar-brand">KantongKu</span>

        <div className="d-flex align-items-center gap-3">
          <span className="text-white">Manajemen Pengeluaran Mahasiswa</span>

          {onLogout && (
            <button className="btn btn-outline-light btn-sm" onClick={onLogout}>
              Logout
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Header;
