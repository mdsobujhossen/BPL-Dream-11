import React, { use, useState } from 'react';
import AvailablePlayers from './availablePlayers/AvailablePlayers';
import SelectedPlayers from './selectedPlayers/SelectedPlayers';


const Players = ({playersPromise, setCoins, coins}) => {
    const players = use(playersPromise)

    const [selectedType, setSelectedType] = useState("available")
    const btnClicked = (btnType) => {
        setSelectedType(btnType)
    }

    const [selectedPlayers, setSelectedPlayers] = useState([])

    return (
        <div className='container mx-auto'>
            <div className='flex items-center justify-between mt-10'>
                {selectedType == "available" ? <h3 className='font-bold text-3xl'>Available Players</h3> : <h3 className='font-bold text-3xl'>Selected Players ({selectedPlayers.length}/{players.length})</h3>}
                <div className=''>
                    <button onClick={() => btnClicked("available")} className={`btn border-none font-semibold text-xl ${selectedType == "available"&&"bg-[#E7FE29]"} rounded-r-none text-black`}>Available</button>
                    <button onClick={() => btnClicked("selected")} className={`btn border-none font-semibold ${selectedType == "selected"&&"bg-[#E7FE29]"} text-xl rounded-l-none  text-black`}>Selected({selectedPlayers.length})</button>
                </div>
            </div>
            {selectedType == "available" ? <AvailablePlayers 
            players={players} 
            setCoins={setCoins} 
            coins={coins} 
            selectedPlayers={selectedPlayers} 
            setSelectedPlayers={setSelectedPlayers}></AvailablePlayers> :
            <SelectedPlayers 
            selectedPlayers={selectedPlayers} 
            setSelectedPlayers={setSelectedPlayers}
            setCoins={setCoins} 
            coins={coins}></SelectedPlayers>}
        </div>
    );
};

export default Players;