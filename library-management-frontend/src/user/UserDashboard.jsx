import UserSidebar from "./components/UserSidebar";
import UserNavbar from "./components/UserNavbar";
import "./user.css";

function UserDashboard() {
    return (
        <div className="user-layout">

            <UserSidebar />

            <main className="user-main">

                <UserNavbar />

                <section className="user-dashboard-content">

                    <h2>Welcome back, John!</h2>

                </section>

            </main>

        </div>
    );
}

export default UserDashboard;