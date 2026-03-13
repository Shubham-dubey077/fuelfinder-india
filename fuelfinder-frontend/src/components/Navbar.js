import React from "react";

function Navbar(){

return(

<div style={{
background:"#0f172a",
color:"white",
padding:"15px",
display:"flex",
justifyContent:"space-between"
}}>

<h2>FuelFinder</h2>

<div>

<span style={{marginRight:"20px"}}>Home</span>
<span style={{marginRight:"20px"}}>Agencies</span>
<span>About</span>

</div>

</div>

);

}

export default Navbar;