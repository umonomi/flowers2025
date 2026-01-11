var express = require('express');
var router = express.Router();
var Flowers = require('../models/flower').Flowers;
var checkAuth = require("../middlewares/checkAuth.js");
/* GET users listing. */
router.get("/:nick", checkAuth, async function(req, res, next) {

  res.send('Новый маршрутизатор, для маршрутов, начинающихся с flowers');
});
/* Страница цветов */
router.get("/:nick", async function(req, res, next) {
   var flowers = await Flowers.find({nick: req.params.nick});
   console.log(flowers)
   if(!flowers.length) return next(new Error("Нет таких цветов в нашем магазине"))
       var flower = flowers[0];
       res.render('flower', {
           title: flower.title,
           picture: flower.avatar,
           desc: flower.desc
       })
});
module.exports = router;