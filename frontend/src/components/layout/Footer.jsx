import { useState } from "react";
import { ChevronDown } from "lucide-react";
import styles from "./Footer.module.css";

const columns = [
  {
    title: "Places",
    items: [
      "Countries",
      "Regions",
      "Cities",
      "Districts",
      "Airports",
      "Hotels",
      "Places of interest"
    ]
  },
  {
    title: "Destinations",
    items: [
      "All destinations",
      "Discover",
      "Reviews",
      "Seasonal and holiday deals",
      "Travel articles"
    ]
  },
  {
    title: "Homes",
    items: [
      "Homes",
      "Apartments",
      "Resorts",
      "Villas",
      "Hostels",
      "B&Bs",
      "Guest houses"
    ]
  },
  {
    title: "Transport",
    items: [
      "Car hire",
      "Flight finder",
      "Airport taxis",
      "Public transport",
      "Train travel"
    ]
  },
  {
    title: "Common questions and information",
    items: [
      "Coronavirus (COVID-19) FAQs",
      "About Booking.com",
      "Customer Service help",
      "Terms & Conditions",
      "How we work",
      "Partner help",
      "Press centre"
    ]
  }
];

const staticLinks = ["Support", "Privacy policy"];

export function Footer() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleSection = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.desktopGrid}>
          {columns.map((column) => (
            <div key={column.title} className={styles.column}>
              <p className={styles.columnTitle}>{column.title}</p>
              {column.items.map((item) => (
                <a key={item} href="#" className={styles.link}>
                  {item}
                </a>
              ))}
            </div>
          ))}
        </div>

        <div className={styles.mobileAccordion}>
          {columns.map((column, index) => {
            const isOpen = openIndex === index;

            return (
              <div key={column.title} className={styles.mobileSection}>
                <button
                  type="button"
                  className={styles.mobileTrigger}
                  onClick={() => toggleSection(index)}
                  aria-expanded={isOpen}
                >
                  <span className={styles.mobileTitle}>{column.title}</span>
                  <ChevronDown
                    className={`${styles.mobileChevron} ${
                      isOpen ? styles.mobileChevronOpen : ""
                    }`}
                    strokeWidth={1.8}
                  />
                </button>

                <div
                  className={`${styles.mobileContent} ${
                    isOpen ? styles.mobileContentOpen : ""
                  }`}
                >
                  <div className={styles.mobileLinks}>
                    {column.items.map((item) => (
                      <a key={item} href="#" className={styles.mobileLink}>
                        {item}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}

          <div className={styles.mobileStaticLinks}>
            {staticLinks.map((item) => (
              <a key={item} href="#" className={styles.mobileStaticLink}>
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}