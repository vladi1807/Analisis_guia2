import { useState } from "react";

function TemperatureConverter() {
  const [temperature, setTemperature] = useState("");
  const [type, setType] = useState("CtoF");
  const [result, setResult] = useState(null);

  const convert = () => {
    let value = parseFloat(temperature);
    if (isNaN(value)) return;

    if (type === "CtoF") {
      setResult((value * 9) / 5 + 32);
    } else {
      setResult(((value - 32) * 5) / 9);
    }
  };

  return (
    <div>
      <h2>Conversor de Temperatura</h2>

      <input
        type="number"
        placeholder="Ingrese temperatura"
        value={temperature}
        onChange={(e) => setTemperature(e.target.value)}
      />

      <select onChange={(e) => setType(e.target.value)}>
        <option value="CtoF">Celsius a Fahrenheit</option>
        <option value="FtoC">Fahrenheit a Celsius</option>
      </select>

      <button onClick={convert}>Convertir</button>

      {result !== null && <p>Resultado: {result.toFixed(2)}</p>}
    </div>
  );
}

export default TemperatureConverter;
