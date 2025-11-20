import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { Link } from 'react-router-dom';

const BuyerDashboard = () => {
    const [crops, setCrops] = useState([]);
    const [filters, setFilters] = useState({ location: '', maxPrice: '' });

    useEffect(() => {
        fetchCrops();
    }, []);

    const fetchCrops = async () => {
        try {
            const res = await api.get('/crops');
            setCrops(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const filteredCrops = crops.filter(crop => {
        return (
            (filters.location === '' || crop.location.toLowerCase().includes(filters.location.toLowerCase())) &&
            (filters.maxPrice === '' || crop.price <= parseInt(filters.maxPrice)) &&
            crop.status === 'available'
        );
    });

    return (
        <div className="container mx-auto p-4">
            <h1 className="text-3xl font-bold mb-6 text-green-700">Marketplace</h1>

            {/* Filters */}
            <div className="bg-white p-4 rounded-lg shadow-md mb-6 flex gap-4">
                <input
                    type="text"
                    placeholder="Filter by Location"
                    value={filters.location}
                    onChange={e => setFilters({ ...filters, location: e.target.value })}
                    className="border p-2 rounded"
                />
                <input
                    type="number"
                    placeholder="Max Price"
                    value={filters.maxPrice}
                    onChange={e => setFilters({ ...filters, maxPrice: e.target.value })}
                    className="border p-2 rounded"
                />
            </div>

            {/* Crop Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {filteredCrops.map(crop => (
                    <div key={crop._id} className="bg-white rounded-lg shadow-md overflow-hidden">
                        <img src={crop.image || 'https://via.placeholder.com/300'} alt={crop.name} className="w-full h-48 object-cover" />
                        <div className="p-4">
                            <h3 className="text-xl font-bold mb-2">{crop.name}</h3>
                            <p className="text-gray-600 mb-2">{crop.description}</p>
                            <div className="flex justify-between items-center mb-4">
                                <span className="text-green-700 font-bold text-lg">₹{crop.price}/kg</span>
                                <span className="text-gray-500 text-sm">{crop.quantity} kg available</span>
                            </div>
                            <p className="text-sm text-gray-500 mb-4">📍 {crop.location}</p>
                            <Link to={`/crop/${crop._id}`} className="block text-center bg-green-600 text-white py-2 rounded hover:bg-green-700">
                                View Details & Bid
                            </Link>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default BuyerDashboard;
