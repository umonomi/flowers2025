const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/testMongoose2025');


var Flowers = require('./models/flower.js').Flowers



var flowers = new Flowers({
   title: "Roses",
   nick: "roses",

})
flowers.save();