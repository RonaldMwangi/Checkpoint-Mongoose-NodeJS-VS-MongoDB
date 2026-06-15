/**
 * Person Schema Definition
 */

const mongoose = require("mongoose");

// Define schema
const personSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    age: Number,
    favoriteFoods: {
        type: [String], // array of strings
        default: []
    }
});

// Create model
const Person = mongoose.model("Person", personSchema);

// Export model
module.exports = Person;