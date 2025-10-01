import "./Tarjeta.css"

function Tarjeta (props){
  console.log(props.imagen);
  return (
    <div className="tarjeta">
      <h2>{props.nombre}</h2>
      <h3>{props.profesion}</h3>
      <img src={props.imagen} alt={"Imagen de " + props.nombre}></img>
      <p>{props.descripcion}</p>
    </div>
  )
}

export default Tarjeta;