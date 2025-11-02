import React, { useState, useMemo } from "react";

const PRODUCTS = [
  { id: 1, name: "Ноутбук", price: 1200 },
  { id: 2, name: "Мишка", price: 25 },
  { id: 3, name: "Монітор", price: 350 },
  { id: 4, name: "Клавіатура", price: 80 },
  { id: 5, name: "Телефон", price: 900 },
  { id: 6, name: "Навушники", price: 110 },
  { id: 7, name: "Планшет", price: 600 },
  { id: 8, name: "Вебкамера", price: 70 },
];

export default function ProductList() {
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  const [sortOrder, setSortOrder] = useState("");

  const [perPage, setPerPage] = useState(4);
  const [page, setPage] = useState(1);

  const filteredAndSorted = useMemo(() => {
    let data = [...PRODUCTS];

    if (minPrice !== "") {
      data = data.filter((p) => p.price >= Number(minPrice));
    }
    if (maxPrice !== "") {
      data = data.filter((p) => p.price <= Number(maxPrice));
    }

    if (sortOrder === "asc") {
      data.sort((a, b) => a.price - b.price);
    } else if (sortOrder === "desc") {
      data.sort((a, b) => b.price - a.price);
    }

    return data;
  }, [minPrice, maxPrice, sortOrder]);

  const totalPages = Math.ceil(filteredAndSorted.length / perPage) || 1;
  const startIndex = (page - 1) * perPage;
  const paginated = filteredAndSorted.slice(startIndex, startIndex + perPage);

  const resetFilters = () => {
    setMinPrice("");
    setMaxPrice("");
    setSortOrder("");
    setPerPage(4);
    setPage(1);
  };

  return (
    <div style={{ padding: "16px", maxWidth: "500px" }}>
      <h2>Товари</h2>

      {}
      <div style={{ display: "flex", gap: "8px", marginBottom: "12px", flexWrap: "wrap" }}>
        <input
          type="number"
          placeholder="Мін. ціна"
          value={minPrice}
          onChange={(e) => {
            setPage(1);
            setMinPrice(e.target.value);
          }}
        />
        <input
          type="number"
          placeholder="Макс. ціна"
          value={maxPrice}
          onChange={(e) => {
            setPage(1);
            setMaxPrice(e.target.value);
          }}
        />

        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
        >
          <option value="">Без сортування</option>
          <option value="asc">Ціна ↑</option>
          <option value="desc">Ціна ↓</option>
        </select>

        <select
          value={perPage}
          onChange={(e) => {
            setPerPage(Number(e.target.value));
            setPage(1);
          }}
        >
          <option value={2}>2 на стор.</option>
          <option value={4}>4 на стор.</option>
          <option value={6}>6 на стор.</option>
        </select>

        <button onClick={resetFilters}>Скинути</button>
      </div>

      {}
      <ul>
        {paginated.map((p) => (
          <li key={p.id}>
            {p.name} — {p.price}$
          </li>
        ))}
      </ul>

      {}
      <div style={{ marginTop: "12px", display: "flex", gap: "8px", alignItems: "center" }}>
        <button disabled={page === 1} onClick={() => setPage((p) => p - 1)}>
          ←
        </button>
        <span>
          {page} / {totalPages}
        </span>
        <button
          disabled={page === totalPages}
          onClick={() => setPage((p) => p + 1)}
        >
          →
        </button>
      </div>
    </div>
  );
}
