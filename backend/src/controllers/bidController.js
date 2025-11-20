const Bid = require('../models/Bid');
const Crop = require('../models/Crop');

exports.placeBid = async (req, res) => {
    try {
        const { cropId, amount } = req.body;

        const crop = await Crop.findById(cropId);
        if (!crop) {
            return res.status(404).json({ msg: 'Crop not found' });
        }

        const newBid = new Bid({
            crop: cropId,
            buyer: req.user.id,
            amount
        });

        const bid = await newBid.save();
        res.json(bid);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};

exports.getCropBids = async (req, res) => {
    try {
        const bids = await Bid.find({ crop: req.params.cropId })
            .populate('buyer', 'name')
            .sort({ amount: -1 });
        res.json(bids);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};

exports.acceptBid = async (req, res) => {
    try {
        const bid = await Bid.findById(req.params.id);
        if (!bid) {
            return res.status(404).json({ msg: 'Bid not found' });
        }

        // Verify crop belongs to user
        const crop = await Crop.findById(bid.crop);
        if (crop.farmer.toString() !== req.user.id) {
            return res.status(401).json({ msg: 'Not authorized' });
        }

        bid.status = 'accepted';
        await bid.save();

        crop.status = 'sold';
        await crop.save();

        res.json(bid);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};
