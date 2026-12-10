const jwt = require("jsonwebtoken");

function verifyToken(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ erreur: "Accès refusé : veuillez vous connecter" });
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
    return res.status(403).json({ erreur: "Session expirée ou invalide" });
  }
}

function verifyAdmin(req, res, next) {
  verifyToken(req, res, () => {
    if (req.user.role !== "admin") {
      return res.status(403).json({ erreur: "Accès refusé : droits lecture seule uniquement" });
    }
    next();
  });
}

module.exports = { verifyToken, verifyAdmin };