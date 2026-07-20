const express = require("express");
const fs = require("fs");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const FILE = "todos.json";

// Get Todos
app.get("/todos", (req, res) => {
    const data = fs.readFileSync(FILE);
    res.json(JSON.parse(data));
});

// Save Todo
app.post("/todos", (req, res) => {

    const todos = JSON.parse(fs.readFileSync(FILE));

    todos.push(req.body);

    fs.writeFileSync(FILE, JSON.stringify(todos, null, 2));

    res.json({ message: "Todo Saved" });

});

app.listen(5000, () => {
    console.log("Server Running at http://localhost:5000");
});