import { FaHeart } from "react-icons/fa6";
import styles from "./BooksCard.module.css";

function BooksCard({ book, handleLikedBooks, isLikedBooks }) {
  const likeHandler = () => {
    handleLikedBooks(book, isLikedBooks);
  };

  return (
    <div className={styles.card}>
      <img src={book.image} alt={book.title} />
      <div className={styles.info}>
        <h3>{book.title}</h3>
        <p>{book.author}</p>
        <div>
          <span>{book.language}</span>
          <span>{book.pages} pages</span>
        </div>
      </div>
      <button onClick={likeHandler}>
        <FaHeart color={isLikedBooks ? "crimson" : "#ffffffde"} />
      </button>
    </div>
  );
}

export default BooksCard;
