import { BrowserRouter, Route, Routes } from "react-router-dom";
import NavBar from "./components/NavBar";
import ListaPerso from "./pages/ListaPerso";
import Juego from "./pages/Juego";
import "./App.css"

function App() {
  return (
    <BrowserRouter>

      <NavBar />

      <Routes>
        <Route path="/personajes" element={<ListaPerso />} />
        <Route path="/juego" element={<Juego />} />
      </Routes>

    </BrowserRouter>
  );
}

export default App;