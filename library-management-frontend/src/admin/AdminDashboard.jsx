import AdminSidebar from "./components/AdminSidebar";
import AdminNavbar from "./components/AdminNavbar";
import StatCard from "./components/StatCard";
import BookOverview from "./components/BookOverview";
import RecentBorrowings from "./components/RecentBorrowings";
import QuickActions from "./components/QuickActions";
import "./admin.css";

function AdminDashboard() {
    return (
        <div className="admin-layout">

            <AdminSidebar />

            <main className="admin-main">

                <AdminNavbar />

                {/* Statistics */}
                {/* Book Overview */}
                {/* Recent Borrowings */}
                {/* Quick Actions */}

            </main>

        </div>
    );
}

export default AdminDashboard;