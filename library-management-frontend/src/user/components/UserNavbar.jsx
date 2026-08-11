function UserNavbar() {
    return (
        <header className="user-navbar">

            <div className="user-navbar-left">
                <button className="menu-button">
                    ☰
                </button>

                <h1>Dashboard</h1>
            </div>

            <div className="user-profile">

                <span className="notification-icon">
                    🔔
                </span>

                <div>
                    <strong>John Doe</strong>
                    <small>Member</small>
                </div>

            </div>

        </header>
    );
}

export default UserNavbar;