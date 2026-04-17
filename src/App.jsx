import "./App.css";
import foto from "./assets/mcryan.jpeg.jfif";

export default function App() {
  return (
    <div >

 
      <div className="foto">
          <img src={foto} alt="Foto" className="imagem"></img>

      </div>

      <div className="tela">

        <div className="titulo">
          <div>
            <h1>MC RYAN</h1>
            <p>Ryan Santana dos Santos </p>
          </div>

    
        </div>

        <p className="texto">
          Ryan Santana dos Santos, mais conhecido como MC Ryan SP, é um cantor e compositor brasileiro. Ao final de 2022 atingiu a marca de dez milhões de ouvintes na plataforma Spotify. Em abril de 2026, foi preso pela Polícia Federal no âmbito da Operação Narcofluxo.
        </p>

        <button className="botao">OUVIR AGORA!</button>

      </div>

    </div>

  );
}
