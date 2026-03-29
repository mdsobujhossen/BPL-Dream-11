import React, { useState } from 'react';
import { FaUser } from 'react-icons/fa';
import { IoFlagSharp } from 'react-icons/io5';
import { toast } from 'react-toastify';

const PlayerCard = ({ player, setCoins, coins, selectedPlayers, setSelectedPlayers }) => {
    const [isSelected, setIsSelected] = useState("false")
    const handleChoosePlayer = () => {
        if(coins < player.player_price){
            toast.warn(`dont have enough money to purchase ${player.player_name} `)
            return
        }
        else{
            toast(`${player.player_name} selected`)
            setCoins(coins - player.player_price);
        }
        const updateSelectedPlayers = [...selectedPlayers, player]
        setSelectedPlayers(updateSelectedPlayers)
        setIsSelected(true);
        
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
        <div className="card bg-base-100 shadow-sm border p-5">
            <figure className='rounded-lg max-h-80'>
                <img
                    src={player.player_img}
                    alt="img" />
            </figure>
            <div className="card-body space-y-4 m-0">
                <h2 className="card-title font-semibold text-[20px] m-0">
                    <FaUser></FaUser>
                    {player.player_name}
                </h2>
                <div className='flex justify-between items-center m-0'>
                    <div className='flex gap-2 items-center text-gray-500'>
                        <IoFlagSharp></IoFlagSharp>
                        <span>{player.player_country}</span>
                    </div>
                    <button className='btn btn-ghost font-normal max-w-full '>{player.player_type}</button>
                </div>
                <div className="divider m-0"></div>
                <div className='m-0'>
                    <span font-semibold>Ratings</span>
                </div>
                <div className='flex justify-between items-center font-semibold m-0'>
                    <p>{player.batting_style}</p>
                    <p className='text-right'>{player.bowling_style}</p>
                </div>
                <div className='flex justify-between items-center'>
                    <p className='font-bold'>Price:{player.player_price}</p>
                    <button onClick={handleChoosePlayer} className={`btn max-h-auto py-2 ${isSelected === true && "btn-disabled"}`}>{isSelected === true ? "selected" : "Choose Player"}</button>
                </div>
            </div>
        </div>
    );
};

export default PlayerCard;