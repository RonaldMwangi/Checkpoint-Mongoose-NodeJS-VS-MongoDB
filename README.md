📚 Mongoose CRUD Checkpoint

This project demonstrates how to perform basic MongoDB CRUD operations using Mongoose in a Node.js environment. It covers schema creation, document manipulation, and advanced query chaining.

🚀 Features
MongoDB connection using Mongoose
Schema & Model creation
Create single and multiple documents
Read (find, findOne, findById)
Update (classic find → edit → save, and findOneAndUpdate)
Delete (findByIdAndRemove, deleteMany)
Advanced query chaining (sort, limit, select, exec)
🛠️ Technologies Used
Node.js
MongoDB
Mongoose
dotenv
📁 Project Structure
mongoose-checkpoint/
│
├── models/
│   └── Person.js
│
├── app.js
├── .env
└── package.json
⚙️ Installation
1. Clone the project
git clone <repo-url>
cd mongoose-checkpoint
2. Install dependencies
npm install
3. Create .env file
MONGO_URI="mongodb://127.0.0.1:27017/mongoose_checkpoint"
4. Run the project
node app.js
🧠 Data Model
Person Schema

Each person document contains:

name → String (required)
age → Number
favoriteFoods → Array of Strings
📌 CRUD Operations Covered
🟢 Create
Create one person
new Person({ name, age, favoriteFoods }).save()
Create many people
Person.create(arrayOfPeople)
🔵 Read
Find all by name
Person.find({ name })
Find one by favorite food
Person.findOne({ favoriteFoods: food })
Find by ID
Person.findById(personId)
🟡 Update
Classic update (find → edit → save)
person.favoriteFoods.push("Hamburger");
person.save();
Direct update
Person.findOneAndUpdate(
  { name },
  { age: 20 },
  { new: true }
)
🔴 Delete
Delete by ID
Person.findByIdAndRemove(personId)
Delete many
Person.deleteMany({ name: "Mary" })
⚡ Advanced Query
Person.find({ favoriteFoods: "Burrito" })
  .sort({ name: 1 })
  .limit(2)
  .select("-age")
  .exec();
🧪 How to Test

Inside app.js:

Uncomment the function you want to test
Run:
node app.js
Check results in the console
📚 Learning Outcomes

By completing this checkpoint, you will understand:

Mongoose schema design
MongoDB CRUD operations
Async/await with database operations
Query chaining techniques
Real-world backend structure
📌 Author
Ronald Mwangi
Built as part of a backend learning checkpoint using Node.js & MongoDB.