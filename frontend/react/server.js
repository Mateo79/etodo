const express = require("express");
const app = express();
const cors = require("cors");

// Middleware pour lire le JSON envoyé par le front
app.use(express.json());

// Route de test
app.get("/", (req, res) => {
    res.send("Lèche mon cul nathan !");
});

// Démarrage du serveur
app.listen(3000, () => {
    console.log("Serveur démarré sur http://localhost:3000");
});
app.use(cors());
