import { Link } from "react-router-dom";
import { useMemo } from "react";
import { BadgeCheck, Building2, MapPinned, Plane, Train } from "lucide-react";
import { formatPrice } from "../../utils/formatters";
import styles from "./SearchHotelCard.module.css";
import { ScoreCircle } from "../hotel-details/HotelScoreRow";

export function SearchHotelCard({ hotel, currency = "USD" }) {
  const image = useMemo(() => {
    if (Array.isArray(hotel?.images) && hotel.images.length > 0) {
      return hotel.images[0];
    }
    return "https://via.placeholder.com/320x320?text=Hotel";
  }, [hotel?.images]);

  const starsCount = Math.max(1, Math.min(5, Math.round(hotel?.rating || 4)));
  const reviewScore = typeof hotel?.rating === "number" ? hotel.rating.toFixed(1) : "7.9";
  const reviewCount = typeof hotel?.reviewCount === "number" ? hotel.reviewCount : 345;

  const airportDistance =
    typeof hotel?.distanceToAirportKm === "number" ? `${hotel.distanceToAirportKm}km` : "3.5km";

  const railwayDistance =
    typeof hotel?.distanceToRailwayStationKm === "number"
      ? `${hotel.distanceToRailwayStationKm}km`
      : "4.2km";

  return (
    <article className={styles.card}>
      <Link to={`/hotel/${hotel.id}`} className={styles.imageLink}>
        <img src={image} alt={hotel?.name || "Hotel"} className={styles.image} loading="lazy" />
      </Link>

      <div className={styles.content}>
        <div className={styles.topRow}>
          <div className={styles.titleBlock}>
            <Link to={`/hotel/${hotel.id}`} className={styles.titleLink}>
              <h3 className={styles.title}>{hotel?.name || "Tourist Hotel"}</h3>
            </Link>

            <div className={styles.stars}>
              {Array.from({ length: 5 }).map((_, index) => (
                <span
                  key={index}
                  className={`${styles.star} ${index < starsCount ? styles.starFilled : ""}`}
                >
                  ★
                </span>
              ))}
            </div>
          </div>

          <div className={styles.reviewBlock}>
            <ScoreCircle value={reviewScore} />
            <div className={styles.reviewText}>
              <span>reviews</span>
              <span>{reviewCount}</span>
            </div>
          </div>
        </div>

        <div className={styles.features}>
          <span className={styles.feature}>
            <BadgeCheck size={15} />
            popular
          </span>
          <span className={styles.feature}>
            <Building2 size={15} />
            city centre
          </span>
          <span className={styles.feature}>
            <MapPinned size={15} />
            comfortable
          </span>
        </div>

        <div className={styles.distances}>
          <span className={styles.distanceItem}>
            <Plane size={15} />
            airport {airportDistance}
          </span>
          <span className={styles.distanceItem}>
            <Train size={15} />
            railway station {railwayDistance}
          </span>
        </div>

        <Link to={`/hotel/${hotel.id}`} className={styles.mapLink}>
          see on the map
          <span className={styles.mapArrow}>→</span>
        </Link>

        <div className={styles.bottomRow}>
          <p className={styles.description}>
            {hotel?.description ||
              "Located in the heart of Kiev, our hotel offers a prime location for exploring the city's rich history and culture..."}
          </p>

          <div className={styles.priceSide}>
            <div className={styles.priceBox}>
              <span className={styles.priceLabel}>prices from</span>
              <span className={styles.price}>{formatPrice(hotel?.pricePerNight || 0, currency)}</span>
            </div>

            <Link to={`/hotel/${hotel.id}`} className={styles.chooseButton}>
              CHOOSE
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
