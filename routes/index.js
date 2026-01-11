var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});

/* Страница роз */
router.get('/roses', function(req, res, next) {
    res.render('flower', {
        title: "Roses",
        picture: "images/roses.jpg",
        desc: "Розы самые популярные цветы мира символ любви страсти нежности имеют разнообразные оттенки формы используются в букетах подарках декоре."
    });
});
/* Страница пион */
router.get('/peonies', function(req, res, next) {
    res.render('flower', {
        title: "Peonies",
        picture: "images/peonies.jpg",
        desc: "Пионы пышные ароматные цветы с крупными соцветиями символизируют богатство счастье романтику часто используются в свадебных букетах."
    });
});
/* Страница лилий */
router.get('/lilies', function(req, res, next) {
    res.render('flower', {
        title: "Lilies",
        picture: "images/lilies.jpg",
        desc: "Лилии изящные ароматные цветы с крупными лепестками символизируют чистоту благородство утонченность используются в букетах садах и торжественных композициях."
    });
});

module.exports = router;