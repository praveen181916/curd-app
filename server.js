const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Student = require('./models/student');

const app = express();
app.use(express.json());
app.use(cors());
app.use(express.static('public'));

mongoose.connect('mongodb://127.0.0.1:27017/crudApp')
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

/* CREATE */
app.post('/students', async (req, res) => {
    const student = new Student(req.body);
    await student.save();
    res.json(student);
});

/* READ */
app.get('/students', async (req, res) => {
    const students = await Student.find();
    res.json(students);
});

/* UPDATE */
app.put('/students/:id', async (req, res) => {
    const updated = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
});

/* DELETE */
app.delete('/students/:id', async (req, res) => {
    await Student.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted Successfully" });
});

app.listen(5000, () => console.log("Server running on port 5000"));
