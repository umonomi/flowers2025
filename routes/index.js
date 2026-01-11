var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});

/* Страница роз*/
router.get('/roses', function(req, res, next) {
    res.send("<h1>Страница роз</h1>")
});
/* Страница пион */
router.get('/peonies', function(req, res, next) {
    res.send("<h1>Страница пион</h1>")
});

/* Страница лилий */
router.get('/lilies', function(req, res, next) {
    res.send("<h1>Страница лилий</h1>")
});
module.exports = router;