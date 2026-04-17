const express = require('express');
const cors = require('cors');
const path = require('path');
const routes = require('./routes');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Serve static audio files from outputs
app.use('/audio', express.static(path.join(__dirname, '../outputs')));

// Routes
app.use('/api', routes);

app.listen(PORT, () => {
    console.log(`NyayaVoice Backend running on http://localhost:${PORT}`);
});
