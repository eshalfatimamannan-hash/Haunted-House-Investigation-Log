-- Paranormal Investigation Database Schema
-- Simple 4-table design with basic joins

-- Create database
CREATE DATABASE IF NOT EXISTS paranormal_investigation;
USE paranormal_investigation;

-- Table 1: Locations in the haunted house
CREATE TABLE locations (
    location_id INT PRIMARY KEY AUTO_INCREMENT,
    location_name VARCHAR(100) NOT NULL,
    description TEXT
);

-- Table 2: Witnesses who reported events
CREATE TABLE witnesses (
    witness_id INT PRIMARY KEY AUTO_INCREMENT,
    witness_name VARCHAR(100) NOT NULL,
    contact_info VARCHAR(255),
    reliability_rating INT CHECK (reliability_rating >= 1 AND reliability_rating <= 10)
);

-- Table 3: Categories of paranormal events
CREATE TABLE categories (
    category_id INT PRIMARY KEY AUTO_INCREMENT,
    category_name VARCHAR(50) NOT NULL,
    description TEXT
);

-- Table 4: Main paranormal events table
CREATE TABLE events (
    event_id INT PRIMARY KEY AUTO_INCREMENT,
    event_date DATE NOT NULL,
    event_time TIME NOT NULL,
    location_id INT,
    witness_id INT,
    category_id INT,
    scariness_rating INT NOT NULL CHECK (scariness_rating >= 1 AND scariness_rating <= 10),
    event_description TEXT NOT NULL,
    possible_explanation VARCHAR(50) DEFAULT 'Unknown',
    
    FOREIGN KEY (location_id) REFERENCES locations(location_id),
    FOREIGN KEY (witness_id) REFERENCES witnesses(witness_id),
    FOREIGN KEY (category_id) REFERENCES categories(category_id)
);

-- Insert sample data into tables
INSERT INTO locations (location_name, description) VALUES
('Living Room', 'Main gathering area'),
('Kitchen', 'Food preparation area'),
('Bedroom 1', 'Master bedroom'),
('Bedroom 2', 'Guest bedroom'),
('Bathroom', 'Main bathroom'),
('Basement', 'Underground area'),
('Attic', 'Upper storage area'),
('Hallway', 'Connecting corridor'),
('Staircase', 'Steps between floors'),
('Other', 'Other locations');

INSERT INTO categories (category_name, description) VALUES
('Apparition', 'Ghost sightings'),
('Sound', 'Unexplained sounds'),
('Movement', 'Object movement'),
('Temperature', 'Temperature changes'),
('Electronic', 'Electronic interference'),
('Touch', 'Physical contact'),
('Other', 'Other phenomena');

INSERT INTO witnesses (witness_name, contact_info, reliability_rating) VALUES
('John Smith', 'john@email.com', 8),
('Sarah Johnson', 'sarah@email.com', 9),
('Mike Davis', 'mike@email.com', 7),
('Emily Brown', 'emily@email.com', 8),
('David Wilson', 'david@email.com', 6),
('Lisa Garcia', 'lisa@email.com', 9),
('Robert Miller', 'robert@email.com', 7),
('Jennifer Taylor', 'jennifer@email.com', 8),
('Michael Anderson', 'michael@email.com', 5),
('Amanda White', 'amanda@email.com', 9);

-- Basic JOIN queries for analysis

-- Query 1: Get all events with location and category names
SELECT 
    e.event_id,
    e.event_date,
    e.event_time,
    l.location_name,
    c.category_name,
    w.witness_name,
    e.scariness_rating,
    e.event_description
FROM events e
JOIN locations l ON e.location_id = l.location_id
JOIN categories c ON e.category_id = c.category_id
JOIN witnesses w ON e.witness_id = w.witness_id
ORDER BY e.event_date DESC;

-- Query 2: Count events by location
SELECT 
    l.location_name,
    COUNT(e.event_id) as event_count,
    AVG(e.scariness_rating) as avg_scariness
FROM locations l
LEFT JOIN events e ON l.location_id = e.location_id
GROUP BY l.location_id, l.location_name
ORDER BY event_count DESC;

-- Query 3: Count events by category
SELECT 
    c.category_name,
    COUNT(e.event_id) as event_count,
    AVG(e.scariness_rating) as avg_scariness
FROM categories c
LEFT JOIN events e ON c.category_id = e.category_id
GROUP BY c.category_id, c.category_name
ORDER BY event_count DESC;

-- Query 4: Most active witnesses
SELECT 
    w.witness_name,
    COUNT(e.event_id) as events_reported,
    w.reliability_rating
FROM witnesses w
LEFT JOIN events e ON w.witness_id = e.witness_id
GROUP BY w.witness_id, w.witness_name, w.reliability_rating
ORDER BY events_reported DESC;

-- Sample event data
INSERT INTO events (event_date, event_time, location_id, witness_id, category_id, scariness_rating, event_description, possible_explanation) VALUES
('2024-01-15', '23:30:00', 1, 1, 1, 8, 'Saw a translucent figure walking across the room', 'Paranormal'),
('2024-01-16', '02:15:00', 2, 2, 2, 6, 'Heard footsteps and cabinet doors opening', 'Unknown'),
('2024-01-17', '01:45:00', 6, 3, 4, 9, 'Sudden drop in temperature by 20 degrees', 'Paranormal');