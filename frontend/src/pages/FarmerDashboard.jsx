import React, { useState, useEffect, useContext } from 'react';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';

const FarmerDashboard = () => {
    const { user } = useContext(AuthContext);
    const [crops, setCrops] = useState([]);
    const [formData, setFormData] = useState({
        name: '',
        quantity: '',
        price: '',
        description: '',
        location: '',
        image: ''
    });

    useEffect(() => {
        fetchMyCrops();
    }, []);

    const fetchMyCrops = async () => {
        try {
            const res = await api.get('/crops/my-crops');
            setCrops(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

    const onSubmit = async e => {
        e.preventDefault();
        try {
            await api.post('/crops', formData);
            fetchMyCrops();
            setFormData({ name: '', quantity: '', price: '', description: '', location: '', image: '' });
            alert('Crop Listed Successfully!');
        } catch (err) {
            console.error(err);
            alert('Error listing crop');
        }
    };

    return (
        <div className="container mx-auto p-4">
            <h1 className="text-3xl font-bold mb-6 text-green-700">Farmer Dashboard</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                {/* Add Crop Form */}
                <div className="bg-white p-6 rounded-lg shadow-md">
                    <h2 className="text-xl font-bold mb-4">Add New Crop</h2>
                    <form onSubmit={onSubmit}>
                        <div className="mb-4">
                            <input type="text" name="name" placeholder="Crop Name" value={formData.name} onChange={onChange} className="w-full px-3 py-2 border rounded" required />
                        </div>
                        <div className="mb-4 grid grid-cols-2 gap-4">
                            <input type="number" name="quantity" placeholder="Quantity (kg)" value={formData.quantity} onChange={onChange} className="w-full px-3 py-2 border rounded" required />
                            <input type="number" name="price" placeholder="Price (₹)" value={formData.price} onChange={onChange} className="w-full px-3 py-2 border rounded" required />
                        </div>
                        <div className="mb-4">
                            <textarea name="description" placeholder="Description" value={formData.description} onChange={onChange} className="w-full px-3 py-2 border rounded"></textarea>
                        </div>
                        <div className="mb-4">
                            <input type="text" name="location" placeholder="Location" value={formData.location} onChange={onChange} className="w-full px-3 py-2 border rounded" required />
                        </div>
                        <div className="mb-4">
                            <input type="text" name="image" placeholder="Image URL" value={formData.image} onChange={onChange} className="w-full px-3 py-2 border rounded" />
                        </div>
                        <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">List Crop</button>
                    </form>
                </div>

                {/* My Crops List */}
                <div className="bg-white p-6 rounded-lg shadow-md">
                    <h2 className="text-xl font-bold mb-4">My Listings</h2>
                    {crops.length === 0 ? (
                        <p>No crops listed yet.</p>
                    ) : (
                        <ul>
                            {crops.map(crop => (
                                <li key={crop._id} className="border-b py-2 flex justify-between items-center">
                                    <div>
                                        <h3 className="font-bold">{crop.name}</h3>
                                        <p className="text-sm text-gray-600">{crop.quantity} kg - ₹{crop.price}</p>
                                    </div>
                                    <span className={`px-2 py-1 rounded text-sm ${crop.status === 'sold' ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'}`}>
                                        {crop.status}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </div>
        </div>
    );
};

export default FarmerDashboard;
