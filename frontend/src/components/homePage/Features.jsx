import styles from "./Features.module.css";

export function Features() {
  return (
    <div className={styles.features}>
      <div className={styles.item}>
        <img src={'../../../public/assets/icons/briefcase.svg'} alt="" className={styles.icon} />
        <span className={styles.text}>Easy booking</span>
      </div>

      <div className={styles.item}>
        <img src={'../../../public/assets/icons/lock1.svg'} alt="" className={styles.icon} />
        <span className={styles.text}>Secure payment</span>
      </div>

      <div className={styles.item}>
        <img src={'../../../public/assets/icons/receipt2.svg'} alt="" className={styles.icon} />
        <span className={styles.text}>Relevant information</span>
      </div>
    </div>
  );
}