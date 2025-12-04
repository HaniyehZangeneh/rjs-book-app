import { FaHeart } from "react-icons/fa6";
import styles from "./Layout.module.css";

function Layout({ children }) {
  return (
    <>
      <header className={styles.header}>
        <h1>Book App</h1>
        <p>React.js Full Course</p>
      </header>
      {children}
      <footer className={styles.footer}>
        <p>
          Developed By Haniyeh With <FaHeart  />
        </p>
      </footer>
    </>
  );
}

export default Layout;
