import { useMemo, useRef, useState } from "react";
import {
  CalendarDays,
  Plane,
  Search,
  SlidersHorizontal,
  Users
} from "lucide-react";
import styles from "../layout/SearchBar.module.css";

export function SearchBarLocal({ onSearch, defaultValues = {} }) {
  const initialGuests = Number(defaultValues.guests) || 2;
  const [destination, setDestination] = useState(defaultValues.destination || "");
  const [checkIn, setCheckIn] = useState(defaultValues.checkIn || "");
  const [checkOut, setCheckOut] = useState(defaultValues.checkOut || "");
  const [adults, setAdults] = useState(defaultValues.adults || initialGuests);
  const [children, setChildren] = useState(defaultValues.children || 0);
  const [rooms, setRooms] = useState(defaultValues.rooms || 1);
  const [isGuestsOpen, setIsGuestsOpen] = useState(false);
  const [isMobileOptionsOpen, setIsMobileOptionsOpen] = useState(false);

  const checkInRef = useRef(null);
  const checkOutRef = useRef(null);

  const guestsLabel = useMemo(() => {
    const totalGuests = adults + children;
    const guestsText = totalGuests === 1 ? "guest" : "guests";
    const roomsText = rooms === 1 ? "room" : "rooms";

    return `${totalGuests} ${guestsText}, ${rooms} ${roomsText}`;
  }, [adults, children, rooms]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const guests = adults + children;
    const formData = {
      destination,
      checkIn,
      checkOut,
      adults,
      children,
      guests,
      rooms
    };

    setIsMobileOptionsOpen(false);
    if (typeof onSearch === "function") onSearch(formData);
  };

  const openNativeDate = (ref) => {
    if (!ref.current) return;
    if (typeof ref.current.showPicker === "function") {
      ref.current.showPicker();
    } else {
      ref.current.focus();
      ref.current.click();
    }
  };

  const increment = (setter) => setter((prev) => prev + 1);
  const decrement = (value, setter, min = 0) => {
    if (value <= min) return;
    setter((prev) => prev - 1);
  };

  return (
    <div className={styles.wrapper}>
      <form className={styles.searchBar} onSubmit={handleSubmit}>
        <label className={`${styles.field} ${styles.destinationField}`}>
          <Plane className={styles.vectorIcon} strokeWidth={1.8} />
          <input
            type="text"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            placeholder="Where are you going?"
            className={styles.destinationInput}
            aria-label="Where are you going?"
          />
        </label>

        <div className={styles.divider} />

        <div className={`${styles.field} ${styles.dateField}`}>
          <CalendarDays className={styles.vectorIcon} strokeWidth={1.8} />
          <button
            type="button"
            className={styles.dateTrigger}
            onClick={() => openNativeDate(checkInRef)}
            aria-label="Choose check in date"
          >
            {checkIn || "Check in"}
          </button>
          <span className={styles.dateDash}>-</span>
          <button
            type="button"
            className={styles.dateTrigger}
            onClick={() => openNativeDate(checkOutRef)}
            aria-label="Choose check out date"
          >
            {checkOut || "Check out"}
          </button>

          <input
            ref={checkInRef}
            type="date"
            value={checkIn}
            onChange={(e) => setCheckIn(e.target.value)}
            className={styles.hiddenDateInput}
            tabIndex={-1}
            aria-hidden="true"
          />
          <input
            ref={checkOutRef}
            type="date"
            value={checkOut}
            onChange={(e) => setCheckOut(e.target.value)}
            className={styles.hiddenDateInput}
            tabIndex={-1}
            aria-hidden="true"
          />
        </div>

        <div className={styles.divider} />

        <div className={`${styles.field} ${styles.guestsField}`}>
          <Users className={styles.vectorIcon} strokeWidth={1.8} />
          <button
            type="button"
            className={styles.guestsTrigger}
            onClick={() => setIsGuestsOpen((p) => !p)}
            aria-expanded={isGuestsOpen}
            aria-label="Choose guests and rooms"
          >
            {guestsLabel}
          </button>

          {isGuestsOpen && (
            <div className={styles.guestsPopover}>
              <div className={styles.counterRow}>
                <span className={styles.counterLabel}>Adults</span>
                <div className={styles.counterControls}>
                  <button
                    type="button"
                    className={styles.counterButton}
                    onClick={() => decrement(adults, setAdults, 1)}
                  >
                    -
                  </button>
                  <span className={styles.counterValue}>{adults}</span>
                  <button
                    type="button"
                    className={styles.counterButton}
                    onClick={() => increment(setAdults)}
                  >
                    +
                  </button>
                </div>
              </div>

              <div className={styles.counterRow}>
                <span className={styles.counterLabel}>Children</span>
                <div className={styles.counterControls}>
                  <button
                    type="button"
                    className={styles.counterButton}
                    onClick={() => decrement(children, setChildren, 0)}
                  >
                    -
                  </button>
                  <span className={styles.counterValue}>{children}</span>
                  <button
                    type="button"
                    className={styles.counterButton}
                    onClick={() => increment(setChildren)}
                  >
                    +
                  </button>
                </div>
              </div>

              <div className={styles.counterRow}>
                <span className={styles.counterLabel}>Rooms</span>
                <div className={styles.counterControls}>
                  <button
                    type="button"
                    className={styles.counterButton}
                    onClick={() => decrement(rooms, setRooms, 1)}
                  >
                    -
                  </button>
                  <span className={styles.counterValue}>{rooms}</span>
                  <button
                    type="button"
                    className={styles.counterButton}
                    onClick={() => increment(setRooms)}
                  >
                    +
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className={styles.divider} />

        <button
          type="button"
          className={`${styles.field} ${styles.iconOnlyField}`}
          aria-label="Additional options"
          aria-expanded={isMobileOptionsOpen}
          onClick={() => setIsMobileOptionsOpen((prev) => !prev)}
        >
          <SlidersHorizontal className={styles.vectorIcon} strokeWidth={1.8} />
        </button>

        <button type="submit" className={styles.searchButton} aria-label="Search">
          <Search size={18} strokeWidth={2.2} />
        </button>

        {isMobileOptionsOpen ? (
          <div className={styles.mobileOptionsPanel}>
            <div className={styles.mobileOptionBlock}>
              <span className={styles.mobileOptionTitle}>Dates</span>
              <div className={styles.mobileOptionRow}>
                <button
                  type="button"
                  className={styles.mobileOptionButton}
                  onClick={() => openNativeDate(checkInRef)}
                >
                  {checkIn || "Check in"}
                </button>
                <span className={styles.mobileOptionDash}>-</span>
                <button
                  type="button"
                  className={styles.mobileOptionButton}
                  onClick={() => openNativeDate(checkOutRef)}
                >
                  {checkOut || "Check out"}
                </button>
              </div>
            </div>

            <div className={styles.mobileOptionBlock}>
              <span className={styles.mobileOptionTitle}>Guests</span>
              <span className={styles.mobileGuestsSummary}>{guestsLabel}</span>

              <div className={styles.mobileCounters}>
                <div className={styles.counterRow}>
                  <span className={styles.counterLabel}>Adults</span>
                  <div className={styles.counterControls}>
                    <button
                      type="button"
                      className={styles.counterButton}
                      onClick={() => decrement(adults, setAdults, 1)}
                    >
                      -
                    </button>
                    <span className={styles.counterValue}>{adults}</span>
                    <button
                      type="button"
                      className={styles.counterButton}
                      onClick={() => increment(setAdults)}
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className={styles.counterRow}>
                  <span className={styles.counterLabel}>Children</span>
                  <div className={styles.counterControls}>
                    <button
                      type="button"
                      className={styles.counterButton}
                      onClick={() => decrement(children, setChildren, 0)}
                    >
                      -
                    </button>
                    <span className={styles.counterValue}>{children}</span>
                    <button
                      type="button"
                      className={styles.counterButton}
                      onClick={() => increment(setChildren)}
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className={styles.counterRow}>
                  <span className={styles.counterLabel}>Rooms</span>
                  <div className={styles.counterControls}>
                    <button
                      type="button"
                      className={styles.counterButton}
                      onClick={() => decrement(rooms, setRooms, 1)}
                    >
                      -
                    </button>
                    <span className={styles.counterValue}>{rooms}</span>
                    <button
                      type="button"
                      className={styles.counterButton}
                      onClick={() => increment(setRooms)}
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : null}
      </form>
    </div>
  );
}
