const mongoose = require('mongoose')

const ToppingSchema = new mongoose.Schema({
    id: String,
    tname: String,
    price: Number
});

const IngredientSchema = new mongoose.Schema({
    id: String,
    iname: String
});

const PizzaSchema = new mongoose.Schema({
    id: String,
    type: {
        type: String,
        enum: ['veg', 'nonveg']
    },
    price: Number,
    name: String,
    image: String,
    description: String,
    ingredients: [IngredientSchema],
    topping: [ToppingSchema]
});

module.exports = mongoose.model('Pizza', PizzaSchema);