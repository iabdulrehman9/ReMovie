import Home from './pages/Home';
import MovieCard from './components/MovieCard'
import Favourite from './pages/Favourite';
import {Routes, Route} from "react-router-dom"
import {MovieProvider} from "./context/MovieContext"
import NavBar from "./components/NavBar"
import "./css/App.css"

const App = () => {
  return (
    <MovieProvider>
      <NavBar />
    <main className="main-content">
      <Routes>
        <Route path='/' element={<Home />}/>
        <Route path='/favourite' element={<Favourite />}/>
      </Routes>
    </main>
    </MovieProvider>
  )
}

export default App
