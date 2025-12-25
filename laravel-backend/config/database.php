<?php

// Database Configuration
// Uses SQLite for simplicity

$dbPath = __DIR__ . '/../database/database.sqlite';
$dbDir = dirname($dbPath);

// Create database directory if it doesn't exist
if (!is_dir($dbDir)) {
    mkdir($dbDir, 0755, true);
}

// Create database connection
try {
    $pdo = new PDO('sqlite:' . $dbPath);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    $pdo->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);
    
    // Initialize schema if database is new
    if (filesize($dbPath) === 0 || !file_exists($dbPath)) {
        $schema = file_get_contents(__DIR__ . '/../database/schema.sql');
        $pdo->exec($schema);
        echo "Database initialized successfully\n";
    }
} catch (PDOException $e) {
    die("Database connection failed: " . $e->getMessage());
}

return $pdo;
