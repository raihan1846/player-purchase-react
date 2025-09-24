
import './App.css'
import { ToastContainer } from 'react-toastify';
import AvailablePlayers from './components/AvailablePlayers/AvailablePlayers'
import SelectedPlayers from './components/SelectedPlayers/SelectedPlayers'
import Navbar from './components/Navbar/Navbar'
import { Suspense, useState } from 'react'

const fetchPlayers = async () =>{
  const res = await fetch('/players.json')
  return res.json()
}
const playerPromise = fetchPlayers();

function App() {
  const [toggle, setToggle] = useState(true);
  const [availableBalance, setAvaiableBalance] = useState(60000000);
  const [purchasePlayers, setPurchasePlayer] = useState([])
  const removePlayer = (p)=>{
    const filterdData = purchasePlayers.filter(ply=>ply["player-name"] !== p["player-name"])
    setPurchasePlayer(filterdData)
    setAvaiableBalance(availableBalance + parseInt(p["price"].split("USD").join("").split(",").join("")))
  }

  return (
    <>
     <Navbar availableBalance={availableBalance}></Navbar>
     <div className='max-w-[1200px] mx-auto items-center mt-7'>
     <div className='flex justify-between'>
      <div>
           <h1 className='font-bold text-2xl'>{toggle === true ? "Available Players":`Selected Player (${purchasePlayers.length}/6)`}</h1>
      </div>
      <div className='flex font-bold'>
        <button onClick={()=>setToggle(true)} className={`btn py-3 px-4 border-1 border-gray-400 rounded-l-2xl border-r-0 ${toggle === true ? "bg-[#E7FE29]" : ""}`}>Available</button>
        <button onClick={()=>setToggle(false)} className={`btn py-3 px-4 border-1 border-gray-400 rounded-r-2xl border-l-0 ${toggle === false ? "bg-[#E7FE29]" : ""}`}>Selected <span>({purchasePlayers.length})</span></button>
      </div>
     </div>
     </div>
     {
      toggle === true ? <Suspense fallback={<span className="loading loading-spinner loading-xl"></span>}>
      <AvailablePlayers purchasePlayers={purchasePlayers} setPurchasePlayer={setPurchasePlayer} availableBalance={availableBalance} setAvaiableBalance={setAvaiableBalance} playerPromise={playerPromise}></AvailablePlayers>
     </Suspense> : <SelectedPlayers removePlayer={removePlayer} purchasePlayers={purchasePlayers}></SelectedPlayers>
     }
     <ToastContainer />
    </>
  )
}

export default App
