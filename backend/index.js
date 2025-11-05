const express = require("express");
const app = express();
const port = 3000; // this should be in the .env file /!\

app.get("/", (req, res) => {
    res.send("Hello World!");
});

app.get("/name/:name", (req, res) => {
    const name = req.params.name;
    res.setHeader('Content-type', 'text/html')
    res.send(`Hello ${name}!`);
});

app.get("/date", (req, res) => {
    const currentDate = new Date();
    res.setHeader('Content-type', 'json/html')
    res.send(`${currentDate}`);
})

app.listen(port, () => {
    console.log(`Example app listening at http://localhost:${port}`);
});