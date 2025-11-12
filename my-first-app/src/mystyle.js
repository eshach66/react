// import react from "react";
// function mystyle(){
//     return(
//         <h1 style={{color:"blue"}}> hello react</h1>
//     );
// }
// export default mystyle;
// import react from "react";
// import "./mystyle.css";
//  const buttonstyle= {
//     color: "blue",
//     backgroundcolor: "red",
//     fontsize : "30px",
//     margin : "20px",
//     padding: "20px",
//  }
//  return (
//     <h1 style={buttonstyle}>MY REACT APP</h1>
//  );
//  export defult mystyle;
 import react from "react";
//  import './mystyle.css';
 const AboutUs =() => {

    return(
        <div classname= "about-container">
<h1 className="about-heading">About Us Page</h1>
<p className="about-paragraph"> A computer is an electronic device that processes data and performs tasks according to a set of instructions called a program. It can store, retrieve, and manipulate information quickly and accurately, making it an essential tool in modern life.</p>
<button className="about-button">Click Me</button>

        </div>
    )
 }
 export default AboutUs;