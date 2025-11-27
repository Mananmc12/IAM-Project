import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Sidebar = () => {
    const { user, logout } = useAuth();
    const location = useLocation();

    const isActive = (path) => {
        return location.pathname === path ? 'bg-indigo-800 text-white' : 'text-indigo-100 hover:bg-indigo-700';
    };

    return (
        <div className="flex flex-col w-64 bg-indigo-900 h-full text-white transition-all duration-300 z-10 sidebar">
            <div className="flex items-center justify-center h-20 shadow-md bg-indigo-950">
                <h1 className="text-2xl font-bold tracking-wider">IAM System</h1>
            </div>

            <div className="flex flex-col flex-1 overflow-y-auto py-4">
                <nav className="flex-1 px-2 space-y-2">
                    <Link to="/dashboard" className={`flex items-center px-4 py-3 rounded-lg transition-colors ${isActive('/dashboard')}`}>
                        <span className="mr-3 text-xl">🏠</span>
                        <span className="font-medium">Dashboard</span>
                    </Link>

                    {user?.role === 'admin' && (
                        <Link to="/admin" className={`flex items-center px-4 py-3 rounded-lg transition-colors ${isActive('/admin')}`}>
                            <span className="mr-3 text-xl">👑</span>
                            <span className="font-medium">Admin Panel</span>
                        </Link>
                    )}

                    {(user?.role === 'faculty' || user?.role === 'admin') && (
                        <Link to="/faculty" className={`flex items-center px-4 py-3 rounded-lg transition-colors ${isActive('/faculty')}`}>
                            <span className="mr-3 text-xl">👨‍🏫</span>
                            <span className="font-medium">Faculty Area</span>
                        </Link>
                    )}

                    <Link to="/student" className={`flex items-center px-4 py-3 rounded-lg transition-colors ${isActive('/student')}`}>
                        <span className="mr-3 text-xl">🎓</span>
                        <span className="font-medium">Student Area</span>
                    </Link>
                </nav>
            </div>

            <div className="p-4 bg-indigo-950">
                <div className="flex items-center mb-4 px-2">
                    <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center text-sm font-bold mr-3">
                        {user?.name?.charAt(0).toUpperCase()}
                    </div>
                    <div className="overflow-hidden">
                        <p className="text-sm font-medium truncate">{user?.name}</p>
                        <p className="text-xs text-indigo-300 truncate capitalize">{user?.role}</p>
                    </div>
                </div>
                <button
                    onClick={logout}
                    className="w-full flex items-center justify-center px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg transition-colors text-sm font-medium"
                >
                    Sign Out
                </button>
            </div>
        </div>
    );
};

export default Sidebar;
