import React from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Button from '../components/Button'; // Assuming we might repurpose Button or create AdminNavbar

const AdminLayout = () => {
    const { user, logout } = useAuth();

    if (!user || user.role !== 'admin') {
        return <Navigate to="/login" replace />;
    }

    return (
        <div className="min-h-screen bg-gray-900 text-white flex flex-col">
            <nav className="h-16 border-b border-gray-700 flex items-center justify-between px-6 bg-gray-800">
                <h1 className="text-xl font-bold">Admin Portal</h1>
                <div className="flex items-center gap-4">
                    <span>{user.name}</span>
                    <Button variant="secondary" onClick={logout} className="text-sm">Logout</Button>
                </div>
            </nav>
            <div className="flex flex-1">
                {/* Simplified Admin Sidebar */}
                <aside className="w-64 bg-gray-800 p-6 border-r border-gray-700">
                    <div className="space-y-2">
                        <div className="px-4 py-2 bg-gray-700 rounded cursor-pointer">Dashboard</div>
                        <div className="px-4 py-2 hover:bg-gray-700 rounded cursor-pointer transition">Manage Courses</div>
                        <div className="px-4 py-2 hover:bg-gray-700 rounded cursor-pointer transition">Users</div>
                    </div>
                </aside>
                <main className="flex-1 p-8">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default AdminLayout;
