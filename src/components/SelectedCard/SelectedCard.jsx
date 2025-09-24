import React from 'react';

const SelectedCard = ({player,removePlayer}) => {
    const handleRemove =()=>{
        removePlayer(player)
    }
    return (
        <div className='max-w-[1200px] mx-auto'>
        <div className='mt-4'>
           <div className='border-2 border-gray-400 p-3 rounded-xl flex justify-between items-center'>

           <div className='flex items-center'>
               <img className='h-[80px] w-[80px] rounded-xl' src={player["player-image"]} alt="" />
               <div className='ml-4'>
                   <h1 className='font-bold'>{player["player-name"]}</h1>
                   <p className='text-xs'>{player["batting-style"]}</p>
               </div>
           </div>
           <div>
               <button onClick={handleRemove} className='btn'>Delete</button>
           </div>
        </div>
   </div>
   </div>
    );
};

export default SelectedCard;