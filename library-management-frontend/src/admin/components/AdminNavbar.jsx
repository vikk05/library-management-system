function AdminNavbar() {

    return (
        <header className="admin-navbar">

            <div>
                <h1>Dashboard</h1>
                <p>Welcome back, Admin</p>
            </div>

            <div className="admin-profile">

                <span>🔔</span>

                <div>
                    <strong>Admin</strong>
                    <small>Administrator</small>
                </div>

            </div>

        </header>
    );
}

export default AdminNavbar;