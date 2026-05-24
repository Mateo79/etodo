// Backend/script/src/routes/user/delete.js
const express = require('express');
const router = express.Router();
const db = require('../../config/db');
const auth = require('../../middleware/auth');

router.delete('/user', auth, async (req, res) => {
  try {
    const [result] = await db.execute('DELETE FROM user WHERE id = ?', [req.user.id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ msg: "Not found" });
    }
    // Suppression réussie → frontend doit supprimer le token
    res.json({ msg: `Successfully deleted record number: ${req.user.id}` });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Internal server error" });
  }
});

module.exports = router;