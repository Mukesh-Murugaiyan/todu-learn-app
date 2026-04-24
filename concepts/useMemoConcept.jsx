import React, { useState, useMemo } from 'react';

const UseMemoConcept = ({ products = [] }) => {
  console.log('products>>>------------------------> ', products);
  const [query, setQuery] = useState('');
  const [theme, setTheme] = useState('light');
  console.log('query>>>------------------------> ', query);

  // useMemo caches the filtered list
  const filteredProducts = useMemo(() => {
    console.log("Filtering products..."); // Only logs when 'products' or 'query' changes
    return products.filter(user => user.title.toLowerCase().includes(query.toLowerCase()));
  }, [products, query]);
  return (
    <div className={theme}>
      <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
        Toggle Theme
      </button>
      <input value={query} onChange={e => {
        setQuery(e.target.value)
      }} onKeyDown={e => {
        if (e.key === 'Enter') {
          console.log('e.target.value>>>------------------------> ',e.target.value);
          setQuery(e.target.value)
        }
      }} />
      <ul>
        {filteredProducts.map(user => <li key={user.id}>{user.title}</li>)}
      </ul>
    </div>
  );
}

export default UseMemoConcept;
