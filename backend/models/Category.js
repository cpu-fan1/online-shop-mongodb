const { Schema, model } = require('mongoose');

const CategorySchema = new Schema({
    name: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    slug: {
        type: String,
        required: true,
        unique: true
    },
    description: {type: String},
    image: {type: String}
}, {timestamps: true})

const Category = model('Category', CategorySchema);

module.exports = Category;