const { Schema, model, Schema: { Types } } = require('mongoose');

const AttributeSchema = new Schema({
    title: {
        type: String,
        required: true,
        unique: true
    },
    value: {        
        type: String,
        required: true,
    },
    unit: {
        type: String,
    }
})

const ProductSchema = new Schema({
    sku: {
        type: String,
        required: true,
        unique: true
    },
    slug: {
        type: String,
        required: true,
        unique: true
    },
    name: {
        type: String,
        required: true,
        trim: true
    },
    description: {type: String},
    price: {
        type: Number,
        required: true,
        min: 0,
    },
    categories: [{
        type: Types.ObjectId,
        ref: 'Category'
    }],
    brand: {
        type: Types.ObjectId,
        ref: 'Brand'
    },
    images: [String],
    attributes: [AttributeSchema],

}, {timestamps: true})

const Product = model('Product', ProductSchema);

module.exports = Product;