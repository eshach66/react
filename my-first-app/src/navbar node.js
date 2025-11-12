import React from "react";
function NAV(){

const student={
    name : 'esha' ,
    age : '20' ,
    class :'BSCS'
}
const mystyles={
    color: "blue" ,
    fontsize: "20px" ,
    backgroundColor:"light brown" ,
};
const mystyle={
    color: "blue" ,
    fontsize: "20px" ,
    backgroundColor: "lightgreen"
}
const x =10;
let y = "apple";
if (x< 20){
    y = "apple";
}
return (
    <>
    <h1> HELLO ESHA </h1>
    <h1>{student.name}</h1>
    <h1>{student.age}</h1>
    <h1 style={mystyles}> My book</h1> 
    <h1>apple</h1>
    <ul>
        <li>Home</li>
        <li>Services</li>
      <ol>
       
        <li styles= {mystyle}> Java Script</li>
        <li><a href="https://en.wikipedia.org/wiki/Main_Page">graphic designer</a></li>
        <li><a href="https://ru.wikipedia.org/wiki/%D0%97%D0%B0%D0%B3%D0%BB%D0%B0%D0%B2%D0%BD%D0%B0%D1%8F_%D1%81%D1%82%D1%80%D0%B0%D0%BD%D0%B8%D1%86%D0%B0">office managment </a></li>
        </ol>
    </ul>
    
    </>
)

}
export default NAV;