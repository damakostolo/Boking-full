function normalizeText(value) {
  return String(value || "").trim().toLowerCase();
}

function includesText(source, query) {
  return normalizeText(source).includes(normalizeText(query));
}

export const initialSearchFilters = {
  price: {
    min: 0,
    max: 400
  },
  rating: null,
  popular: [],
  stars: [],
  near: [],
  facilities: [],
  type: [],
  chain: [],
  attractionQuery: "",
  sortBy: "rating_desc"
};

export function getDerivedHotelMeta(hotel) {
  const amenities = hotel.amenities || [];
  const tags = hotel.tags || [];
  const name = hotel.name || "";
  const description = hotel.description || "";
  const address = hotel.address || "";
  const city = hotel.city || "";
  const country = hotel.country || "";

  const joined = [
    ...amenities,
    ...tags,
    name,
    description,
    address,
    city,
    country
  ]
    .join(" ")
    .toLowerCase();

  const stars = Math.max(1, Math.min(5, Math.round(Number(hotel.rating || 0))));

  const near = {
    metro:
      hotel.distanceToCenterKm <= 1.2 ||
      includesText(joined, "metro") ||
      includesText(joined, "subway"),
    airport:
      includesText(joined, "airport") || includesText(joined, "transfer"),
    station:
      includesText(joined, "station") || includesText(joined, "train")
  };

  const popular = {
    cityCentre: hotel.distanceToCenterKm <= 1,
    popularPlaces:
      hotel.distanceToCenterKm <= 1.5 ||
      includesText(joined, "landmark") ||
      includesText(joined, "historic") ||
      includesText(joined, "center"),
    bestRating: Number(hotel.rating || 0) >= 4.8
  };

  const facilities = {
    "Wi-Fi": amenities.some((item) => includesText(item, "wi-fi") || includesText(item, "wifi")),
    Restaurant:
      amenities.some((item) => includesText(item, "restaurant")) ||
      includesText(description, "dining"),
    "24/7":
      includesText(description, "24/7") ||
      tags.some((item) => includesText(item, "late check-in")),
    Breakfast: amenities.some((item) => includesText(item, "breakfast")),
    Bar: amenities.some((item) => includesText(item, "bar")),
    "Children's area":
      includesText(description, "family") ||
      amenities.some((item) => includesText(item, "children"))
  };

  const type = {
    motel: includesText(joined, "motel"),
    resort: includesText(joined, "resort"),
    inn: includesText(joined, "inn"),
    allSuite: includesText(joined, "suite"),
    conferenceCenter:
      includesText(joined, "conference") || includesText(joined, "business"),
    extendedStay:
      includesText(joined, "extended") || includesText(joined, "long stay"),
    boutique: includesText(joined, "boutique"),
    bunkhouse: includesText(joined, "bunkhouse") || includesText(joined, "hostel"),
    bedBreakfast:
      includesText(joined, "bed and breakfast") || includesText(joined, "breakfast")
  };

  const chain = deriveChainName(hotel);

  return {
    stars,
    near,
    popular,
    facilities,
    type,
    chain
  };
}

function deriveChainName(hotel) {
  const name = hotel.name || "";

  if (includesText(name, "lumiere")) return "Saphire Suites";
  if (includesText(name, "tower")) return "Ocean View Hotel";
  if (includesText(name, "breeze")) return "Sunflower Resort";
  if (includesText(name, "loft")) return "Starlight Lodge";
  if (includesText(name, "aurora")) return "Paradise Plaza";
  if (includesText(name, "river")) return "Golden Sands Inn";
  if (includesText(name, "old town")) return "Moonlight Manor";
  if (includesText(name, "skyline")) return "Sunset Suites";

  return "Skyline Hotel";
}

