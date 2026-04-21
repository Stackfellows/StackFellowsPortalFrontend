import React from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children, allowedRoles }) => {
    const role = localStorage.getItem('role');
    const isAdminLocally = localStorage.getItem('isAdmin');

    // If completely unauthorized
    if (!role && !isAdminLocally) {
        return <Navigate to="/login" replace />;
    }

    // Role-based authorization if required
    if (allowedRoles && !allowedRoles.includes(role)) {
        // e.g., student tries to access admin route
        if (role === 'student') return <Navigate to="/student/dashboard" replace />;
        if (role === 'admin' || isAdminLocally) return <Navigate to="/admin/dashboard" replace />;
        return <Navigate to="/" replace />;
    }

    return children;
};

export default ProtectedRoute;
