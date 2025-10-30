import React, { useState } from "react";
import Tours from "./component/Tours";
import data from "./data";
import "./index.css";

function refresh(){
  window.location.reload();
}


const App = () => {
  const [tours,setTours]=useState(data);

  function buttonHandler(id){
    const newTours=tours.filter((tour)=>tour.id!==id);
    setTours(newTours); 
        
  }
  if(tours.length===0){
    return(
      <div className="center">
        <div className="last">
        <h3>No tours Left</h3>
        <button className="refresh" onClick={refresh}>Refresh</button>
      </div>
      </div>
      
    );
  }
  
  return(
  
    <div> 
      <Tours tours={tours} buttonHandler={buttonHandler}></Tours>
    </div>
    
  )

  
  

};

export default App;
