import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import gameService from '../services/gameService';
import { useAuth } from '../context/AuthContext';
import Button from '../components/Button';
import Card from '../components/Card';
import Input from '../components/Input';
import { ArrowRightIcon, PlusIcon, UsersIcon } from '@heroicons/react/24/outline';

const DashboardPage = () => {
  const [games, setGames] = useState([]);
  const [newGameName, setNewGameName] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchGames();
  }, []);

  const fetchGames = async () => {
    try {
      setLoading(true);
      const lobbyGames = await gameService.getGames('Lobby');
      setGames(lobbyGames);
      setError('');
    } catch (err) {
      setError('Failed to fetch games.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateGame = async (e) => {
    e.preventDefault();
    if (!newGameName.trim()) return;
    try {
      const newGame = await gameService.createGame({ name: newGameName, hostId: user.id });
      // After creating the game, join it as the first player
      await gameService.joinGame(newGame.id, user.id);
      navigate(`/game/${newGame.id}/lobby`);
    } catch (err) {
      setError('Failed to create game.');
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900">Game Lobby</h1>
          <div className='flex items-center space-x-4'>
            <span className='text-gray-700'>Welcome, {user?.name}</span>
            <Button onClick={logout} variant="secondary" size="sm">Logout</Button>
          </div>
        </div>
      </header>
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Games List */}
          <div className="md:col-span-2">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Join a Game</h2>
            {loading && <p>Loading games...</p>}
            {error && <p className="text-red-500">{error}</p>}
            {!loading && games.length === 0 && (
              <Card>
                <p className="text-gray-500">No available games. Why not create one?</p>
              </Card>
            )}
            <div className="space-y-4">
              {games.map(game => (
                <Card key={game.id} className="flex justify-between items-center">
                  <div>
                    <h3 className="font-bold text-lg text-gray-800">{game.name}</h3>
                    <p className="text-sm text-gray-500 flex items-center"><UsersIcon className="h-4 w-4 mr-1"/> {game.players?.length || 0} players waiting</p>
                  </div>
                  <Link to={`/game/${game.id}/lobby`}>
                    <Button size="sm" >
                      Join Lobby <ArrowRightIcon className="h-4 w-4 ml-2"/>
                    </Button>
                  </Link>
                </Card>
              ))}
            </div>
          </div>

          {/* Create Game */}
          <div className="md:col-span-1">
            <Card>
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Create a New Game</h2>
              <form onSubmit={handleCreateGame} className="space-y-4">
                <Input 
                  label="Game Name"
                  value={newGameName}
                  onChange={e => setNewGameName(e.target.value)}
                  placeholder="Friends & Family Game"
                  required
                />
                <Button type="submit" className="w-full">
                  <PlusIcon className="h-5 w-5 mr-2"/> Create Game
                </Button>
              </form>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;
