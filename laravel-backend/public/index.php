<?php

// Router for Article API
 


require_once __DIR__ . '/vendor/autoload.php';
require_once __DIR__ . '/app/Models/Article.php';
require_once __DIR__ . '/app/Controllers/ArticleController.php';
require_once __DIR__ . '/config/database.php';

use App\Controllers\ArticleController;
use App\Models\Article;

// Set up database connection
Article::setPdo($pdo);

// Handle CORS preflight
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    header('Access-Control-Allow-Origin: *');
    header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
    header('Access-Control-Allow-Headers: Content-Type, Authorization');
    http_response_code(200);
    exit;
}

// Parse request
$requestUri = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
$requestMethod = $_SERVER['REQUEST_METHOD'];

// Remove base path if present
$basePath = '/api';
if (strpos($requestUri, $basePath) === 0) {
    $requestUri = substr($requestUri, strlen($basePath));
}

// Route the request
$controller = new ArticleController();

// Match routes
if (preg_match('/^\/articles$/', $requestUri)) {
    switch ($requestMethod) {
        case 'GET':
            $controller->index();
            break;
        case 'POST':
            $controller->store();
            break;
        default:
            http_response_code(405);
            echo json_encode(['error' => 'Method not allowed']);
    }
} elseif (preg_match('/^\/articles\/latest$/', $requestUri)) {
    if ($requestMethod === 'GET') {
        $controller->latest();
    } else {
        http_response_code(405);
        echo json_encode(['error' => 'Method not allowed']);
    }
} elseif (preg_match('/^\/articles\/(\d+)$/', $requestUri, $matches)) {
    $id = $matches[1];
    switch ($requestMethod) {
        case 'GET':
            $controller->show($id);
            break;
        case 'PUT':
            $controller->update($id);
            break;
        case 'DELETE':
            $controller->destroy($id);
            break;
        default:
            http_response_code(405);
            echo json_encode(['error' => 'Method not allowed']);
    }
} else {
    // Not found
    http_response_code(404);
    header('Content-Type: application/json');
    echo json_encode([
        'success' => false,
        'error' => 'Route not found',
        'available_routes' => [
            'GET /api/articles' => 'Get all articles',
            'GET /api/articles/latest' => 'Get latest original article',
            'GET /api/articles/{id}' => 'Get single article',
            'POST /api/articles' => 'Create article',
            'PUT /api/articles/{id}' => 'Update article',
            'DELETE /api/articles/{id}' => 'Delete article'
        ]
    ]);
}
