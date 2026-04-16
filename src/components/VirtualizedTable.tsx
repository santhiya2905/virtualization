import React, { useState, useEffect } from "react";
import { List } from "react-window";
import { generateMockUsers, User } from "../services/dataService";
import "./VirtualizedTable.css";

const VIRTUAL_SCROLL_HEIGHT = 600;
const ROW_HEIGHT = 50;

const columnConfig = [
  { key: "serial", label: "#", width: 80 },
  { key: "firstName", label: "First Name", width: 150 },
  { key: "lastName", label: "Last Name", width: 150 },
  { key: "email", label: "Email", width: 280 },
  { key: "age", label: "Age", width: 100 },
  { key: "country", label: "Country", width: 130 },
  { key: "phone", label: "Phone", width: 150 },
  { key: "gender", label: "Gender", width: 80 },
];

const TOTAL_WIDTH = columnConfig.reduce((sum, col) => sum + col.width, 0);

interface RowProps {
  index: number;
  style: React.CSSProperties;
}

const RowComponent: React.FC<RowProps & { data: User[] }> = ({ index, style, data }) => {
  const row = data[index];
  if (!row) return null;

  return (
    <div className="table-row" style={style}>
      {columnConfig.map((col) => (
        <div
          key={col.key}
          className={`table-cell table-cell-${col.key}`}
          style={{ width: col.width }}
        >
          {col.key === "serial" ? (
            <strong>{index + 1}</strong>
          ) : (
            <span>{row[col.key as keyof User]}</span>
          )}
        </div>
      ))}
    </div>
  );
};

const VirtualizedTable: React.FC = () => {
  const [allRows, setAllRows] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Generate data 
  useEffect(() => {
    try {
      setIsLoading(true);
      const data = generateMockUsers(100000);
      setAllRows(data);
    } catch (error) {
      console.error("Error generating data:", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  return (
    <div className="virtualized-table-container">
      <div className="table-header">
        {columnConfig.map((col) => (
          <div
            key={col.key}
            className={`table-header-cell table-header-cell-${col.key}`}
            style={{ width: col.width }}
          >
            <strong>{col.label}</strong>
          </div>
        ))}
      </div>
      <div className="table-body">
        {isLoading ? (
          <div className="loading">Loading data...</div>
        ) : allRows.length === 0 ? (
          <div className="loading">No data available</div>
        ) : (
          <List
            defaultHeight={VIRTUAL_SCROLL_HEIGHT}
            rowCount={allRows.length}
            rowHeight={ROW_HEIGHT}
            rowComponent={(props) => (
              <RowComponent {...(props as RowProps)} data={allRows} />
            )}
            rowProps={{} as any}
            className="table-list"
            overscanCount={10}
          />
        )}
      </div>
    </div>
  );
};

export default VirtualizedTable;
