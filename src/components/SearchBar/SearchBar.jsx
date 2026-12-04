function SearchBar({ value, onChange, onClear }) {
  return (
    <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
      <input
        type="text"
        placeholder="Search employees..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{ padding: '8px', width: '300px', border: '1px solid #ccc', borderRadius: '4px' }}
      />
      {value && (
        <button onClick={onClear} style={{ padding: '8px 12px' }}>
          Clear
        </button>
      )}
    </div>
  );
}

export default SearchBar;
