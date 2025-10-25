const express = require('express'); // import express
const app = express(); // create an app instance

// middleware: functions.
app.use(express.json()); // tells express to automatically parse JSON bodies

// in memory "database"
let todos = [];

// route: GET /todos
app.get('/todos', (req, res) => {
    res.json(todos);
});

app.post('/todos', (req, res) => {
    todos.push(req.body);   // body is a todo object
    res.sendStatus(201);
});

app.listen(3000, () => console.log('Server running on port 3000'))



