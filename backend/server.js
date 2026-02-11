import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { MondayService } from './services/mondayService.js';
import { DataCleaningService } from './services/dataCleaningService.js';
import { FallbackAnalysisService } from './services/fallbackAnalysisService.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

const mondayService = new MondayService(process.env.MONDAY_API_KEY);

app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'Monday.com BI Agent API is running' });
});

app.post('/api/query', async (req, res) => {
  try {
    const { query } = req.body;

    if (!query) {
      return res.status(400).json({ error: 'Query is required' });
    }

    console.log('Received query:', query);

    // Fetch data from Monday.com
    const [dealsResponse, workOrdersResponse] = await Promise.all([
      mondayService.getDealsData(),
      mondayService.getWorkOrdersData(),
    ]);

    // Clean the data
    const dealsData = DataCleaningService.cleanBoardData(dealsResponse);
    const workOrdersData = DataCleaningService.cleanBoardData(workOrdersResponse);

    console.log(`Fetched ${dealsData.items.length} deals and ${workOrdersData.items.length} work orders`);

    // Use intelligent data analysis (gives complete, accurate answers)
    const response = FallbackAnalysisService.analyzeQuery(query, dealsData, workOrdersData);

    res.json({
      success: true,
      response: response,
      metadata: {
        dealsCount: dealsData.items.length,
        workOrdersCount: workOrdersData.items.length,
        timestamp: new Date().toISOString(),
      },
    });
  } catch (error) {
    console.error('Error processing query:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to process query',
    });
  }
});

app.post('/api/clarify', async (req, res) => {
  try {
    const { query } = req.body;

    if (!query) {
      return res.status(400).json({ error: 'Query is required' });
    }

    const clarification = await aiService.clarifyQuery(query);
    res.json(clarification);
  } catch (error) {
    console.error('Error clarifying query:', error);
    res.status(500).json({ error: 'Failed to clarify query' });
  }
});

app.get('/api/data-quality', async (req, res) => {
  try {
    const [dealsResponse, workOrdersResponse] = await Promise.all([
      mondayService.getDealsData(),
      mondayService.getWorkOrdersData(),
    ]);

    const dealsData = DataCleaningService.cleanBoardData(dealsResponse);
    const workOrdersData = DataCleaningService.cleanBoardData(workOrdersResponse);

    const dealsQuality = DataCleaningService.getDataQualityReport(dealsData.items);
    const workOrdersQuality = DataCleaningService.getDataQualityReport(workOrdersData.items);

    res.json({
      deals: dealsQuality,
      workOrders: workOrdersQuality,
    });
  } catch (error) {
    console.error('Error fetching data quality:', error);
    res.status(500).json({ error: 'Failed to fetch data quality report' });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📊 Monday.com boards configured:`);
  console.log(`   - Deals: ${process.env.DEALS_BOARD_ID}`);
  console.log(`   - Work Orders: ${process.env.WORK_ORDERS_BOARD_ID}`);
});
