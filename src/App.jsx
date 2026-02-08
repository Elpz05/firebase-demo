import { useState, useEffect } from "react";
import { ref, onValue } from "firebase/database";
import { database } from "./firebase-config";
import "./App.css"; // Importa los estilos

function App() {
  const [datosAulas, setDatosAulas] = useState(
    Array.from({ length: 10 }, () => ({ temperatura: "Cargando...", humedad: "Cargando..." }))
  );

  useEffect(() => {
    for (let i = 0; i < 10; i++) {
      const aulaNum = i + 1;
      const temperaturaRef = ref(database, `prueba-c22b5/Aula${aulaNum}/Temperatura`);
      const humedadRef = ref(database, `prueba-c22b5/Aula${aulaNum}/Humedad`);

      onValue(temperaturaRef, (snapshot) => {
        const temperatura = snapshot.val() || "No disponible";
        setDatosAulas((prev) => {
          const newDatos = [...prev];
          newDatos[i] = { ...newDatos[i], temperatura };
          return newDatos;
        });
      });

      onValue(humedadRef, (snapshot) => {
        const humedad = snapshot.val() || "No disponible";
        setDatosAulas((prev) => {
          const newDatos = [...prev];
          newDatos[i] = { ...newDatos[i], humedad };
          return newDatos;
        });
      });
    }
  }, []);

  return (
    <div className="container">
      <div className="header"><h1>Aulas del Edificio Dr. Rene Castro Morales</h1></div>
      {datosAulas.map((aula, index) => (
        <div key={index} className="aula-box">
          <h1 className="aula-title">Aula {index + 1}:</h1>
          <div className="data-box">
            <p><span>Temperatura:</span> {aula.temperatura}°C</p>
            <p><span>Humedad:</span> {aula.humedad}%</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default App;
