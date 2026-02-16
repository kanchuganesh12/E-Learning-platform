import React from 'react';
import { useAuth } from '../context/AuthContext';
import { LogOut, User } from 'lucide-react';
import Button from './Button';

const Navbar = () => {
    const { user, logout } = useAuth();

    return (
        <nav className="bg-white border-b border-gray-200 h-16 flex items-center justify-between px-6">
            <div className="flex items-center">
                <h1 className="text-xl font-bold text-blue-600">E-Learning App</h1>
            </div>

            <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2 text-sm text-gray-700">
                    <User size={18} />
                    <span>{user?.name}</span>
                </div>
                <Button variant="outline" onClick={logout} className="text-sm py-1 px-3">
                    <LogOut size={16} className="inline mr-1" />
                    Logout
                </Button>
            </div>
        </nav>
    );
};

export default Navbar;
