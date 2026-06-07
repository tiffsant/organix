import "./App.css";
import MediaCard from "./components/MediaCard";

function App() {
  return (
    <div className="app">

      <header>
        <h1>Organix</h1>
        
        <p className="subtitulo">
          Organize seus hobbies
        </p>
      </header>

      <div className="busca-container">
        <input
          type="text"
          placeholder="🔎 Pesquisar título..."
          className="busca"
        />
      </div>

      <section className="estatisticas">
        <div className="box">
          <h2>📖 10</h2>
          <p> Em Andamento </p>
        </div>

        <div className="box">
          <h2>📅 6</h2>
          <p> Em espera </p>
        </div>

        <div className="box">
          <h2>📌 25</h2>
          <p> Próximos </p>
        </div>

        <div className="box">
          <h2>✅ 155</h2>
          <p> Concluídos </p>
        </div>

        <div className="box">
          <h2>💔 16</h2>
          <p> Dropados </p>
        </div>
      </section>

      <section className="acoes">
        <input
          type="text"
          placeholder="Adiconar à Lista..."
          />
        <button>Adicionar</button>
      </section>

      <h2 className="titulo-biblioteca">
        Minha Biblioteca
      </h2>

      <div className="galeria">

        <MediaCard
          titulo="Alchemy of Souls"
          categoria="Doramas"
          status="Concluído"
          imagem="https://tse4.mm.bing.net/th/id/OIP.NvTVCLzffz9QYRA5wOxgtwHaLH?w=960&h=1440&rs=1&pid=ImgDetMain&o=7&rm=3"
        />

        <MediaCard
          titulo="Serei A Matriarca Nesta Vida"
          categoria="Webtoons"
          status="Em Andamento"
          imagem="https://media.comikey.com/gazo/480/jpg/comics/rod6qD/a8ef499977c9.png"
        /> 

        <MediaCard
          titulo="A Silent Voice"
          categoria="Filmes"
          status="Concluído"
          imagem="https://1.bp.blogspot.com/-dHxpAozRMi0/XyB4AumoCLI/AAAAAAAAVc8/Wz-VfSVYfXgEsHMmEMfLfl1OPtCICl0tgCLcBGAsYHQ/s1600/a%2Bvoz%2Bdo%2Bsil%25C3%25AAncio.jpg"
        />

        <MediaCard
          titulo="From"
          categoria="Séries"
          status="Em Andamento"
          imagem="https://tse4.mm.bing.net/th/id/OIP.K7xMYH59CBetgq-Y87uJtgAAAA?rs=1&pid=ImgDetMain&o=7&rm=3"
        />

        <MediaCard
          titulo="O conto da aia"
          categoria="Livros"
          status="Próximos"
          imagem="https://m.media-amazon.com/images/I/91AHNAr638L._SL1500_.jpg"
        />
      </div>
    </div>
  );
}

export default App;
