import { useState } from "react";
import Header from "./components/Header";
import Formulario from "./components/Formulario";
import ListaCitas from "./components/ListaCitas";
import "./App.css";

function App() {

  
  const [citas, setCitas] = useState([
    {
      mascota: "Nina",
      dueño: "Martin",
      fecha: "2021-08-05",
      hora: "08:20",
      sintomas: "Le duele la pierna"
    }
  ]);

  return (
    <div className="container">
      
      <Header />

      <div className="row">
        
        {/* FORMULARIO */}
        <div className="one-half column">
          <Formulario />
        </div>

        {/* LISTADO */}
        <div className="one-half column">
          <ListaCitas citas={citas} />
        </div>

      </div>

    </div>
  );
}

export default App;