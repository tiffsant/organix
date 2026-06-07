import "./MediaCard.css";

function MediaCard(props) {
  return (
    <div className="card">

      <img
        src={props.imagem}
        alt={props.titulo}
      />

      <div className="card-info">

        <h3>{props.titulo}</h3>

        <p>
          <strong>Categoria</strong>
          <br />
          {props.categoria}
        </p>

        <p>
          <strong>Status</strong>
          <br />
          {props.status}
        </p>

      </div>

    </div>
  );
}

export default MediaCard;