import React, { useState } from 'react';
import api from '../services/api';

const CropDoctor = () => {
    const [selectedImage, setSelectedImage] = useState(null);
    const [preview, setPreview] = useState(null);
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setSelectedImage(file);
            setPreview(URL.createObjectURL(file));
            setResult(null);
        }
    };

    const handleAnalyze = async () => {
        if (!selectedImage) return;

        setLoading(true);
        // In a real app, you'd use FormData to send the file
        // const formData = new FormData();
        // formData.append('image', selectedImage);

        try {
            // Mocking the API call for now as we don't have a real backend for file upload yet
            const res = await api.post('/ai/detect', { /* image data */ });
            setResult(res.data);
        } catch (err) {
            console.error(err);
            alert('Analysis failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container mx-auto p-4">
            <h1 className="text-3xl font-bold mb-6 text-green-700 text-center">AI Crop Doctor</h1>

            <div className="max-w-md mx-auto bg-white p-6 rounded-lg shadow-md">
                <div className="mb-6 text-center">
                    <label className="cursor-pointer bg-green-100 text-green-700 px-4 py-2 rounded-lg hover:bg-green-200 transition inline-block">
                        📸 Upload / Take Photo
                        <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
                    </label>
                </div>

                {preview && (
                    <div className="mb-6">
                        <img src={preview} alt="Preview" className="w-full h-64 object-cover rounded-lg" />
                    </div>
                )}

                {preview && !result && (
                    <button
                        onClick={handleAnalyze}
                        disabled={loading}
                        className="w-full bg-green-600 text-white py-3 rounded-lg font-bold hover:bg-green-700 transition disabled:opacity-50"
                    >
                        {loading ? 'Analyzing...' : 'Analyze Crop'}
                    </button>
                )}

                {result && (
                    <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                        <h3 className="text-xl font-bold text-green-800 mb-2">Analysis Result</h3>
                        <p className="mb-2"><strong>Disease:</strong> {result.disease}</p>
                        <p className="mb-2"><strong>Confidence:</strong> {(result.confidence * 100).toFixed(1)}%</p>
                        <div className="mt-4">
                            <h4 className="font-bold text-green-800 mb-1">Recommended Treatment:</h4>
                            <p className="text-gray-700">{result.treatment}</p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CropDoctor;
