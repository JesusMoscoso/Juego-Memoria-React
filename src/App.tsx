import { BrowserRouter, Route, Routes } from "react-router-dom";
import NavBar from "./components/NavBar";
import ListaPerso from "./pages/ListaPerso";
import Juego from "./pages/Juego";
import "./estilos/App.css";
import Preguntas from "./components/Preguntas";


function App() {
  return (
    <BrowserRouter>
      <NavBar />

      <Routes>
        <Route path="/personajes" element={<ListaPerso />} />
        <Route path="/juego" element={<Juego />} />
        <Route path="/preguntas" element={<Preguntas/>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
