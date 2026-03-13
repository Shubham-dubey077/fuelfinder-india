import React from "react";

function StatusFilter({ onFilter }) {

return(

<div style={{margin:"20px"}}>

<select onChange={(e)=>onFilter(e.target.value)}>

<option value="All">All</option>
<option value="Available">Available</option>
<option value="Limited">Limited</option>
<option value="Out of Stock">Out of Stock</option>

</select>

</div>

);

}

export default StatusFilter;