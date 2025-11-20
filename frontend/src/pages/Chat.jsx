import React, { useState, useEffect, useContext, useRef } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../services/api';
import io from 'socket.io-client';

const socket = io('http://localhost:5000');

const Chat = () => {
    const { user } = useContext(AuthContext);
    const [messages, setMessages] = useState([]);
    const [newMessage, setNewMessage] = useState('');
    const [receiverId, setReceiverId] = useState(''); // Ideally selected from a list of contacts
    const messagesEndRef = useRef(null);

    useEffect(() => {
        if (user) {
            socket.emit('join_room', user.id);
        }

        socket.on('receive_message', (message) => {
            setMessages(prev => [...prev, message]);
        });

        return () => {
            socket.off('receive_message');
        };
    }, [user]);

    const fetchMessages = async () => {
        if (!receiverId) return;
        try {
            const res = await api.get(`/chat/${receiverId}`);
            setMessages(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        fetchMessages();
    }, [receiverId]);

    const handleSendMessage = async (e) => {
        e.preventDefault();
        if (!newMessage.trim() || !receiverId) return;

        const messageData = {
            sender: user.id,
            receiver: receiverId,
            content: newMessage,
            timestamp: new Date(),
            room: receiverId // Send to receiver's room
        };

        try {
            await api.post('/chat', { receiverId, content: newMessage });
            socket.emit('send_message', messageData);
            setMessages(prev => [...prev, messageData]);
            setNewMessage('');
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="container mx-auto p-4 h-screen flex flex-col">
            <h1 className="text-3xl font-bold mb-4 text-green-700">Chat</h1>

            <div className="mb-4">
                <input
                    type="text"
                    placeholder="Enter User ID to chat with (Demo purpose)"
                    value={receiverId}
                    onChange={e => setReceiverId(e.target.value)}
                    className="border p-2 rounded w-full"
                />
            </div>

            <div className="flex-grow bg-gray-100 p-4 rounded-lg overflow-y-auto mb-4 border">
                {messages.map((msg, index) => (
                    <div key={index} className={`mb-2 flex ${msg.sender === user.id ? 'justify-end' : 'justify-start'}`}>
                        <div className={`p-3 rounded-lg max-w-xs ${msg.sender === user.id ? 'bg-green-600 text-white' : 'bg-white text-gray-800 shadow'}`}>
                            <p>{msg.content}</p>
                            <span className="text-xs opacity-75 block text-right mt-1">
                                {new Date(msg.timestamp).toLocaleTimeString()}
                            </span>
                        </div>
                    </div>
                ))}
                <div ref={messagesEndRef} />
            </div>

            <form onSubmit={handleSendMessage} className="flex gap-4">
                <input
                    type="text"
                    placeholder="Type a message..."
                    value={newMessage}
                    onChange={e => setNewMessage(e.target.value)}
                    className="flex-grow border p-3 rounded-lg focus:outline-none focus:border-green-500"
                />
                <button type="submit" className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700">Send</button>
            </form>
        </div>
    );
};

export default Chat;
