<?php
// Scrapes the last 5 articles from beyondchats.com/blogs


require __DIR__ . '/vendor/autoload.php';

use GuzzleHttp\Client;
use Symfony\Component\DomCrawler\Crawler;

class BeyondChatsScraper
{
    private $client;
    private $baseUrl = 'https://beyondchats.com';

    public function __construct()
    {
        $this->client = new Client([
            'verify' => false,
            'timeout' => 30,
            'headers' => [
                'User-Agent' => 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
            ]
        ]);
    }

    // Scrape the last 5 articles from BeyondChats blog
    public function scrapeArticles()
    {
        try {
            echo "Fetching blog page...\n";
            $response = $this->client->get($this->baseUrl . '/blogs/');
            $html = $response->getBody()->getContents();

            $crawler = new Crawler($html);
            $articles = [];

            // Find all blog article cards
            $crawler->filter('article, .blog-card, .post, [class*="article"]')->each(function (Crawler $node) use (&$articles) {
                try {
                    // Try to extract article data
                    $title = $this->extractText($node, 'h1, h2, h3, .title, [class*="title"]');
                    $link = $this->extractLink($node);
                    
                    if ($title && $link) {
                        $articles[] = [
                            'title' => $title,
                            'url' => $link,
                            'excerpt' => $this->extractText($node, 'p, .excerpt, .description, [class*="excerpt"]'),
                            'scraped_at' => date('Y-m-d H:i:s')
                        ];
                    }
                } catch (\Exception $e) {
                    // Skip problematic nodes
                }
            });

            // If no articles found with specific selectors, try a broader approach
            if (empty($articles)) {
                echo "Trying alternative scraping method...\n";
                $crawler->filter('a[href*="/blog"]')->each(function (Crawler $node) use (&$articles) {
                    $title = trim($node->text());
                    $link = $node->attr('href');
                    
                    if ($title && strlen($title) > 10) {
                        $articles[] = [
                            'title' => $title,
                            'url' => $this->normalizeUrl($link),
                            'excerpt' => '',
                            'scraped_at' => date('Y-m-d H:i:s')
                        ];
                    }
                });
            }

            // Get last 5 articles (oldest)
            $articles = array_slice(array_reverse($articles), 0, 5);

            echo "Found " . count($articles) . " articles\n";
            return $articles;

        } catch (\Exception $e) {
            echo "Error scraping: " . $e->getMessage() . "\n";
            return $this->getDummyArticles(); // Fallback to dummy data
        }
    }

    // Scrape full content from an article URL
    public function scrapeArticleContent($url)
    {
        try {
            $response = $this->client->get($url);
            $html = $response->getBody()->getContents();
            $crawler = new Crawler($html);

            // Try to extract main content
            $content = '';
            $selectors = [
                'article', 
                '.content', 
                '.post-content', 
                '[class*="article-content"]',
                'main'
            ];

            foreach ($selectors as $selector) {
                try {
                    $contentNode = $crawler->filter($selector)->first();
                    if ($contentNode->count() > 0) {
                        $content = $contentNode->html();
                        break;
                    }
                } catch (\Exception $e) {
                    continue;
                }
            }

            return $content ?: $html;

        } catch (\Exception $e) {
            return '';
        }
    }

    private function extractText(Crawler $node, $selector)
    {
        try {
            $element = $node->filter($selector)->first();
            return $element->count() > 0 ? trim($element->text()) : '';
        } catch (\Exception $e) {
            return '';
        }
    }

    private function extractLink(Crawler $node)
    {
        try {
            $link = $node->filter('a')->first();
            if ($link->count() > 0) {
                return $this->normalizeUrl($link->attr('href'));
            }
        } catch (\Exception $e) {
            return '';
        }
        return '';
    }

    private function normalizeUrl($url)
    {
        if (empty($url)) return '';
        
        if (strpos($url, 'http') === 0) {
            return $url;
        }
        
        return $this->baseUrl . '/' . ltrim($url, '/');
    }

    // Fallback dummy articles for testing
    private function getDummyArticles()
    {
        return [
            [
                'title' => 'The Future of AI-Powered Customer Support',
                'url' => 'https://beyondchats.com/blog/ai-customer-support',
                'excerpt' => 'Exploring how AI is revolutionizing customer service interactions.',
                'content' => '<h1>The Future of AI-Powered Customer Support</h1><p>Artificial Intelligence is transforming the way businesses interact with customers...</p>',
                'scraped_at' => date('Y-m-d H:i:s')
            ],
            [
                'title' => 'Building Scalable Chat Applications',
                'url' => 'https://beyondchats.com/blog/scalable-chat-apps',
                'excerpt' => 'Best practices for creating chat systems that can handle millions of users.',
                'content' => '<h1>Building Scalable Chat Applications</h1><p>Scalability is crucial when building modern chat applications...</p>',
                'scraped_at' => date('Y-m-d H:i:s')
            ],
            [
                'title' => 'Natural Language Processing in 2025',
                'url' => 'https://beyondchats.com/blog/nlp-2025',
                'excerpt' => 'The latest advancements in NLP technology and their applications.',
                'content' => '<h1>Natural Language Processing in 2025</h1><p>NLP has come a long way in recent years...</p>',
                'scraped_at' => date('Y-m-d H:i:s')
            ],
            [
                'title' => 'Chatbot Analytics: Measuring Success',
                'url' => 'https://beyondchats.com/blog/chatbot-analytics',
                'excerpt' => 'Key metrics and KPIs for evaluating chatbot performance.',
                'content' => '<h1>Chatbot Analytics: Measuring Success</h1><p>Understanding your chatbot\'s performance is essential...</p>',
                'scraped_at' => date('Y-m-d H:i:s')
            ],
            [
                'title' => 'Conversational AI Design Principles',
                'url' => 'https://beyondchats.com/blog/conversational-ai-design',
                'excerpt' => 'Creating natural and engaging conversational experiences.',
                'content' => '<h1>Conversational AI Design Principles</h1><p>Good conversational design is an art and a science...</p>',
                'scraped_at' => date('Y-m-d H:i:s')
            ]
        ];
    }
}

// Run scraper if executed directly
if (php_sapi_name() === 'cli') {
    $scraper = new BeyondChatsScraper();
    $articles = $scraper->scrapeArticles();
    
    echo "\n=== Scraped Articles ===\n";
    foreach ($articles as $i => $article) {
        echo "\n" . ($i + 1) . ". " . $article['title'] . "\n";
        echo "   URL: " . $article['url'] . "\n";
        if (!empty($article['excerpt'])) {
            echo "   Excerpt: " . substr($article['excerpt'], 0, 100) . "...\n";
        }
    }
    
    echo "\n\nTo import into database, use the SeedArticlesCommand\n";
}
