import express from 'express';

const app = express();

app.get('/employee', (req, res) => {
    res.send('Employee endpoint');
});

app.get('/manager', (req, res) => {
    res.send('Manager endpoint');
});

app.post('/employee', (req, res) => {
    res.send('Create Employee');
});

app.post('/manager', (req, res) => {
    res.send('Create Manager');
});

app.patch('/employee', (req, res) => {
    res.send('Update Employee');
});

app.patch('/manager', (req, res) => {
    res.send('Update Manager');
});

app.delete('/employee', (req, res) => {
    res.send('Delete Employee');
});

app.delete('/manager', (req, res) => {
    res.send('Delete Manager');
});

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});


