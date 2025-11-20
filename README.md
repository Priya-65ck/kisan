# KisanConnect - Direct Farmer-to-Buyer Platform

KisanConnect is a comprehensive platform designed to solve real-world farmer problems by eliminating middlemen, ensuring price transparency, and providing AI-driven support.

## Features
- **Authentication**: Secure Login/Signup for Farmers and Buyers.
- **Farmer Dashboard**: List crops, view bids, and manage inventory.
- **Buyer Dashboard**: Marketplace to search crops and place bids.
- **Real-time Bidding**: Live bidding system using Socket.io.
- **Chat System**: Real-time chat between farmers and buyers.
- **AI Assistant**: Chatbot for farming advice and crop disease detection.
- **Crop Doctor**: Image-based disease detection (Mock).

## Tech Stack
- **Frontend**: React, Vite, Tailwind CSS
- **Backend**: Node.js, Express.js, MongoDB, Socket.io
- **AI**: OpenAI API (Integration ready)

## Prerequisites
- Node.js (v14+)
- MongoDB (Local or Atlas)

## Installation & Run Instructions

### 1. Backend Setup
```bash
cd backend
npm install
# Create a .env file with:
# PORT=5000
# MONGO_URI=mongodb://localhost:27017/kisanconnect
# JWT_SECRET=your_secret
# OPENAI_API_KEY=your_key
npm start
```

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

### 3. Usage
- Open `http://localhost:5173` in your browser.
- Sign up as a **Farmer** to list crops.
- Sign up as a **Buyer** (incognito window) to view listings and bid.
- Use the **AI Assistant** for help.
