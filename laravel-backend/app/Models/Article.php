<?php

namespace App\Models;

use PDO;

class Article
{
    private static $pdo;
    
    public static function setPdo(PDO $pdo)
    {
        self::$pdo = $pdo;
    }

    public static function all()
    {
        $stmt = self::$pdo->query("
            SELECT * FROM articles 
            ORDER BY created_at DESC
        ");
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    public static function find($id)
    {
        $stmt = self::$pdo->prepare("
            SELECT * FROM articles WHERE id = ?
        ");
        $stmt->execute([$id]);
        return $stmt->fetch(PDO::FETCH_ASSOC);
    }

    public static function create($data)
    {
        $stmt = self::$pdo->prepare("
            INSERT INTO articles (title, url, excerpt, content, original_article_id, references, is_updated, created_at, updated_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        ");
        
        $now = date('Y-m-d H:i:s');
        $stmt->execute([
            $data['title'],
            $data['url'] ?? null,
            $data['excerpt'] ?? null,
            $data['content'] ?? null,
            $data['original_article_id'] ?? null,
            $data['references'] ?? null,
            $data['is_updated'] ?? 0,
            $now,
            $now
        ]);
        
        return self::$pdo->lastInsertId();
    }

    public static function update($id, $data)
    {
        $fields = [];
        $values = [];
        
        foreach ($data as $key => $value) {
            if (in_array($key, ['title', 'url', 'excerpt', 'content', 'original_article_id', 'references', 'is_updated'])) {
                $fields[] = "$key = ?";
                $values[] = $value;
            }
        }
        
        $fields[] = "updated_at = ?";
        $values[] = date('Y-m-d H:i:s');
        $values[] = $id;
        
        $sql = "UPDATE articles SET " . implode(', ', $fields) . " WHERE id = ?";
        $stmt = self::$pdo->prepare($sql);
        return $stmt->execute($values);
    }

    public static function delete($id)
    {
        $stmt = self::$pdo->prepare("DELETE FROM articles WHERE id = ?");
        return $stmt->execute([$id]);
    }

    public static function latest()
    {
        $stmt = self::$pdo->query("
            SELECT * FROM articles 
            WHERE is_updated = 0 OR is_updated IS NULL
            ORDER BY created_at DESC 
            LIMIT 1
        ");
        return $stmt->fetch(PDO::FETCH_ASSOC);
    }
}
