import React, { useState } from "react";

function MiContador() {
  const [count, setCount] = useState(0);
  const [mensaje, setMensaje] = useState(" Empieza a interactuar!");

  const incrementar = () => {
    if (count < 10) {
      setCount(count + 1);
      setMensaje("¡Sigue adelante!");
    } else {
      setMensaje(" ¡Llegaste al tope! (máximo 10)");
    }
  };

  const decrementar = () => {
    if (count > 0) {
      setCount(count - 1);
      setMensaje(" Bajaste un número.");
    } else {
      setMensaje(" No puedes bajar de 0.");
    }
  };

  const reiniciar = () => {
    setCount(0);
    setMensaje(" Contador reiniciado.");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Contador Dinámico</h1>
      <h2>{count}</h2>
      <p>{mensaje}</p>

      <div style={{ marginTop: "20px" }}>
        <button onClick={incrementar} disabled={count >= 10}>
          Incrementar
        </button>
        <button onClick={decrementar}>Decrementar</button>
        <button onClick={reiniciar}>Reiniciar</button>
      </div>
    </div>
  );
}

export default MiContador;
