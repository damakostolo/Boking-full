import styles from "./SafeWithYou.module.css";

const safe = [
  {
    icon: "/assets/icons/buildings.svg",
    text: "We choose hotels that meet our standards",
  },
  {
    icon: "/assets/icons/convertcard.svg",
    text: "Secure payment without hidden fees",
  },
  {
    icon: "/assets/icons/tag.svg",
    text: "Current prices and best deals",
  },
  {
    icon: "/assets/icons/clock.svg",
    text: "Easy booking which will not take you long",
  },
  {
    icon: "/assets/icons/directinbox.svg",
    text: "We'll promptly email booking confirmation.",
  },
];

export function SafeWithYou() {
  return (
    <section className={styles.wrapper}>
      <h3 className={styles.title}>SAFE WITH US</h3>

      <div className={styles.features}>
        {safe.map((item, index) => (
          <div key={index} className={styles.item}>
            <img src={item.icon} alt="" className={styles.icon} />
            <p className={styles.text}>{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}