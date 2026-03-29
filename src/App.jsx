
import { Suspense, useState } from 'react'
import './App.css'
import Banner from './Components/Home page/Banner/Banner'
import Players from './Components/Home page/Players/Players'
import NavBar from './Components/NavBar/NavBar'
import { ToastContainer } from 'react-toastify'

const fetchPlayers = async () => {
  const res = await fetch('/playerData.json')
  return res.json()
}


function App() {
  const [coins, setCoins] = useState(50000)

  const playersPromise = fetchPlayers()
  return (
    <>
      <NavBar coins={coins}></NavBar>
      <Banner></Banner>
      <Suspense fallback={<span className="loading loading-spinner text-error"></span>}>
        <Players playersPromise={playersPromise} coins={coins} setCoins={setCoins}></Players>
      </Suspense>

      {/* raect toastify */}
      <ToastContainer />
    </>
  )
}

export default App
