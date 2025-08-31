const express = require ('express');
const {login, register, getUser} = require('../controllers/user');
const { verify } = require('../helpers/token');

const router = express.Router({mergeParams: true});

router.post('/register', async (req, res) => {
    try {
        const { user, token } = await register(req.body.email, req.body.password);
        
        res.cookie('token', token, { httpOnly: true })
            .send({error: null, user});
    } catch (error) {
        res.send({error: error.message || "Unknown error"});
    }
});

router.post('/login', async (req, res) => {
    try {
        const { user, token } = await login(req.body.email, req.body.password);
        
        res.cookie('token', token, { httpOnly: true })
            .send({error: null, user});
    } catch (error) {
        res.send({error: error.message || "Unknown error"});
    }
});

router.get('/me', async(req, res) => {
    try {
        const token = req.cookies.token;
        if (!token) {
            return res.send({ error: 'Unauthorized'});
        };
        const userData = verify(token);
        const user = await getUser(userData.id);
        res.send({ error: null, user })
        console.log('Пришел запрос на /me')
    } catch (error) {
        res.send({error: error.message || "Unknown error"});
    }
});

router.post('/logout', async (req, res) => {
    res.clearCookie('token')
        .send({})
})