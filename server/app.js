// Express server setup for Chatty Wednesday
const express = require('express');
const path = require('path');
const app = express();

// Serve static files from /code
app.use(express.static(path.join(__dirname, '../code')));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../code/index.html'));
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
