const express = require('express');
const app = express();
const port = process.env.PORT || 3000;
app.use(express.static("frontend"));
const user = [{
    "id": 1,
    "name": "Jane Doe",
    "image": "jane.png",
    "gender": "Female",
}, {
    "id": 2,
    "name": "John Doe",
    "image": "john.png",
    "gender": "Male",
}]
app.get('/api/user', (req, res) => {
    res.status(200).json(user);
});
app.listen(port, function() => {
    console.log(`Server is running on port :http://localhost:${port}`);
});
