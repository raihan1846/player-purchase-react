import React, { use } from 'react';

import PlayerCard from '../PlayerCard/PlayerCard';
const AvailablePlayers = ({ playerPromise,setAvaiableBalance,availableBalance,purchasePlayers,setPurchasePlayer}) => {
    const playerData = use(playerPromise)
    return (
        <div className='max-w-[1200px] mx-auto mt-4 grid grid-cols-1 md:grid-cols-3 gap-3'>
            {
                playerData.map(player => <PlayerCard purchasePlayers={purchasePlayers} setPurchasePlayer={setPurchasePlayer} availableBalance={availableBalance} setAvaiableBalance={setAvaiableBalance} player={player}></PlayerCard>)
            }

        </div>
    );
};

export default AvailablePlayers;