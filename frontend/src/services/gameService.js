import apiService from './apiService';

const gameService = {
  // Fetch all games with a specific status (e.g., 'Lobby')
  async getGames(status) {
    return apiService.get('/games', { status, expand: 'players' });
  },

  // Get a single game by its ID
  async getGameById(gameId) {
    return apiService.get(`/games/${gameId}`, { expand: 'players.user' });
  },

  // Create a new game
  async createGame(gameData) {
    return apiService.post('/games', gameData);
  },

  // Update a game (e.g., to start it)
  async updateGame(gameId, updateData) {
    return apiService.put(`/games/${gameId}`, updateData);
  },

  // A user joins a game by creating a Player record
  async joinGame(gameId, userId) {
    return apiService.post('/players', { gameId, userId });
  },

  // Start the game by setting status to 'InProgress' and setting the first player
  async startGame(gameId, firstPlayerId) {
    return this.updateGame(gameId, { status: 'InProgress', currentPlayerTurnId: firstPlayerId });
  },

  // Update a player's state (e.g., position, money)
  async updatePlayer(playerId, updateData) {
    return apiService.put(`/players/${playerId}`, updateData);
  },
};

export default gameService;
