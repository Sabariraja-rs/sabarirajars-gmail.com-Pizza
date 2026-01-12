const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')

const Pizza = require('./models/Pizza')
const Ingredient = require('./models/Ingredient')

const app = express()

app.use(cors())
app.use(express.json())

mongoose.connect('mongodb://localhost:27017/pizzeriaDB')
.then(() => console.log('MongoDB connected'))
.catch(err => console.error('MongoDB connection error: ',err));

app.get('/api/pizzas', async (req, res) => {
  try {
    const pizzas = await Pizza.find({});
    res.json(pizzas);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching pizzas' });
  }
});


app.get('/api/ingredients', async (req, res) => {
  try {
    const ingredients = await Ingredient.find({});
    res.json(ingredients);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching ingredients' });
  }
});


app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});