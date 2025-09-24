/**
 * @typedef {Object} User
 * @property {string} id
 * @property {string} name
 * @property {string} email
 */

/**
 * @typedef {Object} Game
 * @property {string} id
 * @property {string} name
 * @property {'Lobby' | 'InProgress' | 'Finished'} status
 * @property {string} hostId
 * @property {string} currentPlayerTurnId
 * @property {Player[]} players
 */

/**
 * @typedef {Object} Player
 * @property {string} id
 * @property {string} userId
 * @property {string} gameId
 * @property {number} money
 * @property {number} position
 * @property {boolean} inJail
 * @property {string[]} propertiesOwned
 * @property {User} user
 */
