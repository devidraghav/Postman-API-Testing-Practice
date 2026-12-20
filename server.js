const express = require('express');
const fs = require('fs');
const users = require("./MOCK_DATA.json");
const app = express();
const PORT = 8000;

app.use(express.urlencoded({ extended: true }));

app.get('/api/users', (req, res) => {
    return res.json(users);
});

// Endpoint to serve an HTML page with a list of users

app.get('/users', (req, res) => {
    const html = `
         <ul>
            ${users.map(user => `<li>${user.first_name} ${user.last_name}</li>`).join('')}
         </ul>
    `;
    res.send(html);
});

// Endpoint to serve an HTML page with a form to add a new user

app.get('/api/users/:id', (req, res) => {
    const userId = parseInt(req.params.id);
    const user = users.find(u => u.id === userId);
    if (!user) {
        return res.status(404).json({ error: 'User not found' });
    }
    return res.json(user);
});

// Endpoint to serve an HTML page with a form to add a new user

app.post('/api/users', (req, res) => {
    const newUser = { ...req.body, id: users.length + 1 };
    users.push(newUser);
    fs.writeFileSync('./MOCK_DATA.json', JSON.stringify(users, null, 2));
    return res.status(201).json({ status: 'User added successfully', id: newUser.id });
});

// Endpoint to serve an HTML page with a form to update an existing user

app.delete('/api/users/:id', (req, res) => {
    const userId = parseInt(req.params.id);
    const userIndex = users.findIndex(u => u.id === userId);
    if (userIndex === -1) {
        return res.status(404).json({ error: 'User not found' });
    }
    users.splice(userIndex, 1);
    fs.writeFileSync('./MOCK_DATA.json', JSON.stringify(users, null, 2));
    return res.json({ status: 'User deleted successfully' });
});

// Endpoint to serve an HTML page with a form to update an existing user

app.put('/api/users/:id', (req, res) => {
    const userId = parseInt(req.params.id);
    const userIndex = users.findIndex(u => u.id === userId);
    if (userIndex === -1) {
        return res.status(404).json({ error: 'User not found' });
    }
    users[userIndex] = { ...users[userIndex], ...req.body };
    fs.writeFileSync('./MOCK_DATA.json', JSON.stringify(users, null, 2));
    return res.json({ status: 'User updated successfully' });
});


app.patch('/api/users/:id', (req, res) => {
    const userId = parseInt(req.params.id);
    const userIndex = users.findIndex(u => u.id === userId);
    if (userIndex === -1) {
        return res.status(404).json({ error: 'User not found' });
    }
    users[userIndex] = { ...users[userIndex], ...req.body };
    fs.writeFileSync('./MOCK_DATA.json', JSON.stringify(users, null, 2));
    return res.json({ status: 'User updated successfully' });
});


app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});