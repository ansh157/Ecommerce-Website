import "./Item.css";
import { Link } from "react-router-dom";

export const Item = (props) => {
  return (
    <div className="item-card">
      <div className="item-image-container">
        <Link to={`/product/${props.id}`} ><img src={props.image} alt={props.name} /></Link>
      </div>
      <div className="item-details">
        <h3>{props.name}</h3>
        <span>{props.price}</span>
      </div>
    </div>
  );
};
