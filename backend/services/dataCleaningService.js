export class DataCleaningService {
  static cleanBoardData(boardData) {
    if (!boardData?.data?.boards?.[0]) {
      return { items: [], columns: [], boardName: 'Unknown' };
    }

    const board = boardData.data.boards[0];
    const columns = board.columns || [];
    const rawItems = board.items_page?.items || [];

    const cleanedItems = rawItems.map(item => {
      const cleanedItem = {
        id: item.id,
        name: item.name || 'Untitled',
      };

      item.column_values?.forEach(col => {
        const columnInfo = columns.find(c => c.id === col.id);
        const columnTitle = columnInfo?.title || col.id;
        
        cleanedItem[columnTitle] = this.cleanValue(col.text, col.value, columnInfo?.type);
      });

      return cleanedItem;
    });

    return {
      boardName: board.name,
      columns: columns.map(c => ({ id: c.id, title: c.title, type: c.type })),
      items: cleanedItems,
    };
  }

  static cleanValue(text, value, type) {
    // Handle null/empty values
    if (!text && !value) return null;
    if (text === '' || text === '-') return null;

    // Return text representation for most types
    return text || null;
  }

  static normalizeDate(dateStr) {
    if (!dateStr) return null;
    try {
      const date = new Date(dateStr);
      return isNaN(date.getTime()) ? null : date.toISOString();
    } catch {
      return null;
    }
  }

  static normalizeNumber(numStr) {
    if (!numStr) return null;
    const cleaned = String(numStr).replace(/[^0-9.-]/g, '');
    const num = parseFloat(cleaned);
    return isNaN(num) ? null : num;
  }

  static getDataQualityReport(items) {
    const totalItems = items.length;
    const fieldCompleteness = {};

    items.forEach(item => {
      Object.keys(item).forEach(key => {
        if (!fieldCompleteness[key]) {
          fieldCompleteness[key] = { filled: 0, empty: 0 };
        }
        if (item[key] !== null && item[key] !== undefined && item[key] !== '') {
          fieldCompleteness[key].filled++;
        } else {
          fieldCompleteness[key].empty++;
        }
      });
    });

    return {
      totalRecords: totalItems,
      fieldCompleteness: Object.entries(fieldCompleteness).map(([field, stats]) => ({
        field,
        completeness: ((stats.filled / totalItems) * 100).toFixed(1) + '%',
        filledCount: stats.filled,
        emptyCount: stats.empty,
      })),
    };
  }
}
