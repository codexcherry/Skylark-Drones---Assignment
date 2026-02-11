import axios from 'axios';

export class AIService {
  constructor(apiKey) {
    this.apiKey = apiKey;
    this.apiUrl = 'https://openrouter.ai/api/v1/chat/completions';
    this.model = 'stepfun/step-3.5-flash:free'; // StepFun Step 3.5 Flash - fast and free
  }

  async analyzeQuery(userQuery, dealsData, workOrdersData) {
    // Optimize: Send only summary statistics to reduce token usage
    const systemPrompt = `You are a BI assistant. Answer concisely.

DEALS: ${dealsData.items.length} total
Columns: ${dealsData.columns.map(c => c.title).slice(0, 10).join(', ')}
Sample: ${JSON.stringify(dealsData.items.slice(0, 2))}

WORK ORDERS: ${workOrdersData.items.length} total  
Columns: ${workOrdersData.columns.map(c => c.title).slice(0, 10).join(', ')}
Sample: ${JSON.stringify(workOrdersData.items.slice(0, 2))}

Question: ${userQuery}

Answer briefly with key insights only.`;

    console.log('Calling OpenRouter API...');
    
    try {
      const response = await axios.post(
        this.apiUrl,
        {
          model: this.model,
          messages: [
            {
              role: 'user',
              content: systemPrompt
            }
          ],
          max_tokens: 1024,
          temperature: 0.7
        },
        {
          headers: {
            'Authorization': `Bearer ${this.apiKey}`,
            'Content-Type': 'application/json',
            'HTTP-Referer': 'http://localhost:3001',
            'X-Title': 'Monday.com BI Agent'
          },
          timeout: 30000
        }
      );

      console.log('✅ OpenRouter API response received');
      return response.data.choices[0].message.content;
    } catch (error) {
      console.error('OpenRouter API Error:', error.response?.data || error.message);
      throw new Error('Failed to generate AI response');
    }
  }

  async clarifyQuery(userQuery) {
    const prompt = `Query: "${userQuery}". Is this clear for BI analysis? Reply "CLEAR" or suggest 1-2 questions.`;

    try {
      const response = await axios.post(
        this.apiUrl,
        {
          model: this.model,
          messages: [
            {
              role: 'user',
              content: prompt
            }
          ],
          max_tokens: 256,
          temperature: 0.7
        },
        {
          headers: {
            'Authorization': `Bearer ${this.apiKey}`,
            'Content-Type': 'application/json',
            'HTTP-Referer': 'http://localhost:3001',
            'X-Title': 'Monday.com BI Agent'
          },
          timeout: 15000
        }
      );

      const text = response.data.choices[0].message.content;
      
      return {
        needsClarification: !text.includes('CLEAR'),
        suggestions: text.includes('CLEAR') ? [] : text.split('\n').filter(l => l.trim()),
      };
    } catch (error) {
      console.error('OpenRouter API Error:', error.response?.data || error.message);
      return { needsClarification: false, suggestions: [] };
    }
  }
}
