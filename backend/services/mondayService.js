import axios from 'axios';

const MONDAY_API_URL = 'https://api.monday.com/v2';

export class MondayService {
  constructor(apiKey) {
    this.apiKey = apiKey;
  }

  async query(graphqlQuery) {
    try {
      const response = await axios.post(
        MONDAY_API_URL,
        { query: graphqlQuery },
        {
          headers: {
            'Authorization': this.apiKey,
            'Content-Type': 'application/json',
          },
        }
      );
      return response.data;
    } catch (error) {
      console.error('Monday.com API Error:', error.response?.data || error.message);
      throw new Error('Failed to fetch data from Monday.com');
    }
  }

  async getBoardData(boardId) {
    const query = `
      query {
        boards(ids: ${boardId}) {
          name
          columns {
            id
            title
            type
          }
          items_page(limit: 500) {
            items {
              id
              name
              column_values {
                id
                text
                value
              }
            }
          }
        }
      }
    `;
    return this.query(query);
  }

  async getDealsData() {
    return this.getBoardData(process.env.DEALS_BOARD_ID);
  }

  async getWorkOrdersData() {
    return this.getBoardData(process.env.WORK_ORDERS_BOARD_ID);
  }
}
