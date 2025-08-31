const { Schema, model } = require('mongoose');
const ROLES = require('../constants/roles');

const AddressSchema = new Schema({
    isDefault: {type: Boolean, default: false},
    label: {type: String},
    city: {type: String, required: true},
    street: {type: String, required: true},
    house: {type: String, required: true},
    appartment: {type: String},
})

const UserSchema = new Schema({
    email: {
        type: String,
        required: true,
        unique: true,
        match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Пожалуйста, укажите корректную электронную почту'],
    },
    password: {
        type: String,
        required: true,
        unique: true,
        minlength: 6,
        maxlength: 20,
    },
    profile: {
        firstName: {type: String, trim: true},
        lastName: {type: String, trim: true},
        phone: {
            type: String, 
            trim: true, 
            match: [/^(\s*)?(\+)?([- _():=+]?\d[- _():=+]?){10,14}(\s*)?$/, 'Некорректный номер телефона']}
    },
    addresses: [AddressSchema],
    role: {
        type: String,
        default: ROLES.CUSTOMER
    }
}, {timestamps: true});

const User = model('User', UserSchema)

module.exports = User;