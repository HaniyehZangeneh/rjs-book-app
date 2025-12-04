import { FaMagnifyingGlass } from "react-icons/fa6";
import styles from "./SearchBooks.module.css";

function SearchBooks({ search, setSearch, searchHandler }) {
  return (
    <div className={styles.search}>
      <input
        type="text"
        placeholder="Search for a book"
        value={search}
        onChange={(e) => setSearch(e.target.value.toLowerCase())}
      />
      <button onClick={searchHandler}>
        <FaMagnifyingGlass />
      </button>
    </div>
  );
}

export default SearchBooks;
