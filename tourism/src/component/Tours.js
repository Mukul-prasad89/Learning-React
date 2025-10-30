
import React from "react";
import Card from "./card";
function Tours({tours,buttonHandler}){
    return(
        <div className="container">
            <div >
                <h2 className="heading">Plan With Joy</h2>
            </div>
            <div className="class-container">
                {
                    tours.map((tour)=>{
                        return(
                            <Card {...tour} button={buttonHandler} ></Card>

                        )
                    })
                }
                

            </div>
            
        </div>
    )
}
export default Tours;