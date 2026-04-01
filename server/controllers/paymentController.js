const Razorpay = require('razorpay');
const config = require("../config/config");

const razorpay = new Razorpay({
    key_id: config.razorpay.id,
    key_secret: config.razorpay.secret
});

exports.createOrder = async(req,res) =>{
    try {
        const { amount } = req.body;
        if(!amount || amount <= 0) return res.status(400).json({ message: "Amount must be more than Zero"});

        const options = {
            amount : amount * 100, // in paise for razorpay
            currency: 'INR',
            receipt: `receipt_${Date.now()}`
        };

        const order = await razorpay.orders.create(options);

        return res.status(200).json({
            message: "Order created successfully",
            order
        });

    } catch (error) {
        console.error("Error creating Razorpay order", error);
        return res.status(500).json({ message: error.message });
    }
}