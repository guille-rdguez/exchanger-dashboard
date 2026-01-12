import { useState } from 'react';
import Link from "next/link";
// Importing useRouter to detect which page is currently active
import { useRouter } from "next/router";
import styles from "./Header.module.scss";

const Header = () => {
  const router = useRouter();
  
  // I'm using here the state to control whether the dropdown is open or closed
  const [isOpen, setIsOpen] = useState(false);

  // Toggle function to switch the menu state
  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <header className={styles.header}>
      {/* Logo link pointing to home */}
      <Link href="/" className={styles.logo}>
        Exchanger
      </Link>

      {/* Hamburger button that triggers the dropdown */}
      <button className={styles.menuButton} onClick={toggleMenu}>
        {isOpen ? '✕' : '☰'} 
      </button>

      {/* I'm conditionally rendering the dropdown only if isOpen is true */}
      {isOpen && (
        <nav className={styles.dropdown}>
          
          {/* Checking if the path is '/' to add the 'active' class.
            I also close the menu when a link is clicked.
          */}
          <Link 
            href="/" 
            className={`${styles.navItem} ${router.pathname === '/' ? styles.active : ''}`}
            onClick={() => setIsOpen(false)} 
          >
            Home
          </Link>

          {/* Same logic for the Info page link */}
          <Link 
            href="/info" 
            className={`${styles.navItem} ${router.pathname === '/info' ? styles.active : ''}`}
            onClick={() => setIsOpen(false)}
          >
            Info
          </Link>

        </nav>
      )}
    </header>
  );
};

export default Header;