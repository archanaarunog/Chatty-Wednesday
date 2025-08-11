const express = require('express');
const path = require('path');
const app = express();

app.use(express.static(path.join(__dirname, '../code')));

app.use(express.json());

app.post('/api/group', (req, res) =>{
    const {groupName, groupPassword} = req.body;
    res.json({message: `Joined Group:  ${groupName}`});
})
const PORT = process.env.PORT || 3010;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});


