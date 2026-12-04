import { useState } from 'react';

const COLUMNS = [
  { key: 'id', label: 'Employee ID', sortable: true },
  { key: 'firstName', label: 'First Name', sortable: true },
  { key: 'lastName', label: 'Last Name', sortable: true },
  { key: 'email', label: 'Email', sortable: true },
  { key: 'gender', label: 'Gender', sortable: true },
  { key: 'age', label: 'Age', sortable: true },
  { key: 'phone', label: 'Phone', sortable: false },
  { key: 'department', label: 'Department', sortable: true },
];

function getVal(row, key) {
  if (key === 'department') return row.company?.department || '';
  return row[key] ?? '';
}

function DataTable({ data }) {
  const [sortKey, setSortKey] = useState('id');
  const [sortDir, setSortDir] = useState('asc');
  const [page, setPage] = useState(1);
  const [pageSize] = useState(10);
  const [columnFilters, setColumnFilters] = useState({});

  const handleSort = (key) => {
    if (sortKey === key) {
      setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
    setPage(1);
  };

  const handleColumnFilter = (key, value) => {
    setColumnFilters({ ...columnFilters, [key]: value });
    setPage(1);
  };

  const handleResetFilters = () => {
    setColumnFilters({});
    setPage(1);
  };

  let filtered = data.filter((row) => {
    return COLUMNS.every((col) => {
      const filter = columnFilters[col.key] || '';
      if (!filter) return true;
      return String(getVal(row, col.key)).toLowerCase().includes(filter.toLowerCase());
    });
  });

  const sorted = [...filtered].sort((a, b) => {
    const av = getVal(a, sortKey);
    const bv = getVal(b, sortKey);
    if (av < bv) return sortDir === 'asc' ? -1 : 1;
    if (av > bv) return sortDir === 'asc' ? 1 : -1;
    return 0;
  });

  const totalPages = Math.ceil(sorted.length / pageSize);
  const paged = sorted.slice((page - 1) * pageSize, page * pageSize);

  const hasActiveFilters = Object.values(columnFilters).some((v) => v);

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
        <span style={{ fontSize: '14px', color: '#666' }}>
          Showing {sorted.length} of {data.length} records
        </span>
        {hasActiveFilters && (
          <button onClick={handleResetFilters} style={{ padding: '6px 12px', cursor: 'pointer' }}>
            Reset Filters
          </button>
        )}
      </div>

      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
          <thead>
            <tr style={{ background: '#f5f5f5' }}>
              {COLUMNS.map((col) => (
                <th
                  key={col.key}
                  style={{ border: '1px solid #ddd', padding: '8px', textAlign: 'left', whiteSpace: 'nowrap' }}
                >
                  <div
                    style={{ cursor: col.sortable ? 'pointer' : 'default', userSelect: 'none' }}
                    onClick={() => col.sortable && handleSort(col.key)}
                  >
                    {col.label}
                    {col.sortable && sortKey === col.key && (sortDir === 'asc' ? ' ▲' : ' ▼')}
                    {col.sortable && sortKey !== col.key && ' ↕'}
                  </div>
                  <input
                    type="text"
                    placeholder={`Filter...`}
                    value={columnFilters[col.key] || ''}
                    onChange={(e) => handleColumnFilter(col.key, e.target.value)}
                    onClick={(e) => e.stopPropagation()}
                    style={{ marginTop: '4px', width: '100%', padding: '4px', fontSize: '12px', boxSizing: 'border-box' }}
                  />
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {paged.length === 0 ? (
              <tr>
                <td colSpan={COLUMNS.length} style={{ textAlign: 'center', padding: '20px', color: '#888' }}>
                  No records found
                </td>
              </tr>
            ) : (
              paged.map((row) => (
                <tr key={row.id} style={{ borderBottom: '1px solid #eee' }}>
                  {COLUMNS.map((col) => (
                    <td key={col.key} style={{ border: '1px solid #ddd', padding: '8px' }}>
                      {String(getVal(row, col.key))}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginTop: '12px', alignItems: 'center' }}>
        <button onClick={() => setPage(1)} disabled={page === 1} style={{ padding: '6px 10px' }}>
          «
        </button>
        <button onClick={() => setPage(page - 1)} disabled={page === 1} style={{ padding: '6px 10px' }}>
          ‹
        </button>
        <span>
          Page {page} of {totalPages || 1}
        </span>
        <button onClick={() => setPage(page + 1)} disabled={page >= totalPages} style={{ padding: '6px 10px' }}>
          ›
        </button>
        <button onClick={() => setPage(totalPages)} disabled={page >= totalPages} style={{ padding: '6px 10px' }}>
          »
        </button>
      </div>
    </div>
  );
}

export default DataTable;
