import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, BookOpen, Settings } from 'lucide-react';

const Sidebar = () => {
    const navItems = [
        { to: '/student/dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
        { to: '/student/courses', label: 'Courses', icon: <BookOpen size={20} /> },
    ];

    return (
        <aside className="w-64 bg-gray-50 border-r border-gray-200 h-screen overflow-y-auto">
            <div className="p-6">
                <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">Menu</h2>
                <nav className="space-y-1">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.to}
                            to={item.to}
                            className={({ isActive }) =>
                                `flex items-center px-4 py-2 text-sm font-medium rounded-md transition-colors ${isActive
                                    ? 'bg-blue-50 text-blue-700'
                                    : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                                }`
                            }
                        >
                            {item.icon}
                            <span className="ml-3">{item.label}</span>
                        </NavLink>
                    ))}
                </nav>
            </div>
        </aside>
    );
};

export default Sidebar;
