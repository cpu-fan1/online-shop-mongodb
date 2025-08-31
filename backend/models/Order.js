const { Schema, model, Schema: {Types} } = require('mongoose');
const orderNumber = require('../utils/orderNumber');

const OrderItemSchema = new Schema({
    productId: {
        type: Types.ObjectId,
        ref: 'Product',
        required: true,
    },
    sku: {
       type: String,
    },
    name: {
        type: String,
        required: true,
    },
    quantity: {
        type: Number,
        required: true,
        min: 1
    },
    price: {
        unit: {
            type: Number,
            required: true,
            min: 0
        },
        total: {
            type: Number,
            required: true,
            min: 0
        }
    }
})

const OrderSchema = new Schema({
    orderNumber: {
        type: String,
        unique: true,
        default: orderNumber
    },
    userId: {
        type: Types.ObjectId,
        ref: 'User'
    },
    items: [OrderItemSchema],
    totalPrice: {
        items: {
            type: Number,
            required: true,
            min: 0
        },
        shipping: {
            type: Number,
            required: true,
            min: 0
        },
        total: {
            type: Number,
            required: true,
            min: 0
        }
    },
    shippingAddress:{
        firstName: {
            type: String,
            required: true,
        },
        lastName: {
            type: String,
        },
        phone: {
            type: String,
            required: true,
        },
        city: {
            type: String,
            required: true,
        },
        street: {
            type: String,
            required: true,
        },
        house: {
            type: String,
            required: true,
        },
        apartment: {
            type: String,
        }
    }
}, {timestamps: true})

const Order = model('Order', OrderSchema);

module.exports = Order;