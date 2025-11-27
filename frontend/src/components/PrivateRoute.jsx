import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const PrivateRoute = ({ children, roles }) => {
    const { isAuthenticated, hasRole, loading } = useAuth();

    if (loading) {
        return <div>Loading...</div>;
    }

    if (!isAuthenticated) {
        return <Navigate to="/" />;
    }

    if (roles && !hasRole(roles)) {
        return <div className="p-8 text-red-600">Access Denied: Insufficient Permissions</div>;
    }

    return children;
};

export default PrivateRoute;
