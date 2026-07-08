const mongoose = require("mongoose");

const foodSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Please enter food item name"],
        trim: true,
        maxlength: [100, "Food item name cannot be more than 100 characters"]
    },

    price: {
        type: Number,
        required: [true, "Please enter price"],
        default: 0.0
    },

    description: {
        type: String,
        required: [true, "Please enter description"]
    },

    ratings: {
        type: Number,
        default: 0
    },

    images: [
        {
            public_id: {
                type: String,
                required: true
            },
            url: {
                type: String,
                required: true
            }
        }
    ],

    menu: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Menu"
    },

    stock: {
        type: Number,
        required: [true, "Please enter food item stock"],
        default: 0
    },

    restaurant: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Restaurant"
    },

    numOfReviews: {
        type: Number,
        default: 0
    },

    reviews: [
        {
            name: {
                type: String,
                required: true
            },
            rating: {
                type: Number,
                required: true
            },
            comment: {
                type: String,
                required: true
            }
        }
    ],

    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model("FoodItem", foodSchema);