function matchesAttraction(hotel, query) {
  if (!query) return true;

  const haystack = [
    hotel.name,
    hotel.city,
    hotel.country,
    hotel.address,
    hotel.description,
    ...(hotel.amenities || []),
    ...(hotel.tags || [])
  ]
    .join(" ")
    .toLowerCase();

  return haystack.includes(query.toLowerCase());
}

export function applyHotelFilters(hotels, filters) {
  let result = [...hotels];

  result = result.filter((hotel) => {
    const meta = getDerivedHotelMeta(hotel);

    if (hotel.pricePerNight < filters.price.min) return false;
    if (hotel.pricePerNight > filters.price.max) return false;

    if (filters.rating && Number(hotel.rating || 0) < filters.rating) return false;

    if (filters.stars.length && !filters.stars.includes(meta.stars)) return false;

    if (
      filters.popular.length &&
      !filters.popular.every((key) => Boolean(meta.popular[key]))
    ) {
      return false;
    }

    if (
      filters.near.length &&
      !filters.near.every((key) => Boolean(meta.near[key]))
    ) {
      return false;
    }

    if (
      filters.facilities.length &&
      !filters.facilities.every((key) => Boolean(meta.facilities[key]))
    ) {
      return false;
    }

    if (
      filters.type.length &&
      !filters.type.every((key) => Boolean(meta.type[key]))
    ) {
      return false;
    }

    if (filters.chain.length && !filters.chain.includes(meta.chain)) return false;

    if (!matchesAttraction(hotel, filters.attractionQuery)) return false;

    return true;
  });

  result.sort((a, b) => {
    switch (filters.sortBy) {
      case "price_asc":
        return a.pricePerNight - b.pricePerNight;
      case "price_desc":
        return b.pricePerNight - a.pricePerNight;
      case "distance_asc":
        return a.distanceToCenterKm - b.distanceToCenterKm;
      case "rating_desc":
      default:
        return b.rating - a.rating;
    }
  });

  return result;
}

export function buildHotelFilterCounts(hotels) {
  const counts = {
    rating: { 9: 0, 8: 0, 7: 0, 6: 0 },
    popular: {
      cityCentre: 0,
      popularPlaces: 0,
      bestRating: 0
    },
    stars: { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 },
    near: {
      metro: 0,
      airport: 0,
      station: 0
    },
    facilities: {
      "Wi-Fi": 0,
      Restaurant: 0,
      "24/7": 0,
      Breakfast: 0,
      Bar: 0,
      "Children's area": 0
    },
    type: {
      motel: 0,
      resort: 0,
      inn: 0,
      allSuite: 0,
      conferenceCenter: 0,
      extendedStay: 0,
      boutique: 0,
      bunkhouse: 0,
      bedBreakfast: 0
    },
    chain: {
      "Saphire Suites": 0,
      "Ocean View Hotel": 0,
      "Sunflower Resort": 0,
      "Starlight Lodge": 0,
      "Paradise Plaza": 0,
      "Golden Sands Inn": 0,
      "Moonlight Manor": 0,
      "Sunset Suites": 0,
      "Skyline Hotel": 0
    }
  };

  hotels.forEach((hotel) => {
    const meta = getDerivedHotelMeta(hotel);

    [9, 8, 7, 6].forEach((threshold) => {
      if (Number(hotel.rating || 0) >= threshold) {
        counts.rating[threshold] += 1;
      }
    });

    counts.stars[meta.stars] += 1;

    Object.keys(meta.popular).forEach((key) => {
      if (meta.popular[key]) counts.popular[key] += 1;
    });

    Object.keys(meta.near).forEach((key) => {
      if (meta.near[key]) counts.near[key] += 1;
    });

    Object.keys(meta.facilities).forEach((key) => {
      if (meta.facilities[key]) counts.facilities[key] += 1;
    });

    Object.keys(meta.type).forEach((key) => {
      if (meta.type[key]) counts.type[key] += 1;
    });

    if (counts.chain[meta.chain] !== undefined) {
      counts.chain[meta.chain] += 1;
    }
  });

  return counts;
}