import React from "react";

function Dashboard({ agencies }) {

const available = agencies.filter(
  (agency) => agency.status === "Available"
).length;

const limited = agencies.filter(
  (agency) => agency.status === "Limited"
).length;

const out = agencies.filter(
  (agency) => agency.status === "Out of Stock"
).length;

return(

<div style={{
display:"flex",
justifyContent:"center",
gap:"20px",
margin:"20px"
}}>

<div style={{
background:"#16a34a",
color:"white",
padding:"15px",
borderRadius:"8px",
width:"180px"
}}>
<h3>Available</h3>
<p>{available}</p>
</div>

<div style={{
background:"#f59e0b",
color:"white",
padding:"15px",
borderRadius:"8px",
width:"180px"
}}>
<h3>Limited</h3>
<p>{limited}</p>
</div>

<div style={{
background:"#dc2626",
color:"white",
padding:"15px",
borderRadius:"8px",
width:"180px"
}}>
<h3>Out of Stock</h3>
<p>{out}</p>
</div>

</div>

);

}

export default Dashboard;