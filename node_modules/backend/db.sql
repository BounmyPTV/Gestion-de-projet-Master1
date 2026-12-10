CREATE DATABASE IF NOT EXISTS cefisi_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE cefisi_db;

-- 1. Table des utilisateurs (Administrateurs et Étudiants)
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  prenom VARCHAR(100) NULL,
  nom VARCHAR(100) NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role ENUM('user', 'admin') NOT NULL DEFAULT 'user',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  last_login DATETIME NULL DEFAULT NULL
);

-- 2. Table des pages de formation dynamiques
CREATE TABLE IF NOT EXISTS pages (
  id INT AUTO_INCREMENT PRIMARY KEY,
  slug VARCHAR(100) NOT NULL UNIQUE,
  menu_title VARCHAR(100) NOT NULL,
  banner_title VARCHAR(255) NOT NULL,
  subtitle VARCHAR(255) NOT NULL,
  rncp_info VARCHAR(255),
  duration VARCHAR(100),
  session_title VARCHAR(255),
  session_details TEXT,
  content_json LONGTEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. Table des ressources pédagogiques (lecture seule pour les étudiants)
CREATE TABLE IF NOT EXISTS ressources (
  id INT AUTO_INCREMENT PRIMARY KEY,
  titre VARCHAR(255) NOT NULL,
  description TEXT,
  lien_fichier VARCHAR(255),
  formation VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 4. Table des notes des étudiants (lecture seule pour les étudiants)
CREATE TABLE IF NOT EXISTS notes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  matiere VARCHAR(150) NOT NULL,
  note DECIMAL(4,2) NOT NULL,
  commentaire VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- ============================================================================
-- DONNÉES INITIALES (Comptes Admin / Étudiant + Ressources + Notes)
-- ============================================================================

-- Comptes par défaut (Mot de passe : admin123 pour les deux comptes)
INSERT IGNORE INTO users (id, prenom, nom, email, password, role) VALUES
(1, 'Admin', 'CEFISI', 'admin@cefisi.com', '$2b$10$8K1p/a0dL1LXMIgoEDFrwOfMQ1.gK/e.5Q0o9wH8J1yJ8P4kL5F2e', 'admin'),
(2, 'Étudiant', 'MOA', 'etudiant@cefisi.com', '$2b$10$8K1p/a0dL1LXMIgoEDFrwOfMQ1.gK/e.5Q0o9wH8J1yJ8P4kL5F2e', 'user');

-- 3 ressources pédagogiques de la formation MOA (lecture seule pour l'étudiant)
INSERT IGNORE INTO ressources (id, titre, description, lien_fichier, formation) VALUES
(
  1,
  'Cours 1 - Fondamentaux de la gestion de projet MOA',
  'Rôle du chef de projet MOA, cycle en V, méthodes Agiles et gouvernance d''un projet SI.',
  'https://www.cefisi.fr/cours/moa-module1-gestion-projet.pdf',
  'MOA'
),
(
  2,
  'Cours 2 - Rédaction du Cahier des Charges Fonctionnel',
  'Recueil des besoins métiers, modélisation des processus (BPMN) et formalisation des spécifications.',
  'https://www.cefisi.fr/cours/moa-module2-cahier-des-charges.pdf',
  'MOA'
),
(
  3,
  'Cours 3 - Stratégie de recette et conduite du changement',
  'Élaboration du cahier de recette, suivi des anomalies, tests utilisateurs et accompagnement au déploiement.',
  'https://www.cefisi.fr/cours/moa-module3-recette-deploiement.pdf',
  'MOA'
);

-- Notes attribuées à l'étudiant de démonstration (user_id = 2)
INSERT IGNORE INTO notes (id, user_id, matiere, note, commentaire) VALUES
(1, 2, 'Gestion de projet MOA', 16.50, 'Très bon dossier d''analyse'),
(2, 2, 'Cahier des charges et modélisation BPMN', 15.00, 'Spécifications claires et structurées');