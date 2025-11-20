import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center text-center p-4">
            <h1 className="text-5xl font-bold text-green-700 mb-4">Welcome to KisanConnect</h1>
            <p className="text-xl text-gray-700 mb-8 max-w-2xl">
                Direct Farmer-to-Buyer Platform. Eliminate middlemen, get fair prices, and access the market directly.
            </p>
            <div className="space-x-4">
                <Link to="/signup" className="bg-green-600 text-white px-6 py-3 rounded-lg text-lg font-semibold hover:bg-green-700 transition">
                    Get Started
                </Link>
                <Link to="/login" className="bg-white text-green-600 border border-green-600 px-6 py-3 rounded-lg text-lg font-semibold hover:bg-green-50 transition">
                    Login
                </Link>
            </div>

            <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="bg-white p-6 rounded-lg shadow-md">
                    <h3 className="text-xl font-bold mb-2">Fair Prices</h3>
                    <p>No middlemen taking a cut. Farmers get what they deserve.</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-md">
                    <h3 className="text-xl font-bold mb-2">Direct Access</h3>
                    <p>Connect directly with buyers and sell your produce instantly.</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-md">
                    <h3 className="text-xl font-bold mb-2">AI Support</h3>
                    <p>Get farming advice and disease detection powered by AI.</p>
                </div>
            </div>
        </div>
    );
};

export default Home;
