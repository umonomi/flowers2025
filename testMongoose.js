const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/testMongoose2025');


const blossoms = mongoose.model('Flowers', { name: String });

const roses = new blossoms({ name: 'roses' });

roses.save().then(() => console.log('Букет сохранён<3'));