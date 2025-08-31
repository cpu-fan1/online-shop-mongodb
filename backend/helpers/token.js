const jwt = require('jsonwebtoken');

const sign = process.env.JWT_SECRET;
const expiresIn = process.env.JWT_EXPIRES;

module.exports = {
    generate(data) {
        return jwt.sign(data, sign, { expiresIn });
    },
    verify(token) {
        return jwt.verify(token, sign);
    }
}