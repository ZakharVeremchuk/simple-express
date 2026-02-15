const express = require('express');
const router = express.Router();

router.post('/', (req, res, next) => {
    const { email, password } = req.body;
    res.render('response', { title: 'Simple express app', email, password });
});


module.exports = router;
