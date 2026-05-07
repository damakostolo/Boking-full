import { Link } from "react-router-dom";
import { useMemo, useRef, useState } from "react";
import { formatPrice } from "../../utils/formatters";
import styles from "./HotelCard.module.css";

export function HotelCard({
  hotel,
  currency = "USD",
  isFavorite = false,
  onToggleFavorite,
}) {
  const images = useMemo(() => {
    if (Array.isArray(hotel?.images) && hotel.images.length > 0) {
      return hotel.images;
    }
    return ["https://via.placeholder.com/272x248?text=Hotel"];
  }, [hotel?.images]);

  const [currentImage, setCurrentImage] = useState(0);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  const goToSlide = (index) => {
    setCurrentImage(index);
  };

  const goNext = () => {
    setCurrentImage((prev) => (prev + 1) % images.length);
  };

  const goPrev = () => {
    setCurrentImage((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.changedTouches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    touchEndX.current = e.changedTouches[0].clientX;
    const delta = touchStartX.current - touchEndX.current;

    if (Math.abs(delta) < 40) return;

    if (delta > 0) {
      goNext();
    } else {
      goPrev();
    }
  };

  const centerDistance =
    typeof hotel?.distanceToCenterKm === "number"
      ? Math.round(hotel.distanceToCenterKm * 1000)
      : null;

  const starsCount = Math.max(1, Math.min(5, Math.round(hotel?.rating || 4)));

  return (
    <article className={styles.card}>
      <div
        className={styles.media}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <img
          src={images[currentImage]}
          alt={hotel?.name || "Hotel"}
          className={styles.image}
          loading="lazy"
        />

         

        {onToggleFavorite ? (
          <button
            type="button"
            onClick={() => onToggleFavorite(hotel.id)}
            className={styles.favoriteButton}
            aria-label={isFavorite ? "Remove favorite" : "Add favorite"}
          >
            <span className={`${styles.favoriteIcon} ${isFavorite ? styles.favoriteActive : ""}`}>
              ★
            </span>
          </button>
        ) : null}

 

        {images.length > 1 ? (
          <>
            <button
              type="button"
              className={`${styles.navButton} ${styles.navLeft}`}
              onClick={goPrev}
              aria-label="Previous image"
            >
              ‹
            </button>

            <button
              type="button"
              className={`${styles.navButton} ${styles.navRight}`}
              onClick={goNext}
              aria-label="Next image"
            >
              ›
            </button>

            <div className={styles.dots}>
              {images.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  className={`${styles.dot} ${
                    index === currentImage ? styles.dotActive : ""
                  }`}
                  onClick={() => goToSlide(index)}
                  aria-label={`Go to image ${index + 1}`}
                />
              ))}
            </div>
          </>
        ) : null}
      </div>

          <Link to={`/hotel/${hotel.id}`} className={styles.titleLink}>
            <h3 className={styles.title}>
              {hotel.name} | {hotel.city} | {hotel.country}
            </h3>
          </Link>

      <div className={styles.content}>
        <div className={styles.stars} aria-label={`${starsCount} stars`}>
          {Array.from({ length: 5 }).map((_, index) => (
            <span
              key={index}
              className={`${styles.star} ${index < starsCount ? styles.starFilled : ""}`}
            >
              ★
            </span>
          ))}
        </div>

       

        <p className={styles.distance}>
          {centerDistance !== null
            ? `the city center : ${centerDistance} m`
            : "the city center : —"}
        </p>

        <p className={styles.price}>
          {formatPrice(hotel.pricePerNight, currency)} night
        </p>
      </div>
    </article>
  );
}