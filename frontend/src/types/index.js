/**
 * @typedef {Object} HotelRoom
 * @property {string} id
 * @property {string} name
 * @property {string} beds
 * @property {number} price
 * @property {boolean} freeCancellation
 */

/**
 * @typedef {Object} Hotel
 * @property {string} id
 * @property {string} name
 * @property {string} city
 * @property {string} country
 * @property {number} pricePerNight
 * @property {number} rating
 * @property {number} reviewCount
 * @property {string[]} images
 * @property {string[]} amenities
 * @property {string[]} tags
 * @property {string} description
 * @property {number} distanceToCenterKm
 * @property {HotelRoom[]} rooms
 */

/**
 * @typedef {Object} UserProfile
 * @property {string} id
 * @property {string} fullName
 * @property {string} email
 * @property {string} phone
 * @property {string} country
 * @property {string} preferredCurrency
 * @property {string} birthday
 * @property {boolean} verified
 */

/**
 * @typedef {Object} Booking
 * @property {string} id
 * @property {string} userId
 * @property {string} hotelId
 * @property {string} roomId
 * @property {string} checkIn
 * @property {string} checkOut
 * @property {number} guests
 * @property {string} status
 * @property {number} totalPrice
 */

/**
 * @typedef {Object} AppError
 * @property {string} code
 * @property {string} message
 * @property {number} status
 */

export const typeRegistry = {};