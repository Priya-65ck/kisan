import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="bg-green-600 text-white p-4 shadow-md">
            <div className="container mx-auto flex justify-between items-center">
                <Link to="/" className="text-2xl font-bold">KisanConnect</Link>
                <div className="space-x-4">
                    <Link to="/" className="hover:text-green-200">Home</Link>
                    {user ? (
                        <>
                            {user.role === 'farmer' && <Link to="/farmer-dashboard" className="hover:text-green-200">Dashboard</Link>}
                            {user.role === 'buyer' && <Link to="/buyer-dashboard" className="hover:text-green-200">Marketplace</Link>}
                            <Link to="/chat" className="hover:text-green-200">Chat</Link>
                            <button onClick={handleLogout} className="bg-red-500 px-3 py-1 rounded hover:bg-red-600">Logout</button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="hover:text-green-200">Login</Link>
                            <Link to="/signup" className="bg-white text-green-600 px-3 py-1 rounded hover:bg-gray-100">Signup</Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
