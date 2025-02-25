import { useState } from 'react'
import './App.css'
import StartPage from './components/StartPage'
import MainComp from './components/MainComp';
function App() {
  const [game, setGame] = useState( ); 
  
    const toggleGame = () => {
      // true <-> false
      setGame((isprev) => !isprev);
    };
  return <>{game ? <MainComp /> : <StartPage toggle={toggleGame} />}</>;
}

export default App
