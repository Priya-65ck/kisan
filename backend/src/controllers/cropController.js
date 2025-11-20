const Crop = require('../models/Crop');

exports.addCrop = async (req, res) => {
    try {
        const { name, quantity, price, description, image, location } = req.body;

        const newCrop = new Crop({
            farmer: req.user.id,
            name,
            quantity,
            price,
            description,
            image,
            location
        });

        const crop = await newCrop.save();
        res.json(crop);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};

exports.getAllCrops = async (req, res) => {
    try {
        const crops = await Crop.find().sort({ createdAt: -1 });
        res.json(crops);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};

exports.getCropById = async (req, res) => {
    try {
        const crop = await Crop.findById(req.params.id).populate('farmer', 'name email phone');
        if (!crop) {
            return res.status(404).json({ msg: 'Crop not found' });
        }
        res.json(crop);
    } catch (err) {
        console.error(err.message);
        if (err.kind === 'ObjectId') {
            return res.status(404).json({ msg: 'Crop not found' });
        }
        res.status(500).send('Server error');
    }
};

exports.getFarmerCrops = async (req, res) => {
    try {
        const crops = await Crop.find({ farmer: req.user.id }).sort({ createdAt: -1 });
        res.json(crops);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};
