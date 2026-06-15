/**
 * Mongoose Checkpoint - CRUD Operations
 * Author: Student Practice
 */

require("dotenv").config();
const mongoose = require("mongoose");
const Person = require("./models/Person");

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("✅ MongoDB Connected"))
    .catch(err => console.error("❌ Connection Error:", err));

/* --------------------------------------------------
   CREATE ONE PERSON
---------------------------------------------------*/
const createPerson = async () => {
    try {
        const person = new Person({
            name: "Alex",
            age: 25,
            favoriteFoods: ["Ugali", "Nyama Choma"]
        });

        const data = await person.save();
        console.log("Created Person:", data);

    } catch (err) {
        console.error(err);
    }
};

/* --------------------------------------------------
   CREATE MANY PEOPLE
---------------------------------------------------*/
const createManyPeople = async () => {
    try {
        const arrayOfPeople = [
            { name: "Mary", age: 22, favoriteFoods: ["Pizza"] },
            { name: "John", age: 30, favoriteFoods: ["Burger"] },
            { name: "Anna", age: 19, favoriteFoods: ["Burrito"] },
            { name: "Mike", age: 35, favoriteFoods: ["Burrito", "Rice"] }
        ];

        const data = await Person.create(arrayOfPeople);
        console.log("Many People Created:", data);

    } catch (err) {
        console.error(err);
    }
};

/* --------------------------------------------------
   FIND BY NAME
---------------------------------------------------*/
const findByName = async (name) => {
    try {
        const data = await Person.find({ name });
        console.log("Found by name:", data);
    } catch (err) {
        console.error(err);
    }
};

/* --------------------------------------------------
   FIND ONE BY FAVORITE FOOD
---------------------------------------------------*/
const findOneByFood = async (food) => {
    try {
        const data = await Person.findOne({ favoriteFoods: food });
        console.log("Found one by food:", data);
    } catch (err) {
        console.error(err);
    }
};

/* --------------------------------------------------
   FIND BY ID
---------------------------------------------------*/
const findById = async (personId) => {
    try {
        const data = await Person.findById(personId);
        console.log("Found by ID:", data);
    } catch (err) {
        console.error(err);
    }
};

/* --------------------------------------------------
   CLASSIC UPDATE (find → edit → save)
---------------------------------------------------*/
const updateFavoriteFoods = async (personId) => {
    try {
        const person = await Person.findById(personId);

        person.favoriteFoods.push("Hamburger");

        const updated = await person.save();
        console.log("Updated Person:", updated);

    } catch (err) {
        console.error(err);
    }
};

/* --------------------------------------------------
   FIND ONE AND UPDATE
---------------------------------------------------*/
const updateAgeByName = async (name) => {
    try {
        const data = await Person.findOneAndUpdate(
            { name },
            { age: 20 },
            { new: true }
        );

        console.log("Updated Age:", data);

    } catch (err) {
        console.error(err);
    }
};

/* --------------------------------------------------
   DELETE BY ID
---------------------------------------------------*/
const deleteById = async (personId) => {
    try {
        const data = await Person.findByIdAndRemove(personId);
        console.log("Deleted:", data);
    } catch (err) {
        console.error(err);
    }
};

/* --------------------------------------------------
   DELETE MANY
---------------------------------------------------*/
const deleteMary = async () => {
    try {
        const data = await Person.deleteMany({ name: "Mary" });
        console.log("Deleted Mary records:", data);
    } catch (err) {
        console.error(err);
    }
};

/* --------------------------------------------------
   COMPLEX QUERY CHAIN
---------------------------------------------------*/
const complexQuery = async () => {
    try {
        const data = await Person.find({ favoriteFoods: "Burrito" })
            .sort({ name: 1 })
            .limit(2)
            .select("-age")
            .exec();

        console.log("Complex Query Result:", data);

    } catch (err) {
        console.error(err);
    }
};

/* --------------------------------------------------
   RUN TESTS HERE (uncomment what you need)
---------------------------------------------------*/

// createPerson();
// createManyPeople();
// findByName("Mary");
// findOneByFood("Burrito");
// findById("PUT_ID_HERE");
// updateFavoriteFoods("PUT_ID_HERE");
// updateAgeByName("Mary");
// deleteById("PUT_ID_HERE");
// deleteMary();
// complexQuery();