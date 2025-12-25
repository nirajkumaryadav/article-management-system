const axios = require('axios');
const cheerio = require('cheerio');

class GoogleSearchScraper {
    constructor() {
        this.headers = {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
        };
    }

    // Search Google and return top blog/article results
     
    async searchGoogle(query, numResults = 2) {
        try {
            console.log(`\n🔍 Searching Google for: "${query}"`);
            
            const searchUrl = `https://www.google.com/search?q=${encodeURIComponent(query)}&num=10`;
            
            const response = await axios.get(searchUrl, {
                headers: this.headers,
                timeout: 10000
            });

            const $ = cheerio.load(response.data);
            const results = [];

            // Extract search results
            $('div.g').each((index, element) => {
                if (results.length >= numResults) return false;

                const $element = $(element);
                const link = $element.find('a').first().attr('href');
                const title = $element.find('h3').first().text();

                if (link && title && this.isValidBlogUrl(link)) {
                    results.push({
                        title: title,
                        url: link
                    });
                    console.log(`  ✓ Found: ${title}`);
                    console.log(`    URL: ${link}`);
                }
            });

            // If Google blocks, return dummy results for demonstration
            if (results.length === 0) {
                console.log('  ⚠️  Google may be blocking automated requests. Using fallback method...');
                return this.getFallbackResults(query);
            }

            return results.slice(0, numResults);
        } catch (error) {
            console.error(`Error searching Google: ${error.message}`);
            return this.getFallbackResults(query);
        }
    }

    // Scrape article content from a URL
    async scrapeArticleContent(url) {
        try {
            console.log(`\n📄 Scraping content from: ${url}`);
            
            const response = await axios.get(url, {
                headers: this.headers,
                timeout: 15000
            });

            const $ = cheerio.load(response.data);

            // Remove unwanted elements
            $('script, style, nav, header, footer, aside, iframe, .ad, .advertisement').remove();

            // Try multiple content selectors
            const contentSelectors = [
                'article',
                '[class*="article-content"]',
                '[class*="post-content"]',
                '[class*="entry-content"]',
                'main',
                '.content',
                '#content'
            ];

            let content = '';
            let title = '';

            // Extract title
            title = $('h1').first().text().trim() || 
                    $('title').text().trim() ||
                    $('meta[property="og:title"]').attr('content') || '';

            // Extract content
            for (const selector of contentSelectors) {
                const $content = $(selector);
                if ($content.length > 0) {
                    content = $content.html();
                    break;
                }
            }

            // If no content found, try to get all paragraphs
            if (!content || content.length < 200) {
                content = $('p').map((i, el) => $(el).text()).get().join('\n\n');
            }

            // Clean up HTML
            const $cleaned = cheerio.load(content);
            $cleaned('script, style, nav, header, footer').remove();
            content = $cleaned.html() || $cleaned.text();

            console.log(`  ✓ Scraped ${content.length} characters`);

            return {
                url,
                title,
                content: content.substring(0, 10000) // Limit content size
            };
        } catch (error) {
            console.error(`  ✗ Error scraping ${url}: ${error.message}`);
            return {
                url,
                title: 'Unable to fetch',
                content: 'Content could not be retrieved from this URL.'
            };
        }
    }

    // Check if URL is a valid blog/article
    isValidBlogUrl(url) {
        if (!url || url.startsWith('#') || url.startsWith('javascript:')) {
            return false;
        }

        // Filter out non-article URLs
        const excludePatterns = [
            'youtube.com',
            'facebook.com',
            'twitter.com',
            'instagram.com',
            'linkedin.com/posts',
            'wikipedia.org',
            'google.com',
            '.pdf',
            '.jpg',
            '.png'
        ];

        return !excludePatterns.some(pattern => url.includes(pattern));
    }

    // Fallback results when Google blocks requests
    getFallbackResults(query) {
        console.log('  ℹ️  Using simulated search results for demonstration');
        
        // Return simulated results based on common AI/tech blogs
        return [
            {
                title: `Related Article about ${query} - TechBlog`,
                url: 'https://example.com/article-1',
                isFallback: true
            },
            {
                title: `${query}: Best Practices and Guide - DevDaily`,
                url: 'https://example.com/article-2',
                isFallback: true
            }
        ];
    }

    // Get fallback content for demonstration

    getFallbackContent(url, query) {
        return {
            url,
            title: `Sample Article about ${query}`,
            content: `
                <h1>Sample Article Content</h1>
                <p>This is simulated content that would normally be scraped from the web.</p>
                <p>In a production environment, this would contain the actual article content 
                from the scraped URL. The content would include formatting, headings, paragraphs, 
                and other HTML elements.</p>
                <h2>Key Points</h2>
                <ul>
                    <li>Main concept discussed in the article</li>
                    <li>Important implementation details</li>
                    <li>Best practices and recommendations</li>
                </ul>
                <p>This demonstrates how the LLM would receive reference content to rewrite 
                the original article.</p>
            `,
            isFallback: true
        };
    }
}

module.exports = GoogleSearchScraper;
