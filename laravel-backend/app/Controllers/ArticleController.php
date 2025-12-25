<?php

namespace App\Controllers;

use App\Models\Article;

class ArticleController
{
    // Get all articles
    public function index()
    {
        try {
            $articles = Article::all();
            return $this->jsonResponse([
                'success' => true,
                'data' => $articles,
                'count' => count($articles)
            ]);
        } catch (\Exception $e) {
            return $this->jsonResponse([
                'success' => false,
                'error' => $e->getMessage()
            ], 500);
        }
    }

    // Get a single article
    public function show($id)
    {
        try {
            $article = Article::find($id);
            
            if (!$article) {
                return $this->jsonResponse([
                    'success' => false,
                    'error' => 'Article not found'
                ], 404);
            }
            
            return $this->jsonResponse([
                'success' => true,
                'data' => $article
            ]);
        } catch (\Exception $e) {
            return $this->jsonResponse([
                'success' => false,
                'error' => $e->getMessage()
            ], 500);
        }
    }

    // Create a new article
    public function store()
    {
        try {
            $data = $this->getRequestData();
            
            // Validation
            if (empty($data['title'])) {
                return $this->jsonResponse([
                    'success' => false,
                    'error' => 'Title is required'
                ], 422);
            }
            
            $id = Article::create($data);
            $article = Article::find($id);
            
            return $this->jsonResponse([
                'success' => true,
                'data' => $article,
                'message' => 'Article created successfully'
            ], 201);
        } catch (\Exception $e) {
            return $this->jsonResponse([
                'success' => false,
                'error' => $e->getMessage()
            ], 500);
        }
    }

    // Update an article
    public function update($id)
    {
        try {
            $article = Article::find($id);
            
            if (!$article) {
                return $this->jsonResponse([
                    'success' => false,
                    'error' => 'Article not found'
                ], 404);
            }
            
            $data = $this->getRequestData();
            Article::update($id, $data);
            $updatedArticle = Article::find($id);
            
            return $this->jsonResponse([
                'success' => true,
                'data' => $updatedArticle,
                'message' => 'Article updated successfully'
            ]);
        } catch (\Exception $e) {
            return $this->jsonResponse([
                'success' => false,
                'error' => $e->getMessage()
            ], 500);
        }
    }

    // Delete an article
    public function destroy($id)
    {
        try {
            $article = Article::find($id);
            
            if (!$article) {
                return $this->jsonResponse([
                    'success' => false,
                    'error' => 'Article not found'
                ], 404);
            }
            
            Article::delete($id);
            
            return $this->jsonResponse([
                'success' => true,
                'message' => 'Article deleted successfully'
            ]);
        } catch (\Exception $e) {
            return $this->jsonResponse([
                'success' => false,
                'error' => $e->getMessage()
            ], 500);
        }
    }

    // Get the latest original article
    public function latest()
    {
        try {
            $article = Article::latest();
            
            if (!$article) {
                return $this->jsonResponse([
                    'success' => false,
                    'error' => 'No articles found'
                ], 404);
            }
            
            return $this->jsonResponse([
                'success' => true,
                'data' => $article
            ]);
        } catch (\Exception $e) {
            return $this->jsonResponse([
                'success' => false,
                'error' => $e->getMessage()
            ], 500);
        }
    }

    private function getRequestData()
    {
        $input = file_get_contents('php://input');
        return json_decode($input, true) ?? [];
    }

    private function jsonResponse($data, $status = 200)
    {
        http_response_code($status);
        header('Content-Type: application/json');
        header('Access-Control-Allow-Origin: *');
        header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
        header('Access-Control-Allow-Headers: Content-Type, Authorization');
        echo json_encode($data);
        exit;
    }
}
