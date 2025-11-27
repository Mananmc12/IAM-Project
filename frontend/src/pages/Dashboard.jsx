import React from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
    const { user } = useAuth();
    const navigate = useNavigate();

    const getQuickActions = () => {
        const actions = [];

        if (user?.role === 'admin') {
            actions.push(
                { title: 'Admin Panel', desc: 'Manage users and view audit logs', path: '/admin', icon: '👑', color: 'bg-purple-500' },
                { title: 'Faculty Area', desc: 'Access faculty features', path: '/faculty', icon: '👨‍🏫', color: 'bg-blue-500' },
                { title: 'Student Area', desc: 'View student features', path: '/student', icon: '🎓', color: 'bg-green-500' }
            );
        } else if (user?.role === 'faculty') {
            actions.push(
                { title: 'Faculty Dashboard', desc: 'Manage courses and students', path: '/faculty', icon: '👨‍🏫', color: 'bg-blue-500' },
                { title: 'Student Area', desc: 'View student features', path: '/student', icon: '🎓', color: 'bg-green-500' }
            );
        } else {
            actions.push(
                { title: 'Student Dashboard', desc: 'View courses and assignments', path: '/student', icon: '🎓', color: 'bg-green-500' }
            );
        }

        return actions;
    };

    return (
        <div className="flex h-screen bg-gray-100">
            <Sidebar />
            <div className="flex-1 flex flex-col overflow-hidden">
                <Navbar />
                <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-200 p-6">
                    <div className="container mx-auto">
                        <h1 className="text-3xl font-semibold text-gray-800 mb-2">Dashboard</h1>
                        <p className="text-gray-600 mb-6">Welcome back, {user?.name}!</p>

                        {/* User Profile Card */}
                        <div className="bg-white shadow rounded-lg p-6 mb-6">
                            <h2 className="text-xl font-bold mb-4">Your Profile</h2>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                <div>
                                    <p className="text-gray-600 text-sm">Name</p>
                                    <p className="font-semibold">{user?.name}</p>
                                </div>
                                <div>
                                    <p className="text-gray-600 text-sm">Email</p>
                                    <p className="font-semibold">{user?.email}</p>
                                </div>
                                <div>
                                    <p className="text-gray-600 text-sm">Role</p>
                                    <p className="font-semibold capitalize">{user?.role}</p>
                                </div>
                                <div>
                                    <p className="text-gray-600 text-sm">Status</p>
                                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${user?.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                        {user?.status}
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Quick Actions */}
                        <h2 className="text-xl font-bold mb-4">Quick Access</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                            {getQuickActions().map((action, index) => (
                                <div
                                    key={index}
                                    onClick={() => navigate(action.path)}
                                    className="bg-white shadow rounded-lg p-6 cursor-pointer hover:shadow-xl transition-shadow"
                                >
                                    <div className={`${action.color} w-12 h-12 rounded-lg flex items-center justify-center text-2xl mb-4`}>
                                        {action.icon}
                                    </div>
                                    <h3 className="text-lg font-bold mb-2">{action.title}</h3>
                                    <p className="text-gray-600 text-sm">{action.desc}</p>
                                </div>
                            ))}
                        </div>

                        {/* Additional Info */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="bg-white shadow rounded-lg p-6">
                                <h3 className="text-lg font-bold mb-2">Recent Activity</h3>
                                <p className="text-gray-600">No recent activity found.</p>
                            </div>
                            <div className="bg-white shadow rounded-lg p-6">
                                <h3 className="text-lg font-bold mb-2">Notifications</h3>
                                <p className="text-gray-600">You have no new notifications.</p>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
};

export default Dashboard;
