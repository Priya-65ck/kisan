import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';
import io from 'socket.io-client';

const socket = io('http://localhost:5000');

const CropDetails = () => {
    const { id } = useParams();
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();
    const [crop, setCrop] = useState(null);
    const [bidAmount, setBidAmount] = useState('');
    const [bids, setBids] = useState([]);

    useEffect(() => {
        fetchCropDetails();
        fetchBids();

        socket.emit('join_room', id);

        socket.on('new_bid', (newBid) => {
            setBids(prevBids => [newBid, ...prevBids]);
        });

        return () => {
            socket.off('new_bid');
        };
    }, [id]);

    const fetchCropDetails = async () => {
        try {
            const res = await api.get(`/crops/${id}`);
            setCrop(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const fetchBids = async () => {
        try {
            const res = await api.get(`/bids/crop/${id}`);
            setBids(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleBidSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await api.post('/bids', { cropId: id, amount: bidAmount });
            socket.emit('place_bid', { ...res.data, cropId: id }); // Notify others
            setBidAmount('');
            // Optimistically update UI or wait for socket event
        } catch (err) {
            console.error(err);
            alert('Error placing bid');
        }
    };

    const handleAcceptBid = async (bidId) => {
        try {
            await api.put(`/bids/${bidId}/accept`);
            alert('Bid Accepted!');
            fetchCropDetails(); // Refresh status
            fetchBids();
        } catch (err) {
            console.error(err);
            alert('Error accepting bid');
        }
    };

    if (!crop) return <div>Loading...</div>;

    return (
        <div className="container mx-auto p-4">
            <div className="bg-white p-6 rounded-lg shadow-md mb-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <img src={crop.image || 'https://via.placeholder.com/400'} alt={crop.name} className="w-full h-64 object-cover rounded" />
                    <div>
                        <h1 className="text-3xl font-bold mb-2">{crop.name}</h1>
                        <p className="text-gray-600 mb-4">{crop.description}</p>
                        <p className="text-xl font-bold text-green-700 mb-2">Price: ₹{crop.price}/kg</p>
                        <p className="text-lg mb-2">Quantity: {crop.quantity} kg</p>
                        <p className="text-lg mb-4">Location: {crop.location}</p>
                        <p className="text-lg mb-4">Seller: {crop.farmer?.name}</p>

                        {user && user.role === 'buyer' && crop.status === 'available' && (
                            <form onSubmit={handleBidSubmit} className="flex gap-4">
                                <input
                                    type="number"
                                    placeholder="Enter Bid Amount"
                                    value={bidAmount}
                                    onChange={e => setBidAmount(e.target.value)}
                                    className="border p-2 rounded flex-grow"
                                    required
                                />
                                <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">Place Bid</button>
                            </form>
                        )}

                        {crop.status === 'sold' && (
                            <div className="bg-red-100 text-red-600 p-4 rounded text-center font-bold text-xl">
                                SOLD OUT
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
                <h2 className="text-2xl font-bold mb-4">Live Bids</h2>
                {bids.length === 0 ? (
                    <p>No bids yet.</p>
                ) : (
                    <ul>
                        {bids.map(bid => (
                            <li key={bid._id} className="border-b py-3 flex justify-between items-center">
                                <div>
                                    <span className="font-bold text-lg">₹{bid.amount}</span>
                                    <span className="text-gray-500 ml-2">by {bid.buyer?.name || 'Unknown'}</span>
                                </div>
                                <div className="flex items-center gap-4">
                                    <span className={`px-2 py-1 rounded text-sm ${bid.status === 'accepted' ? 'bg-green-100 text-green-600' : 'bg-yellow-100 text-yellow-600'}`}>
                                        {bid.status}
                                    </span>
                                    {user && user.id === crop.farmer._id && crop.status === 'available' && (
                                        <button onClick={() => handleAcceptBid(bid._id)} className="bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700">
                                            Accept
                                        </button>
                                    )}
                                </div>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
    );
};

export default CropDetails;
