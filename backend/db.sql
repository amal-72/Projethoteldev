CREATE DATABASE IF NOT EXISTS hotel_db;
USE hotel_db;

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100),
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role ENUM('client', 'admin') DEFAULT 'client',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS rooms (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  capacity INT NOT NULL,
  description TEXT,
  imageUrl VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS reservations (
  id INT AUTO_INCREMENT PRIMARY KEY,
  userId INT,
  roomId INT,
  startDate DATETIME,
  endDate DATETIME,
  status ENUM('confirmed', 'cancelled') DEFAULT 'confirmed',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (userId) REFERENCES users(id),
  FOREIGN KEY (roomId) REFERENCES rooms(id)
);

-- Données de test (Optionnel)
INSERT INTO rooms (name, price, capacity, description, imageUrl) VALUES 
('Suite Luxe', 200.00, 2, 'Vue magnifique sur la mer', 'https://www.hotel-fourseas.com/wp-content/uploads/2019/07/Four-Seasons-Hotel-George-V-Paris-Royal-Monceau-Suite-Living-Room.jpg'),
('Chambre Standard', 80.00, 2, 'Confortable et abordable', 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1c/8a/e0/b9/bellagio-las-vegas.jpg?w=700&h=-1&s=1');

-- Admin user (password: admin123) - Hash would normally be required but for simple prototype we store plain or you run register
-- For this prototype server, we will use plain text check OR simple hash if implemented.
-- LET'S ASSUME REGISTER CREATES HASHED PASSWORDS. 
