import { useState } from "react";
import "./App.css";

function App() {
  const [nome, setNome] = useState("");
  const [saudacao, setSaudacao] = useState("");

  function handleSaudar() {
    if (nome.trim() === "") {
      setSaudacao("Por favor, digite seu nome!");
    } else {
      setSaudacao(`Olá, ${nome}!`);
    }
  }

  return (
    <div className="container">
      <h1>Bem-vindo!</h1>
      <input
        type="text"
        value={nome}
        onChange={(e) => setNome(e.target.value)}
        placeholder="Digite seu nome..."
        className="input-nome"
      />
      <button onClick={handleSaudar} className="btn-saudar">
        Saudar
      </button>
      {saudacao && <div className="saudacao">{saudacao}</div>}
    </div>
  );
}

export default App;
