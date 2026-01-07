-- Créer un compte admin
-- Email: admin@hotel.com
-- Mot de passe: admin123

-- D'abord, supprimez l'ancien admin s'il existe
DELETE FROM users WHERE email = 'admin@hotel.com';

-- Créez le nouveau compte admin
-- Le mot de passe 'admin123' sera hashé par bcrypt côté serveur lors de l'inscription
-- Donc on va créer un compte client d'abord, puis changer son rôle

-- OPTION 1: Créer via l'application puis exécuter cette requête
-- 1. Créez un compte avec email: admin@hotel.com et mot de passe: admin123
-- 2. Puis exécutez cette requête pour le rendre admin:
UPDATE users SET role = 'admin' WHERE email = 'admin@hotel.com';

-- OPTION 2: Insérer directement (mot de passe en clair - NON RECOMMANDÉ en production)
-- INSERT INTO users (name, email, password, role) VALUES 
-- ('Admin', 'admin@hotel.com', 'admin123', 'admin');
