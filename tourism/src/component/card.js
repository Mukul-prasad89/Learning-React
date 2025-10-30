import React, { useState } from "react";

function Card({ id, image, info, price, name, button }) {
    const [readmore, setReadmore] = useState(false);
    
    function readMoreHandler() {
        setReadmore(!readmore);
    }

    const description = readmore ? info : `${info.substring(0, 100)}...`;

    return (
        <div className="card">
            <img src={image} className="image" alt={name} />
            <div>
                <div className="tour-details">
                <h4 className="price">₹ {price}</h4>
                <h4 className="name">{name}</h4>
            </div>
            
            <div className="info">
                {description}
                <span className="read-more" onClick={readMoreHandler}>
                    {readmore ? ` show less` : ` show more`}
                </span>
            </div>
            
            <button className="button" onClick={() => button(id)}>
                Not interested
            </button>
            </div>
            
        </div>
    );
}

export default Card;

