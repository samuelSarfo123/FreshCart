import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { CiSearch } from "react-icons/ci";
import "./ui.css";

export default function SearchBar() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const currentQuery = searchParams.get("q") ?? "";
  const [search, setSearch] = useState(currentQuery);

  useEffect(() => {
    setSearch(currentQuery);
  }, [currentQuery]);

  function handleSearch(event) {
    event.preventDefault();

    const query = search.trim();
    const params = new URLSearchParams();

    if (query) {
      params.set("q", query);
    }

    navigate(query ? `/products?${params.toString()}` : "/products");
  }

  return (
    <div className="search-container">
      <form
        className="product-search-bar"
        role="search"
        onSubmit={handleSearch}
      >
        <div className="search-field">
          <CiSearch className="search-icon" aria-hidden="true" />

          <input
            type="search"
            placeholder="Search groceries, brands and more..."
            aria-label="Search products"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>
      </form>
    </div>
  );
}