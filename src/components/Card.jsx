import React from "react";
import { Bookmark } from "lucide-react";
const Card = (props) => {
  return (
    
      <div className="card">
        <div className="top">
          <img src={props.src} />
          <button>
            Save <Bookmark size={20} fill="black"/>
          </button>
        </div>
        <div className="center">
          <h2>
            {props.companyName} <span>{props.postDate}</span>
          </h2>
          <h1>{props.role}</h1>
          <div className="buttons">
            <button>{props.tag1}</button>
            <button>{props.tag2}</button>
          </div>
        </div>
        <hr/>
        <div className="bottom">
          <div className="price">
            <h3>${props.pay}/hr</h3>
            <p>{props.location}</p>
          </div>
          <button>Apply now</button>
        </div>
      </div>                
    
  );
};

export default Card;
