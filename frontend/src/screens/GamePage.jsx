import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import gameService from '../services/gameService';
import { boardProperties } from '../constants';
import Button from '../components/Button';
import Card from '../components/Card';

// Simplified GameBoard component
const GameBoard = ({ players }) => {
  return (
    <div className="grid grid-cols-11 grid-rows-11 h-[700px] w-[700px] bg-green-100 p-4 gap-1 relative border-4 border-gray-700 rounded-md">
      {boardProperties.map((prop, i) => (
        <div key={i} className={`border-2 border-gray-600 flex flex-col justify-between items-center text-center p-1 text-xs font-semibold ${prop.style}`}>
          {prop.color && <div className={`w-full h-4 ${prop.color}`}></div>}
          <div className='flex-grow flex items-center'>
            <span>{prop.name}</span>
          </div>
          <div className='flex space-x-1'>
             {players.filter(p => p.position === i).map(p => 
               <div key={p.id} className='h-3 w-3 rounded-full bg-blue-500 border border-white'></div>
             )}
           </div>
          {prop.price && <span>${prop.price}</span>}
        </div>
      ))}
      <div className="col-start-2 col-span-9 row-start-2 row-span-9 bg-green-200 flex items-center justify-center">
        <h2 className="text-4xl font-bold text-gray-800 transform -rotate-45">MONOPOLY</h2>
      </div>
    </div>
  )
}

const GamePage = () => {
  const { gameId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [gameState, setGameState] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchGameState();
    const interval = setInterval(fetchGameState, 3000);
    return () => clearInterval(interval);
  }, [gameId]);

  const fetchGameState = async () => {
    try {
      const data = await gameService.getGameById(gameId);
      if (data.status === 'Finished') navigate('/dashboard');
      setGameState(data);
    } catch (err) {
      setError('Failed to fetch game state.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleRollDice = async () => {
    const dice1 = Math.floor(Math.random() * 6) + 1;
    const dice2 = Math.floor(Math.random() * 6) + 1;
    const roll = dice1 + dice2;
    
    const me = gameState.players.find(p => p.userId === user.id);
    const newPosition = (me.position + roll) % 40;

    try {
      await gameService.updatePlayer(me.id, { position: newPosition });
      // Simple turn progression
      const currentPlayerIndex = gameState.players.findIndex(p => p.id === gameState.currentPlayerTurnId);
      const nextPlayerIndex = (currentPlayerIndex + 1) % gameState.players.length;
      const nextPlayerId = gameState.players[nextPlayerIndex].id;
      await gameService.updateGame(gameId, { currentPlayerTurnId: nextPlayerId });
      fetchGameState();
    } catch (err) {
      console.error('Failed to update player position', err);
    }
  };

  if (loading) return <div>Loading Game...</div>;
  if (error) return <div className="text-red-500">{error}</div>;
  if (!gameState) return null;

  const me = gameState.players.find(p => p.userId === user.id);
  const isMyTurn = me && me.id === gameState.currentPlayerTurnId;

  return (
    <div className="flex flex-col lg:flex-row p-4 gap-4 bg-gray-200 min-h-screen">
      <div className="flex-grow flex items-center justify-center">
        <GameBoard players={gameState.players} />
      </div>
      <div className="w-full lg:w-96 flex-shrink-0">
        <Card>
          <h2 className="text-2xl font-bold mb-4">Game Info</h2>
          <div className="space-y-4">
            {gameState.players.map(p => (
              <div key={p.id} className={`p-3 rounded-lg border-2 ${p.id === gameState.currentPlayerTurnId ? 'border-blue-500 bg-blue-50' : 'border-transparent'}`}>
                <p className="font-bold text-lg">{p.user.name}</p>
                <p>Money: ${p.money}</p>
                <p>Position: {boardProperties[p.position].name}</p>
                <p>Properties: {p.propertiesOwned.length}</p>
              </div>
            ))}
          </div>
          <div className="mt-6">
             {isMyTurn ? (
                <div className='text-center p-4 bg-green-100 rounded-lg'>
                    <p className='text-xl font-bold text-green-800'>It's your turn!</p>
                    <Button onClick={handleRollDice} className="mt-4 w-full">Roll Dice</Button>
                </div>
            ) : (
                <p className='text-center text-lg font-semibold text-gray-600'>Waiting for other players...</p>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default GamePage;
