import React from 'react';
import SelectedPlayerCard from '../../../ui/SelectedPlayerCard';

const SelectedPlayers = ({ selectedPlayers, setSelectedPlayers, coins, setCoins }) => {
    console.log(selectedPlayers);
    const deleteHandler = (selectedPlayer) => {
        console.log(selectedPlayer);
        const updateSelectedPlayers = selectedPlayers.filter(player => player.player_name !== selectedPlayer.player_name)
        setSelectedPlayers(updateSelectedPlayers)
        setCoins(coins + selectedPlayer.player_price)
    }

    //     {
    //     "player_name": "Virat Kohli",
    //     "player_type": "Batsman",
    //     "player_country": "India",
    //     "batting_style": "Right-hand bat",
    //     "bowling_style": "Right-arm medium",
    //     "rating": 95,
    //     "player_price": 1200000,
    //     "player_img": "https://upload.wikimedia.org/wikipedia/commons/1/15/Virat_Kohli_portrait.jpg"
    // }


    return (
        <div>
            {selectedPlayers.length == 0 ?
                <div className='text-center bg-slate-200 my-15 border p-20 rounded-2xl '>
                    <h2 className='font-semibold text-2xl'>No players selected yet</h2>
                    <p>please select player first</p>
                </div>
                :
                <div>
                    {
                        selectedPlayers.map((selectedPlayer, i) => <SelectedPlayerCard 
                        key={i} 
                        selectedPlayer={selectedPlayer}
                        deleteHandler={deleteHandler} ></SelectedPlayerCard>)
                    }
                </div>
            }
        </div>
    );
};

export default SelectedPlayers;