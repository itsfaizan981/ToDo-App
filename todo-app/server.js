const express = require("express");
const cors = require("cors");
const app = express();
const port = 3000;
app.use(cors());
app.use(express.json());
app.use(express.static("public"));
let todos = [];
let idCounter = 1;
app.get("/todos", (req, res) => {
    res.json(todos);
});
app.post("/todos", (req, res) => {
    const newTodo = {
        id: idCounter++,
        text: req.body.text,
    };
    todos.push(newTodo);
    res.json(newTodo);
});
app.put("/todos/:id", (req, res) => {
    const todoId = parseInt(req.params.id);
    const todo = todos.find(t => t.id === todoId);
    if (todo) {
        todo.text = req.body.text;
        res.json(todo);
    } else {
        res.status(404).json({ message: "Task not found" });
    }
});
app.delete("/todos/:id", (req, res) => {
    todos = todos.filter(t => t.id !== parseInt(req.params.id));
    res.json({ message: "Task deleted" });
});
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});