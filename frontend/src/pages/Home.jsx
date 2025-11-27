import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';

const Home = () => {
    const { isAuthenticated, login } = useAuth();

    if (isAuthenticated) {
        return <Navigate to="/dashboard" />;
    }

    return (
        <div className="min-h-screen bg-gray-100">
            {/* Header */}
            <div className="bg-white shadow-sm">
                <div className="container mx-auto px-4 py-6">
                    <div className="flex justify-between items-center">
                        <h1 className="text-indigo-600 text-2xl font-bold">IAM System</h1>
                    </div>
                </div>
            </div>

            {/* Hero Section */}
            <div className="container mx-auto px-4 py-20">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-5xl md:text-6xl font-extrabold text-gray-800 mb-6">
                        Secure Identity & Access Management
                    </h2>
                    <p className="text-xl md:text-2xl text-gray-600 mb-8">
                        Enterprise-grade Single Sign-On with automated provisioning and deprovisioning
                    </p>
                    <button
                        onClick={login}
                        className="bg-indigo-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-indigo-700 transition-all transform hover:scale-105 shadow-lg"
                    >
                        Sign in with SSO
                    </button>
                </div>
            </div>

            {/* Features */}
            <div className="container mx-auto px-4 pb-20">
                <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
                        <div className="text-4xl mb-4">🔐</div>
                        <h3 className="text-xl font-bold mb-2 text-gray-800">Single Sign-On</h3>
                        <p className="text-gray-600">
                            Secure authentication powered by Keycloak with industry-standard protocols
                        </p>
                    </div>
                    <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
                        <div className="text-4xl mb-4">⚡</div>
                        <h3 className="text-xl font-bold mb-2 text-gray-800">Auto Provisioning</h3>
                        <p className="text-gray-600">
                            Just-in-time user provisioning with role-based access control
                        </p>
                    </div>
                    <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
                        <div className="text-4xl mb-4">📊</div>
                        <h3 className="text-xl font-bold mb-2 text-gray-800">Audit Logging</h3>
                        <p className="text-gray-600">
                            Complete audit trail of all user activities and administrative actions
                        </p>
                    </div>
                </div>
            </div>

            {/* Footer */}
            <div className="container mx-auto px-4 py-6 text-center text-gray-500">
                <p>Powered by Keycloak, React, and Node.js</p>
            </div>
        </div>
    );
};

export default Home;
