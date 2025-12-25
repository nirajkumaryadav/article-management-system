const OpenAI = require('openai');

class ArticleRewriter {
    constructor(apiKey) {
        if (!apiKey) {
            console.warn('⚠️  No OpenAI API key provided. Using mock mode.');
            this.mockMode = true;
        } else {
            this.client = new OpenAI({ apiKey });
            this.mockMode = false;
        }
    }

    // Rewrite article using LLM based on reference articles

    async rewriteArticle(originalArticle, referenceArticles) {
        console.log('\n🤖 Rewriting article using LLM...');

        if (this.mockMode) {
            return this.mockRewrite(originalArticle, referenceArticles);
        }

        try {
            const prompt = this.buildPrompt(originalArticle, referenceArticles);

            const completion = await this.client.chat.completions.create({
                model: 'gpt-4-turbo-preview',
                messages: [
                    {
                        role: 'system',
                        content: 'You are an expert content writer who specializes in rewriting articles to match the style and formatting of top-ranking blog posts while maintaining the core message.'
                    },
                    {
                        role: 'user',
                        content: prompt
                    }
                ],
                temperature: 0.7,
                max_tokens: 3000
            });

            const rewrittenContent = completion.choices[0].message.content;

            console.log(`  ✓ Article rewritten successfully (${rewrittenContent.length} characters)`);

            return rewrittenContent;
        } catch (error) {
            console.error(`  ✗ Error rewriting article: ${error.message}`);
            return this.mockRewrite(originalArticle, referenceArticles);
        }
    }

    // Build prompt for LLM
    buildPrompt(originalArticle, referenceArticles) {
        let prompt = `I need you to rewrite the following article to match the style, formatting, and structure of the top-ranking articles I'll provide as references.

ORIGINAL ARTICLE:
Title: ${originalArticle.title}
Content:
${this.stripHtml(originalArticle.content).substring(0, 2000)}

REFERENCE ARTICLES (Top-ranking on Google):

`;

        referenceArticles.forEach((ref, index) => {
            prompt += `
Reference ${index + 1}:
Title: ${ref.title}
URL: ${ref.url}
Content Preview:
${this.stripHtml(ref.content).substring(0, 1500)}

---
`;
        });

        prompt += `

TASK:
1. Rewrite the ORIGINAL ARTICLE to match the style, tone, and formatting of the REFERENCE ARTICLES
2. Keep the core message and key points from the original article
3. Use similar heading structure and content organization as seen in the references
4. Make it SEO-friendly and engaging like the reference articles
5. Output should be in HTML format with proper headings (h1, h2, h3), paragraphs, lists, etc.
6. Do not include navigation elements, just the article content

Return ONLY the rewritten article content in HTML format, nothing else.`;

        return prompt;
    }

    // Strip HTML tags for text analysis
    stripHtml(html) {
        if (!html) return '';
        return html
            .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '')
            .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '')
            .replace(/<[^>]+>/g, ' ')
            .replace(/\s+/g, ' ')
            .trim();
    }

    // Mock rewrite for demonstration (when no API key available)
    mockRewrite(originalArticle, referenceArticles) {
        console.log('  ℹ️  Using mock rewrite (no API key provided)');

        const rewrittenContent = `
<article class="rewritten-article">
    <h1>${originalArticle.title} - Updated Version</h1>
    
    <p class="lead">This article has been rewritten to match the style and formatting of top-ranking articles on Google.</p>
    
    <h2>Introduction</h2>
    <p>In today's digital landscape, ${originalArticle.title.toLowerCase()} has become increasingly important. This updated version incorporates insights from industry-leading publications to provide you with the most comprehensive and up-to-date information.</p>
    
    <h2>Key Insights</h2>
    <p>Based on analysis of top-performing content, we've restructured this article to include:</p>
    <ul>
        <li>Clear, actionable takeaways</li>
        <li>Industry best practices and real-world examples</li>
        <li>SEO-optimized structure and formatting</li>
        <li>Enhanced readability and engagement</li>
    </ul>
    
    <h2>Core Content</h2>
    ${originalArticle.content ? originalArticle.content.substring(0, 1000) : '<p>Original content preserved and enhanced.</p>'}
    
    <h2>Best Practices</h2>
    <p>Following the patterns observed in top-ranking articles:</p>
    <ol>
        <li><strong>Focus on user intent:</strong> Provide exactly what readers are searching for</li>
        <li><strong>Use clear structure:</strong> Break content into scannable sections</li>
        <li><strong>Include examples:</strong> Make concepts concrete and relatable</li>
        <li><strong>Optimize for SEO:</strong> Use relevant keywords naturally</li>
    </ol>
    
    <h2>Conclusion</h2>
    <p>This updated version incorporates the winning strategies from top-ranking articles while maintaining the valuable insights from the original piece. The result is a more comprehensive, engaging, and search-optimized article.</p>
    
    <div class="next-steps">
        <h3>Next Steps</h3>
        <p>To get the most value from this information, consider implementing these recommendations in your own work.</p>
    </div>
</article>`;

        return rewrittenContent;
    }

    // Add references section to article
    addReferences(content, referenceArticles) {
        const referencesHtml = `
<hr>
<section class="references">
    <h2>References</h2>
    <p>This article was updated based on insights from the following top-ranking sources:</p>
    <ol>
        ${referenceArticles.map(ref => `
        <li>
            <a href="${ref.url}" target="_blank" rel="noopener noreferrer">
                ${ref.title || ref.url}
            </a>
        </li>
        `).join('')}
    </ol>
    <p><em>Last updated: ${new Date().toLocaleDateString()}</em></p>
</section>`;

        return content + referencesHtml;
    }
}

module.exports = ArticleRewriter;
