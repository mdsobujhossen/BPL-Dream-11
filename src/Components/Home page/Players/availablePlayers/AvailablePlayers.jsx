import React from 'react';
import PlayerCard from '../../../ui/PlayerCard';

const AvailablePlayers = ({players, setCoins, coins, selectedPlayers,  setSelectedPlayers}) => {
    console.log(players);
    
    return (
        <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-5'>
            {
                players.map((player, i) => <PlayerCard key={i} player={player} setCoins={setCoins} coins={coins} selectedPlayers={selectedPlayers} setSelectedPlayers={setSelectedPlayers}></PlayerCard>)
            }
        </div>
    );
};

export default AvailablePlayers;