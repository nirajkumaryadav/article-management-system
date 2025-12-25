const axios = require('axios');
const GoogleSearchScraper = require('./googleScraper');
const ArticleRewriter = require('./articleRewriter');
require('dotenv').config();

class ArticleUpdatePipeline {
    constructor(config = {}) {
        this.laravelApiUrl = config.laravelApiUrl || process.env.LARAVEL_API_URL || 'http://localhost:8000/api';
        this.openaiApiKey = config.openaiApiKey || process.env.OPENAI_API_KEY;
        
        this.googleScraper = new GoogleSearchScraper();
        this.articleRewriter = new ArticleRewriter(this.openaiApiKey);
    }

    // Main execution flow
     
    async run() {
        console.log('╔════════════════════════════════════════════════════════╗');
        console.log('║   BeyondChats Article Update Pipeline - Phase 2       ║');
        console.log('╚════════════════════════════════════════════════════════╝\n');

        try {
            // Step 1: Fetch latest article from Laravel API
            const originalArticle = await this.fetchLatestArticle();
            
            if (!originalArticle) {
                console.error('❌ No articles found. Please run the Laravel seeder first.');
                return;
            }

            console.log(`\n📰 Original Article: "${originalArticle.title}"`);

            // Step 2: Search Google for the article title
            const searchResults = await this.googleScraper.searchGoogle(originalArticle.title, 2);

            if (searchResults.length === 0) {
                console.error('❌ No search results found.');
                return;
            }

            // Step 3: Scrape content from top 2 results
            console.log('\n📚 Scraping reference articles...');
            const referenceArticles = [];
            
            for (const result of searchResults) {
                if (result.isFallback) {
                    // Use fallback content for demo
                    referenceArticles.push(
                        this.googleScraper.getFallbackContent(result.url, originalArticle.title)
                    );
                } else {
                    const content = await this.googleScraper.scrapeArticleContent(result.url);
                    referenceArticles.push(content);
                }
            }

            // Step 4: Rewrite article using LLM
            let rewrittenContent = await this.articleRewriter.rewriteArticle(
                originalArticle,
                referenceArticles
            );

            // Step 5: Add references
            const referenceUrls = referenceArticles.map(r => ({ url: r.url, title: r.title }));
            rewrittenContent = this.articleRewriter.addReferences(rewrittenContent, referenceUrls);

            // Step 6: Publish updated article
            const newArticle = await this.publishUpdatedArticle(
                originalArticle,
                rewrittenContent,
                referenceUrls
            );

            console.log('\n✅ Article update pipeline completed successfully!');
            console.log(`\n📊 Results:`);
            console.log(`   Original Article ID: ${originalArticle.id}`);
            console.log(`   Updated Article ID: ${newArticle.id}`);
            console.log(`   References: ${referenceUrls.length} sources`);
            console.log(`\n🌐 View the updated article at:`);
            console.log(`   ${this.laravelApiUrl}/articles/${newArticle.id}`);

        } catch (error) {
            console.error('\n❌ Error in article update pipeline:', error.message);
            console.error(error.stack);
        }
    }

    /**
     * Fetch the latest article from Laravel API
     */
    async fetchLatestArticle() {
        try {
            console.log(`📡 Fetching latest article from: ${this.laravelApiUrl}/articles/latest`);
            
            const response = await axios.get(`${this.laravelApiUrl}/articles/latest`);
            
            if (response.data.success && response.data.data) {
                console.log('  ✓ Article fetched successfully');
                return response.data.data;
            }
            
            return null;
        } catch (error) {
            console.error(`  ✗ Error fetching article: ${error.message}`);
            
            // Fallback: Try to get all articles and pick the first one
            try {
                const response = await axios.get(`${this.laravelApiUrl}/articles`);
                if (response.data.success && response.data.data && response.data.data.length > 0) {
                    console.log('  ℹ️  Using first available article as fallback');
                    return response.data.data[0];
                }
            } catch (fallbackError) {
                console.error('  ✗ Fallback also failed:', fallbackError.message);
            }
            
            return null;
        }
    }

    // Publish updated article to Laravel API
    
    async publishUpdatedArticle(originalArticle, newContent, references) {
        try {
            console.log('\n📤 Publishing updated article...');

            const payload = {
                title: originalArticle.title + ' (Updated)',
                content: newContent,
                excerpt: 'This article has been updated based on top-ranking content from Google.',
                original_article_id: originalArticle.id,
                references: JSON.stringify(references),
                is_updated: 1,
                url: originalArticle.url
            };

            const response = await axios.post(`${this.laravelApiUrl}/articles`, payload, {
                headers: {
                    'Content-Type': 'application/json'
                }
            });

            if (response.data.success) {
                console.log('  ✓ Article published successfully');
                return response.data.data;
            }

            throw new Error('Failed to publish article');
        } catch (error) {
            console.error(`  ✗ Error publishing article: ${error.message}`);
            throw error;
        }
    }
}

// Run if executed directly
if (require.main === module) {
    const pipeline = new ArticleUpdatePipeline();
    pipeline.run().catch(console.error);
}

module.exports = ArticleUpdatePipeline;
