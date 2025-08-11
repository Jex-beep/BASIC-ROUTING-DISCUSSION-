import path from 'path';
import { fileURLToPath } from 'url';
import express from 'express';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.static('public'));

// Page routes
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/pages/home.html');
});

app.get('/studentForm', (req, res) => {
    res.sendFile(__dirname + '/pages/studentForm.html');
});

app.get('/adminForm', (req, res) => {
    res.sendFile(__dirname + '/pages/adminForm.html');
});

// API routes
app.get('/getStudent', (req, res) => {
    const { studentID, firstName, lastName, section } = req.query;
    const response = { studentID, firstName, lastName, section };
    console.log("Student Response:", response);
    res.send(`Received Student Data: ${JSON.stringify(response)}`);
});

app.get('/getAdmin', (req, res) => {
    const { adminID, firstName, lastName, department } = req.query;
    const response = { adminID, firstName, lastName, department };
    console.log("Admin Response:", response);
    res.send(`Received Admin Data: ${JSON.stringify(response)}`);
});

const server = app.listen(5000, () => {
    console.log(`Server running at http://localhost:5000`);
});
