const bcrypt = require("bcryptjs");
const pool = require("../config/database");
const { generateToken } = require("../config/auth");

//Inscription
exports.register = async (req, res) => {
    const { email, password } = req.body;

    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        const [result] = await pool.execute(
            "INSERT INTO users (email, password) VALUES (?,?)",
            [email, hashedPassword]
        );

        const token = generateToken(result.insertId);
        res.status(201).json({ token, userId: result.insertId});
    }   

    catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Connexion
exports.login = async (req, res) => {
    const { email, password } = req.body;

    try {
        const [users] = await pool.execute("SELECT * FROM users WHERE email = ?", [email]);
        if (!users.length) return res.status(400).json({ error: "Identifiants invalides" });

        const user = users[0];
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ error: "Mot de passe incorrect" });

        const token = generateToken(user.id);
        res.json({ token, userId: user.id });
    }

    catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// User Profile
exports.getProfile = async (req, res) => {
    try {
        const [users] = await pool.execute("SELECT id, email FROM users WHERE id = ?", [req.userId]);
        if (!users.length) return res.status(404).json({ error: "Utilisateur non trouvé" });

        res.json(users[0]);
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
};

//Update profile
exports.updateProfile = async (req, res) => {
    const { email } = req.body;

    try {
        await pool.execute("UPDATE users SET email = ? WHERE id = ?", [email, req.userId]);
        res.json({ message: "Profil update" });
    }
    catch (error) { 
        res.status(500).json({ error: error.message });
    }
};