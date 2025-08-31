const { compare } = require('bcrypt');
const User = require('../models/User');
const { generate } = require('../helpers/token');

// register

async function register (email, password) {
    if (!password) {
        throw new Error('Заполните пароль');
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({email, password: passwordHash});
    const token = generate({ id: user.id });

    return { token, user }
}

// login

async function login (email, password) {
    const user = await User.findOne({ email });

    if (!user) {
        throw new Error('Пользователь не найден');
    }

    const isPasswordMatch = await compare(password, user.password);

    if (!isPasswordMatch) {
        throw new Error('Некорректный пароль');
    }

    const token = generate({ id: user.id });

    return { token, user }
}

// get Users

function getUsers() {
    return User.find();
}

// get one User

function getUser(id) {
    return User.findById(id)
}

// delete

function deleteUser(id) {
    return User.deleteOne({ _id: id })
}

// update User Info

function updateUser(id, userData) {
    return User.findByIdAndUpdate(id, userData, )
}

module.exports = {
    register,
    login,
    getUser,
    getUsers,
    deleteUser,
    updateUser
}

