const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/testMongoose2025');

const blossomsSchema = new mongoose.Schema({ 
  name: String 
});

blossomsSchema.methods.show = function () {
  console.log(`${this.name} — в магазине прямо сейчас!`);
};

const Blossoms = mongoose.model('Flowers', blossomsSchema);

const roses = new Blossoms({ name: 'Roses' });
roses.save().then(() => {
  console.log('Букет сохранён<3');
  roses.show(); 
});
