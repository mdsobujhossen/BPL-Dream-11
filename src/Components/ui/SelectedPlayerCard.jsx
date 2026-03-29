import React from 'react';
import { MdDelete } from 'react-icons/md';

const SelectedPlayerCard = ({selectedPlayer, deleteHandler}) => {
    
    
    return (
        <div className='container mx-auto grid gap-5 mt-8'  >
            <div  className='flex items-center justify-between border-2 border-gray-300 p-10 rounded-lg'>
                <div className='flex items-center gap-6'>
                    <img src={selectedPlayer.player_img} alt="" className='max-h-20 max-w-20 rounded-md' />
                    <div>
                        <h3 className='font-semibold text-2xl mb-3'>{selectedPlayer.player_name}</h3>
                        <p className='text-[#131313]/60'>{selectedPlayer.player_type}</p>
                    </div>
                </div>
                <button onClick={() => deleteHandler(selectedPlayer)} className='btn text-red-500 text-2xl'><MdDelete></MdDelete></button>
                
            </div>
        </div>
    );
};

export default SelectedPlayerCard;