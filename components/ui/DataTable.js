'use client';
import { useState } from 'react';

export default function DataTable({ headers, data }) {
  const [sortColumn, setSortColumn] = useState(null);
  const [sortDirection, setSortDirection] = useState('asc');

  const handleSort = (column) => {
    const direction = sortColumn === column && sortDirection === 'asc' ? 'desc' : 'asc';
    setSortColumn(column);
    setSortDirection(direction);
    data.sort((a, b) => {
      const aValue = a[column.toLowerCase()] || '';
      const bValue = b[column.toLowerCase()] || '';
      return direction === 'asc' 
        ? aValue.localeCompare(bValue) 
        : bValue.localeCompare(aValue);
    });
  };

  return (
    <table className="table" style={{ width: '100%', borderCollapse: 'collapse' }}>
      <thead>
        <tr>
          {headers.map((header, index) => (
            <th
              key={index}
              onClick={() => header !== 'Actions' && handleSort(header)}
              style={{ cursor: header !== 'Actions' ? 'pointer' : 'default', background: 'var(--primary-blue)', color: 'var(--white)', padding: '1rem' }}
            >
              {header} {sortColumn === header && (sortDirection === 'asc' ? '↑' : '↓')}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((row, index) => (
          <tr key={index} style={{ transition: 'var(--transition)' }}>
            {Object.keys(row).map((key, i) => (
              key !== 'id' && (
                <td key={i} style={{ padding: '1rem', borderBottom: '1px solid #e5e7eb' }}>
                  {row[key]}
                </td>
              )
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}