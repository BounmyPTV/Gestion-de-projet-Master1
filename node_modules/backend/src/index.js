const path = require("path");
require("dotenv").config({ path: path.resolve(__dirname, "../.env") });

const express = require("express");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const db = require("./db");
const { verifyToken, verifyAdmin } = require("./middleware/auth");

const app = express();
const PORT = process.env.PORT || 3001;
const JWT_SECRET = process.env.JWT_SECRET || "cefisi_super_secret_key_2026";

app.use(cors({ origin: process.env.FRONTEND_URL || "http://localhost:5173" }));
app.use(express.json({ limit: "5mb" }));

// Création automatique du compte admin au démarrage
async function initDefaultAdmin() {
  try {
    const [rows] = await db.query("SELECT COUNT(*) AS count FROM users");
    if (rows[0].count === 0) {
      const hashedPassword = await bcrypt.hash("admin123", 10);
      await db.query("INSERT INTO users (email, password) VALUES (?, ?)", [
        "admin@cefisi.com",
        hashedPassword,
      ]);
      console.log("Compte admin créé : admin@cefisi.com / admin123");
    } else {
      console.log("Connexion MySQL OK - Compte admin déjà existant");
    }
  } catch (err) {
    console.error("Erreur MySQL au démarrage :", err.code || err.message);
  }
}

// 1. Route de test
app.get("/api/test", (req, res) => {
  res.json({ message: "API CEFISI OK" });
});
// 1b. Inscription d'un nouvel utilisateur
app.post("/api/auth/register", async (req, res) => {
  const { prenom, nom, email, motDePasse } = req.body;

  if (!prenom || !nom || !email || !motDePasse) {
    return res.status(400).json({ erreur: "Tous les champs sont obligatoires." });
  }

  if (motDePasse.length < 8) {
    return res.status(400).json({ erreur: "Le mot de passe doit contenir au moins 8 caractères." });
  }

  try {
    // Vérifier si l'e-mail est déjà utilisé
    const [existing] = await db.query("SELECT id FROM users WHERE email = ?", [email]);
    if (existing.length > 0) {
      return res.status(409).json({ erreur: "Cette adresse e-mail est déjà associée à un compte." });
    }

    const hashedPassword = await bcrypt.hash(motDePasse, 10);

    await db.query(
      "INSERT INTO users (prenom, nom, email, password, role) VALUES (?, ?, ?, ?, 'user')",
      [prenom.trim(), nom.trim(), email.trim().toLowerCase(), hashedPassword]
    );

    res.status(201).json({ message: "Compte créé avec succès !" });
  } catch (err) {
    console.error("Erreur inscription :", err);
    res.status(500).json({ erreur: "Erreur serveur lors de la création du compte." });
  }
});
// 2. Connexion Administrateur
app.post("/api/auth/login", async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ erreur: "Email et mot de passe requis" });
  }

  try {
    const [users] = await db.query("SELECT * FROM users WHERE email = ?", [email]);
    if (users.length === 0) {
      return res.status(401).json({ erreur: "Identifiants incorrects" });
    }

    const user = users[0];
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ erreur: "Identifiants incorrects" });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      JWT_SECRET,
      { expiresIn: "8h" }
    );

    await db.query("UPDATE users SET last_login = NOW() WHERE id = ?", [user.id]);

    res.json({
      token,
      email: user.email,
      prenom: user.prenom,
      role: user.role,
    });
  } catch (err) {
    console.error("Erreur login :", err);
    res.status(500).json({ erreur: err.code || err.message || "Erreur serveur" });
  }
});

// 3. Récupérer toutes les pages
app.get("/api/pages", async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT id, slug, menu_title, banner_title, subtitle, duration, created_at FROM pages ORDER BY id ASC"
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ erreur: err.code || err.message });
  }
});

// 4. Récupérer une page par slug
app.get("/api/pages/:slug", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM pages WHERE slug = ?", [
      req.params.slug,
    ]);
    if (rows.length === 0) {
      return res.status(404).json({ erreur: "Page introuvable" });
    }

    const page = rows[0];
    page.content = JSON.parse(page.content_json);
    delete page.content_json;

    res.json(page);
  } catch (err) {
    res.status(500).json({ erreur: err.code || err.message });
  }
});

// 5. Créer une page (Admin)
app.post("/api/pages", verifyAdmin, async (req, res) => {
  const {
    slug,
    menu_title,
    banner_title,
    subtitle,
    rncp_info,
    duration,
    session_title,
    session_details,
    content,
  } = req.body;

  if (!slug || !menu_title || !banner_title || !subtitle) {
    return res.status(400).json({ erreur: "Champs obligatoires manquants" });
  }

  const cleanSlug = slug
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

  try {
    const [result] = await db.query(
      `INSERT INTO pages 
      (slug, menu_title, banner_title, subtitle, rncp_info, duration, session_title, session_details, content_json) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        cleanSlug,
        menu_title,
        banner_title,
        subtitle,
        rncp_info || "",
        duration || "",
        session_title || "",
        session_details || "",
        JSON.stringify(content || {}),
      ]
    );

    res.status(201).json({
      message: "Page créée avec succès",
      id: result.insertId,
      slug: cleanSlug,
    });
  } catch (err) {
    if (err.code === "ER_DUP_ENTRY") {
      return res.status(409).json({ erreur: "Ce slug d'URL existe déjà" });
    }
    res.status(500).json({ erreur: err.code || err.message });
  }
});

// 6. Modifier une page (Admin)
app.put("/api/pages/:id", verifyAdmin, async (req, res) => {
  const {
    menu_title,
    banner_title,
    subtitle,
    rncp_info,
    duration,
    session_title,
    session_details,
    content,
  } = req.body;

  try {
    await db.query(
      `UPDATE pages SET 
        menu_title = ?, 
        banner_title = ?, 
        subtitle = ?, 
        rncp_info = ?, 
        duration = ?, 
        session_title = ?, 
        session_details = ?, 
        content_json = ? 
      WHERE id = ?`,
      [
        menu_title,
        banner_title,
        subtitle,
        rncp_info || "",
        duration || "",
        session_title || "",
        session_details || "",
        JSON.stringify(content || {}),
        req.params.id,
      ]
    );

    res.json({ message: "Page mise à jour avec succès" });
  } catch (err) {
    res.status(500).json({ erreur: err.code || err.message });
  }
});

// 7. Supprimer une page (Admin)
app.delete("/api/pages/:id", verifyAdmin, async (req, res) => {
  try {
    await db.query("DELETE FROM pages WHERE id = ?", [req.params.id]);
    res.json({ message: "Page supprimée" });
  } catch (err) {
    res.status(500).json({ erreur: err.code || err.message });
  }
});

app.listen(PORT, async () => {
  console.log(`API CEFISI démarrée sur http://localhost:${PORT}`);
  await initDefaultAdmin();
});


// 8. Espace personnel étudiant (Lecture seule : ressources + notes de l'étudiant connecté)
app.get("/api/etudiant/espace", verifyToken, async (req, res) => {
  try {
    const [ressources] = await db.query(
      "SELECT id, titre, description, lien_fichier, formation, created_at FROM ressources ORDER BY created_at DESC"
    );
    const [notes] = await db.query(
      "SELECT id, matiere, note, commentaire, created_at FROM notes WHERE user_id = ? ORDER BY created_at DESC",
      [req.user.id]
    );

    res.json({
      etudiant: {
        id: req.user.id,
        email: req.user.email,
        role: req.user.role,
      },
      ressources,
      notes,
    });
  } catch (err) {
    res.status(500).json({ erreur: "Erreur lors du chargement de l'espace étudiant" });
  }
});