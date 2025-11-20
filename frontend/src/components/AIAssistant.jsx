import React, { useState } from 'react';
import api from '../services/api';

const AIAssistant = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { role: 'system', content: 'Hello! I am your Kisan Assistant. Ask me anything about farming, crops, or weather.' }
    ]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSend = async (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        const userMsg = { role: 'user', content: input };
        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setLoading(true);

        try {
            const res = await api.post('/ai/chat', { message: input });
            const botMsg = { role: 'system', content: res.data.reply };
            setMessages(prev => [...prev, botMsg]);
        } catch (err) {
            console.error(err);
            setMessages(prev => [...prev, { role: 'system', content: 'Sorry, I am having trouble connecting to the server.' }]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed bottom-4 right-4 z-50">
            {!isOpen && (
                <button
                    onClick={() => setIsOpen(true)}
                    className="bg-green-600 text-white p-4 rounded-full shadow-lg hover:bg-green-700 transition-all transform hover:scale-110"
                >
                    🤖 AI Help
                </button>
            )}

            {isOpen && (
                <div className="bg-white w-80 h-96 rounded-lg shadow-2xl flex flex-col border border-gray-200">
                    <div className="bg-green-600 text-white p-3 rounded-t-lg flex justify-between items-center">
                        <h3 className="font-bold">Kisan Assistant</h3>
                        <button onClick={() => setIsOpen(false)} className="text-white hover:text-gray-200">✖</button>
                    </div>

                    <div className="flex-grow p-4 overflow-y-auto bg-gray-50">
                        {messages.map((msg, idx) => (
                            <div key={idx} className={`mb-2 ${msg.role === 'user' ? 'text-right' : 'text-left'}`}>
                                <span className={`inline-block p-2 rounded-lg text-sm ${msg.role === 'user' ? 'bg-green-100 text-green-800' : 'bg-white text-gray-800 border'}`}>
                                    {msg.content}
                                </span>
                            </div>
                        ))}
                        {loading && <div className="text-center text-gray-500 text-sm">Thinking...</div>}
                    </div>

                    <form onSubmit={handleSend} className="p-3 border-t flex gap-2">
                        <input
                            type="text"
                            value={input}
                            onChange={e => setInput(e.target.value)}
                            placeholder="Ask something..."
                            className="flex-grow border rounded px-2 py-1 text-sm focus:outline-none focus:border-green-500"
                        />
                        <button type="submit" className="bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700">Send</button>
                    </form>
                </div>
            )}
        </div>
    );
};

export default AIAssistant;
