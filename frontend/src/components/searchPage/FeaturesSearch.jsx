import styles from "./FeaturesSearch.module.css";

export function FeaturesSearch() { // Должно закидываться пропсами но чел с бека с ума сойдёт, привет кста если читаешь это
  return (
    <div className={styles.features}>
      <div className={styles.item}>
        <img src={'../../../public/assets/icons/medal.svg'} alt="" className={styles.icon} />
        <span className={styles.text}>Suppliers 60+</span>
      </div>

      <div className={styles.item}>
        <img src={'../../../public/assets/icons/sphere.svg'} alt="" className={styles.icon} />
        <span className={styles.text}>Match 756</span>
      </div>

      <div className={styles.item}>
        <img src={'../../../public/assets/icons/buildings2.svg'} alt="" className={styles.icon} />
        <span className={styles.text}>1203</span>
      </div>
    </div>
  );
}