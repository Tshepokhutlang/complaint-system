const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
// const bodyParser = require('body-parser'); ❌ not needed

const app = express();

// Middleware
app.use(cors());
app.use(express.json()); // ✅ use built-in instead of bodyParser
app.use(express.urlencoded({ extended: true })); // ✅ moved up

// Connect MongoDB
mongoose.connect('')
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

const ComplaintSchema = new mongoose.Schema({
    name: String,
    email: String,
    type: String,
    message: String,
    status: { type: String, default: "Pending" },
    date: { type: Date, default: Date.now }
});

const Complaint = mongoose.model('Complaint', ComplaintSchema);

app.post('/api/complaints', async (req, res) => {
    try {
        const complaint = new Complaint(req.body);
        await complaint.save();
        res.json({ message: "Complaint submitted" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get('/api/complaints', async (req, res) => {
    try {
        const complaints = await Complaint.find().sort({ date: -1 });
        res.json(complaints);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get('/', (req, res) => {
  res.sendFile(__dirname + '/public/index.html');
});



app.put('/api/complaints/:id', async (req, res) => {
    try {
        await Complaint.findByIdAndUpdate(req.params.id, req.body);
        res.json({ message: "Updated" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.use(express.static('public'));

app.post('/submit', (req, res) => {
  console.log(req.body);
  res.send('Complaint received');
});

// Start server
app.listen(3000, () => console.log("Server running on port 3000"));