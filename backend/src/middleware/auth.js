const jwt = require("jsonwebtoken");

function verifyAdmin(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ erreur: "Accès refusé : token manquant" });
  }

  const token = authHeader.split(" ")[1];
  try {
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET || "cefisi_super_secret_key_2026"
    );
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(403).json({ erreur: "Token invalide ou expiré" });
  }
}

module.exports = verifyAdmin;