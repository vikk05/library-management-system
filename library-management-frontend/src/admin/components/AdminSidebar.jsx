function AdminSidebar() {

    return (
        <aside className="admin-sidebar">

            <div className="sidebar-logo">
                📚 Library Management
            </div>

            <nav className="sidebar-menu">

                <a href="/admin/dashboard">
                    Dashboard
                </a>

                <a href="/admin/books">
                    Books
                </a>

                <a href="/admin/categories">
                    Categories
                </a>

                <a href="/admin/users">
                    Users
                </a>

                <a href="/admin/borrowings">
                    Borrowings
                </a>

                <a href="/admin/returns">
                    Returns
                </a>

                <a href="/admin/fines">
                    Fines
                </a>

                <a href="/admin/reports">
                    Reports
                </a>

                <a href="/admin/settings">
                    Settings
                </a>

            </nav>

            <button className="logout-button">
                Logout
            </button>

        </aside>
    );
}

export default AdminSidebar;