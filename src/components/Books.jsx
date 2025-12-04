import { books as bookData } from "../constants/mockData";
import BooksCard from "./BooksCard";
import styles from "./Book.module.css";
import { useEffect, useState } from "react";
import FavoriteBooks from "./FavoriteBooks";
import SearchBooks from "./SearchBooks";

function Books() {
  const [isLikedBooks, setIsLikedBooks] = useState(() => {
    const saved = JSON.parse(localStorage.getItem("isLikedBooks")) || [];
    return saved;
  });
  const [search, setSearch] = useState(() => {
    return localStorage.getItem("searchTerm") || "";
  });

  const [books, setBooks] = useState(() => {
    const savedBooks = localStorage.getItem("filteredBooks");
    return savedBooks ? JSON.parse(savedBooks) : bookData;
  });

  useEffect(() => {
    localStorage.setItem("isLikedBooks", JSON.stringify(isLikedBooks));
  }, [isLikedBooks]);

  const handleLikedBooks = (book, status) => {
    if (status) {
      const updatedFavoriteList = isLikedBooks.filter(
        (item) => item.id !== book.id
      );
      setIsLikedBooks(updatedFavoriteList);
    } else {
      setIsLikedBooks((isLikedBooks) => [...isLikedBooks, book]);
    }
  };

  const searchHandler = () => {
    localStorage.setItem("searchTerm", search);
    if (!search) {
      setBooks(bookData);
      localStorage.setItem("filteredBooks", JSON.stringify(bookData));
    } else {
      const searchBooks = bookData.filter((book) =>
        book.title.toLowerCase().includes(search)
      );
      setBooks(searchBooks);
      localStorage.setItem("filteredBooks", JSON.stringify(searchBooks));
    }
  };

  return (
    <>
      <SearchBooks
        search={search}
        setSearch={setSearch}
        searchHandler={searchHandler}
      />
      <div className={styles.container}>
        <div className={styles.booksCard}>
          {books.map((book) => (
            <BooksCard
              key={book.id}
              book={book}
              handleLikedBooks={handleLikedBooks}
              isLikedBooks={isLikedBooks.some((item) => item.id === book.id)}
            />
          ))}
        </div>
        {!!isLikedBooks.length && (
          <div className={styles.favorite}>
            <h3>Favorites</h3>
            {isLikedBooks.map((likedBooks) => (
              <FavoriteBooks key={likedBooks.id} likedBooks={likedBooks} />
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export default Books;
