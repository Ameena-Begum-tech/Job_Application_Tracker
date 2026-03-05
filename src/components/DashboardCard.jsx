import React from "react";

function DashboardCard({title,value}){

  return(

    <div style={{
      border:"1px solid #ddd",
      padding:"20px",
      width:"200px",
      borderRadius:"10px",
      textAlign:"center"
    }}>

      <h3>{title}</h3>
      <p>{value}</p>

    </div>

  );

}

export default DashboardCard;