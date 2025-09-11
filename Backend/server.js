const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;


app.use(cors());
app.use(express.json());


mongoose.connect('mongodb+srv://Vikash1808:Vikash1303@freelancer-portfolio.vls426h.mongodb.net/', {
    // mongodb+srv://Vikash1808:Vikash1303@freelancer-portfolio.vls426h.mongodb.net/
    useNewUrlParser: true,
    useUnifiedTopology: true,
});

const connection = mongoose.connection;
connection.once('open', () => {
    console.log('MongoDB connection established successfully');
});


const portfolioSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    skills: {
        type: [String],
        required: true
    },
    githubLink: {
        type: String,
        required: true
    }
});

const Portfolio = mongoose.model('Portfolio', portfolioSchema);


app.get('/api/portfolios', async (req, res) => {
    try {
        const portfolios = await Portfolio.find();
        res.json(portfolios);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post("/api/portfolios", async (req, res) => {
    try {
        const { title, description, skills, githubLink } = req.body;
        const newPortfolio = new Portfolio({
            title,
            description,
            skills,
            githubLink
        });
        await newPortfolio.save();
        res.json({ message: 'Portfolio created successfully' });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

app.put('/api/portfolios/:id', async (req, res) => {
    try {
        const { title, description, skills, githubLink } = req.body;
        await Portfolio.findByIdAndUpdate(req.params.id, {
            title,
            description,
            skills,
            githubLink
        });
        res.json({ message: 'Portfolio updated successfully' });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

app.delete("/api/portfolios/:id", async (req,    res) => {
    try {
        await Portfolio.findByIdAndDelete(req.params.id);
        res.json({ message: 'Portfolio  will deleted   successfully' });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});


app.listen(PORT, () => {
    console.log(`Server is running on this port ${PORT}`);
});