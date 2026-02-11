import { pipeline } from '@xenova/transformers';

export class LocalAIService {
  constructor() {
    this.generator = null;
    this.isInitialized = false;
  }

  async initialize() {
    if (this.isInitialized) return;
    
    console.log('🤖 Initializing local AI model...');
    try {
      // Use Flan-T5 - small, fast, and well-supported
      this.generator = await pipeline('text2text-generation', 'Xenova/flan-t5-small');
      this.isInitialized = true;
      console.log('✅ Local AI model ready');
    } catch (error) {
      console.error('❌ Failed to initialize AI model:', error.message);
      throw error;
    }
  }

  async analyzeQuery(userQuery, dealsData, workOrdersData) {
    if (!this.isInitialized) {
      await this.initialize();
    }

    // Create a simple, direct prompt for T5
    const prompt = `Answer this business question: ${userQuery}. We have ${dealsData.items.length} deals and ${workOrdersData.items.length} work orders.`;

    try {
      console.log('🤖 Generating AI response...');
      const result = await this.generator(prompt, {
        max_length: 150,
      });

      const response = result[0].generated_text;
      console.log('✅ AI response generated');
      
      // Enhance response with actual data
      return `${response}\n\n📊 Data: ${dealsData.items.length} deals, ${workOrdersData.items.length} work orders`;
    } catch (error) {
      console.error('❌ AI generation failed:', error.message);
      throw error;
    }
  }
}
