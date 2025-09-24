import React, { useState } from 'react';
import grouImg1 from '../../assets/Group.png'
import grouImg2 from '../../assets/Group-2.png'
import {toast} from 'react-toastify';
const PlayerCard = ({player,setAvaiableBalance, availableBalance, purchasePlayers,setPurchasePlayer}) => {
    const [isSelected, setIsSelected] = useState(false);
    const handleSelected = (playerData) =>{
        const playerPrice = parseInt(playerData["price"].split("USD").join("").split(",").join(""));
        if(availableBalance < playerPrice){
            toast("Not Enough Price")
            return
        }
        if (purchasePlayers.length === 6) {
            toast("Six Player Already Selectd")
            return
        }
        setIsSelected(true)
        setAvaiableBalance(availableBalance - playerPrice);
        setPurchasePlayer([...purchasePlayers, player])
    }
    return (
        <div className="card bg-base-100 shadow-sm p-3">
        <figure>
            <img
                src={player["player-image"]}
                alt="Shoes"
                className='w-full h-[300px] object-cover'
            />
        </figure>
        <div className="card-body">
            <div className='flex items-center'>
                <img src={grouImg1} className='w-[20px] h-[20px]' alt="" />
                <h2 className="card-title ml-2">{player["player-name"]}</h2>
            </div>
            <div className='flex justify-between border-b-2 border-gray-400'>
                <div className='flex items-center'>
                    <img src={grouImg2} className='w-[20px] h-[20px]' alt="" />
                    <span className='ml-3'>{player["player-country"]}</span>

                </div>
                <button className='btn'>
                    {player["playing-role"]}
                </button>
            </div>
            <div className='flex justify-between font-bold'>
                <span>Ratting</span>
                <span>{player["rating"]}</span>
            </div>
            <div className='flex justify-between items-center'>
                <span className='font-bold'>{player["batting-style"]}</span>
                <span>{player["bowling-style"]}</span>
            </div>
            <div className='flex justify-between'>

                <div className='flex items-center font-bold'>
                    <span className='mr-2'>Price:</span>
                    <span>${player["price"]}</span>
                </div>
                <button disabled={isSelected} onClick={()=> {handleSelected(player)}} className='btn'>
                    {isSelected === true ? "Selected" : "Choose Player"}
                </button>
            </div>
        </div>
    </div>
    );
};

export default PlayerCard;