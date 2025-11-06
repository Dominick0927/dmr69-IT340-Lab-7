const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/meanstackdb')
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error(err));

const Item = mongoose.model('Item', {name: String});

app.get('/items', async (req, res) => {
  const items = await Item.find();
  res.json(items),
});
