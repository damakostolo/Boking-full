import { Link } from "react-router-dom";
import { ProfileGlyph } from "../ui/FigmaGlyphs";
import { useAuth } from "../../hooks/useAuth";
import styles from "./Header.module.css";

export function Header() {
  const { isAuthenticated } = useAuth();

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link to="/" className={styles.logo} aria-label="Hotel for you">
          <span className={styles.logoBlack}>Hotel for</span>{" "}
          <span className={styles.logoAccent}>you.</span>
        </Link>

        <div className={styles.actions}>
          <button className={styles.langButton} type="button" aria-label="Change language">
            <img
              src="/assets/icons/flag-uk.svg"
              alt="English"
              className={styles.flag}
            />
            
          </button>
          
          {
            //Это просто пустышка, язык она не меняет, так что не нужно добавлять функционал для смены языка
          }

          {!isAuthenticated ? (
            <>
              <Link to="/auth/sign-up" className={styles.authLink}>
                Register
              </Link>

              <Link to="/auth/sign-in" className={styles.authLink}>
                Sign In
                <ProfileGlyph className={styles.profileIcon} />
              </Link>
            </>
          ) : (
            <>
              <Link to="/account" className={styles.authLink}>
                Profile
                <ProfileGlyph className={styles.profileIcon} />
              </Link>


            </>
          )}
        </div>
      </div>
    </header>
  );
  }
