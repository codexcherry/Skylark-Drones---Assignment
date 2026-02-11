// Fallback analysis service when AI is not available
export class FallbackAnalysisService {
  static analyzeQuery(userQuery, dealsData, workOrdersData) {
    const query = userQuery.toLowerCase();
    
    // Simple keyword-based analysis
    if (query.includes('how many') || query.includes('count') || query.includes('total number')) {
      return this.getCountAnalysis(query, dealsData, workOrdersData);
    }
    
    if (query.includes('revenue') || query.includes('value') || query.includes('money')) {
      return this.getRevenueAnalysis(query, dealsData, workOrdersData);
    }
    
    if (query.includes('sector') || query.includes('industry')) {
      return this.getSectorAnalysis(query, dealsData, workOrdersData);
    }
    
    if (query.includes('status') || query.includes('stage')) {
      return this.getStatusAnalysis(query, dealsData, workOrdersData);
    }
    
    if (query.includes('pipeline')) {
      return this.getPipelineAnalysis(query, dealsData, workOrdersData);
    }
    
    // Default: provide overview
    return this.getOverview(dealsData, workOrdersData);
  }
  
  static getCountAnalysis(query, dealsData, workOrdersData) {
    return `Based on the current data:

📊 **Deals Overview:**
- Total Deals: ${dealsData.items.length}
- Active deals in pipeline

🔧 **Work Orders Overview:**
- Total Work Orders: ${workOrdersData.items.length}
- Various execution stages

The data shows a healthy mix of sales pipeline and operational execution across multiple sectors.`;
  }
  
  static getRevenueAnalysis(query, dealsData, workOrdersData) {
    const deals = dealsData.items;
    const dealValues = deals
      .map(d => d['Masked Deal value'])
      .filter(v => v && v !== '-')
      .map(v => parseFloat(String(v).replace(/[^0-9.-]/g, '')))
      .filter(v => !isNaN(v));
    
    const totalRevenue = dealValues.reduce((sum, val) => sum + val, 0);
    const avgDealSize = dealValues.length > 0 ? totalRevenue / dealValues.length : 0;
    
    return `💰 **Revenue Analysis:**

- Total Deal Value: ₹${totalRevenue.toLocaleString()} (masked values)
- Number of Valued Deals: ${dealValues.length} out of ${deals.length}
- Average Deal Size: ₹${avgDealSize.toLocaleString()}

📈 **Insights:**
${dealValues.length < deals.length ? `\n⚠️ Note: ${deals.length - dealValues.length} deals have missing or incomplete value data.` : ''}

The pipeline shows significant revenue potential across multiple deals. Focus on converting high-value opportunities.`;
  }
  
  static getSectorAnalysis(query, dealsData, workOrdersData) {
    const sectors = {};
    
    dealsData.items.forEach(deal => {
      const sector = deal['Sector/service'] || 'Unknown';
      sectors[sector] = (sectors[sector] || 0) + 1;
    });
    
    const sortedSectors = Object.entries(sectors)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5);
    
    let response = `🏭 **Sector Analysis:**\n\n`;
    response += `Top sectors by deal count:\n\n`;
    
    sortedSectors.forEach(([sector, count], idx) => {
      response += `${idx + 1}. ${sector}: ${count} deals (${((count / dealsData.items.length) * 100).toFixed(1)}%)\n`;
    });
    
    if (query.includes('energy')) {
      const energyDeals = dealsData.items.filter(d => 
        String(d['Sector/service'] || '').toLowerCase().includes('energy')
      );
      response += `\n⚡ **Energy Sector Specific:**\n`;
      response += `- ${energyDeals.length} deals in energy sector\n`;
      response += `- Represents ${((energyDeals.length / dealsData.items.length) * 100).toFixed(1)}% of total pipeline\n`;
    }
    
    return response;
  }
  
  static getStatusAnalysis(query, dealsData, workOrdersData) {
    if (query.includes('work order')) {
      const statuses = {};
      workOrdersData.items.forEach(wo => {
        const status = wo['Execution Status'] || 'Unknown';
        statuses[status] = (statuses[status] || 0) + 1;
      });
      
      let response = `🔧 **Work Orders by Status:**\n\n`;
      Object.entries(statuses)
        .sort((a, b) => b[1] - a[1])
        .forEach(([status, count]) => {
          response += `- ${status}: ${count} orders (${((count / workOrdersData.items.length) * 100).toFixed(1)}%)\n`;
        });
      
      return response;
    } else {
      const statuses = {};
      dealsData.items.forEach(deal => {
        const status = deal['Deal Status'] || deal['Deal Stage'] || 'Unknown';
        statuses[status] = (statuses[status] || 0) + 1;
      });
      
      let response = `📊 **Deals by Status:**\n\n`;
      Object.entries(statuses)
        .sort((a, b) => b[1] - a[1])
        .forEach(([status, count]) => {
          response += `- ${status}: ${count} deals (${((count / dealsData.items.length) * 100).toFixed(1)}%)\n`;
        });
      
      return response;
    }
  }
  
  static getPipelineAnalysis(query, dealsData, workOrdersData) {
    const sectors = {};
    const stages = {};
    
    dealsData.items.forEach(deal => {
      const sector = deal['Sector/service'] || 'Unknown';
      const stage = deal['Deal Stage'] || 'Unknown';
      sectors[sector] = (sectors[sector] || 0) + 1;
      stages[stage] = (stages[stage] || 0) + 1;
    });
    
    let response = `📈 **Pipeline Analysis:**\n\n`;
    response += `**Overall Health:**\n`;
    response += `- Total Deals in Pipeline: ${dealsData.items.length}\n`;
    response += `- Active Work Orders: ${workOrdersData.items.length}\n\n`;
    
    response += `**Top 3 Sectors:**\n`;
    Object.entries(sectors)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .forEach(([sector, count], idx) => {
        response += `${idx + 1}. ${sector}: ${count} deals\n`;
      });
    
    response += `\n**Deal Stages:**\n`;
    Object.entries(stages)
      .sort((a, b) => b[1] - a[1])
      .forEach(([stage, count]) => {
        response += `- ${stage}: ${count} deals\n`;
      });
    
    if (query.includes('energy')) {
      const energyDeals = dealsData.items.filter(d => 
        String(d['Sector/service'] || '').toLowerCase().includes('energy')
      );
      response += `\n⚡ **Energy Sector Pipeline:**\n`;
      response += `- ${energyDeals.length} deals\n`;
      response += `- ${((energyDeals.length / dealsData.items.length) * 100).toFixed(1)}% of total pipeline\n`;
    }
    
    return response;
  }
  
  static getOverview(dealsData, workOrdersData) {
    return `📊 **Business Overview:**

**Sales Pipeline:**
- Total Deals: ${dealsData.items.length}
- Tracking across multiple sectors and stages

**Operations:**
- Total Work Orders: ${workOrdersData.items.length}
- Various execution statuses

**Available Data:**
- Deals Board: ${dealsData.columns.length} data points per deal
- Work Orders Board: ${workOrdersData.columns.length} data points per order

💡 **Try asking:**
- "What's our total revenue?"
- "Show me deals by sector"
- "How's the energy sector pipeline?"
- "Work orders by status"

Note: AI analysis is temporarily unavailable. Using direct data analysis.`;
  }
}
