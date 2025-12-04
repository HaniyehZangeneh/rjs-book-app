import styles from "./FavoriteBooks.module.css";

function FavoriteBooks({ likedBooks }) {
  return (
    <div className={styles.favoriteBook}>
      <img src={likedBooks.image} alt={likedBooks.title} />
      <h4>{likedBooks.title}</h4>
    </div>
  );
}

export default FavoriteBooks;
