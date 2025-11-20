import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import FarmerDashboard from './pages/FarmerDashboard';
import BuyerDashboard from './pages/BuyerDashboard';
import CropDetails from './pages/CropDetails';
import Chat from './pages/Chat';
import CropDoctor from './pages/CropDoctor';
import AIAssistant from './components/AIAssistant';

function App() {
    return (
        <AuthProvider>
            <Router>
                <div className="min-h-screen bg-gray-50">
                    <Navbar />
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/login" element={<Login />} />
                        <Route path="/signup" element={<Signup />} />
                        <Route path="/farmer-dashboard" element={<FarmerDashboard />} />
                        <Route path="/buyer-dashboard" element={<BuyerDashboard />} />
                        <Route path="/crop/:id" element={<CropDetails />} />
                        <Route path="/chat" element={<Chat />} />
                        <Route path="/crop-doctor" element={<CropDoctor />} />
                    </Routes>
                    <AIAssistant />
                </div>
            </Router>
        </AuthProvider>
    );
}

export default App;
