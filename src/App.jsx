import './App.css'
import { Routes, Route } from 'react-router-dom';
import PokeList from './components/PokeList/pokeList';
import PokemonDetail from './components/PokeDetail/PokeDetail';


function App() {
  return (
    <Routes>
      <Route path="/" element={<PokeList />} />
      <Route path="/pokemon/:id" element={<PokemonDetail />} />
      <Route path="/*" element={<p>NOT FOUND</p>} />
    </Routes>
  )

}

export default App
