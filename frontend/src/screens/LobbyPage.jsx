import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import gameService from '../services/gameService';
import { useAuth } from '../context/AuthContext';
import Button from '../components/Button';
import Card from '../components/Card';
import { UsersIcon, ClockIcon, UserCircleIcon } from '@heroicons/react/24/outline';

const LobbyPage = () => {
  const { gameId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [game, setGame] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchGameDetails();
    const interval = setInterval(fetchGameDetails, 5000); // Poll for updates
    return () => clearInterval(interval);
  }, [gameId]);

  const fetchGameDetails = async () => {
    try {
      const gameData = await gameService.getGameById(gameId);
      if (gameData.status === 'InProgress') {
        navigate(`/game/${gameId}`);
      }
      setGame(gameData);
      setLoading(false);
    } catch (err) {
      setError('Failed to load game details.');
      setLoading(false);
      console.error(err);
    }
  };

  const handleJoinGame = async () => {
    try {
      await gameService.joinGame(gameId, user.id);
      fetchGameDetails();
    } catch (err) {
      setError('Failed to join game.');
      console.error(err);
    }
  };

  const handleStartGame = async () => {
    try {
      await gameService.startGame(gameId, game.players[0].id);
      navigate(`/game/${gameId}`);
    } catch (err) {
      setError('Failed to start game. You need at least 2 players.');
      console.error(err);
    }
  };

  if (loading) return <div className="flex justify-center items-center h-screen"><p>Loading Lobby...</p></div>;
  if (error) return <div className="flex justify-center items-center h-screen"><p className="text-red-500">{error}</p></div>;
  if (!game) return null;

  const isPlayerInGame = game.players.some(p => p.userId === user.id);
  const isHost = game.hostId === user.id;

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto">
        <Card>
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-900">{game.name}</h1>
            <p className="text-lg text-gray-500 mt-2">Game Lobby</p>
          </div>
          
          <div className="mt-8">
            <h2 className="text-xl font-semibold flex items-center"><UsersIcon className="h-6 w-6 mr-2"/> Players ({game.players.length}/8)</h2>
            <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
              {game.players.map(player => (
                <div key={player.id} className="bg-gray-50 p-4 rounded-lg text-center shadow-sm">
                  <UserCircleIcon className="h-12 w-12 mx-auto text-gray-400" />
                  <p className="mt-2 font-medium text-gray-800">{player.user?.name || 'Player'}</p>
                  {player.userId === game.hostId && <span className="text-xs bg-yellow-200 text-yellow-800 font-bold px-2 py-0.5 rounded-full">Host</span>}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 text-center">
            {!isPlayerInGame && (
              <Button onClick={handleJoinGame} size="lg">Join Game</Button>
            )}
            {isPlayerInGame && isHost && (
              <Button onClick={handleStartGame} size="lg" disabled={game.players.length < 2}>
                {game.players.length < 2 ? 'Waiting for more players...' : 'Start Game'}
              </Button>
            )}
            {isPlayerInGame && !isHost && (
              <div className='flex justify-center items-center text-gray-600'>
                <ClockIcon className='h-6 w-6 mr-2 animate-spin' />
                <p className="text-lg">Waiting for host to start the game...</p>
              </div>
            )}
          </div>
          {error && <p className="mt-4 text-center text-red-500">{error}</p>}
        </Card>
      </div>
    </div>
  );
};

export default LobbyPage;
