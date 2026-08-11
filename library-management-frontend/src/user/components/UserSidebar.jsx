function UserSidebar() {
    return (
        <aside className="user-sidebar">

            <div className="user-sidebar-logo">
                📚 Library Management System
            </div>

            <nav className="user-sidebar-menu">

                <a href="/user/dashboard">
                    Dashboard
                </a>

                <a href="/user/search">
                    Search Books
                </a>

                <a href="/user/borrowings">
                    My Borrowings
                </a>

                <a href="/user/reservations">
                    My Reservations
                </a>

                <a href="/user/history">
                    History
                </a>

                <a href="/user/fines">
                    Fines
                </a>

                <a href="/user/profile">
                    Profile
                </a>

            </nav>

            <button className="user-logout">
                Logout
            </button>

        </aside>
    );
}

export default UserSidebar;