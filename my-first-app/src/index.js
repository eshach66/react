import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
// import App from './App';
// import Home from './home';
// import NAV from './navbar node';
// import Login  from './login';
// import AboutUs from './mystyle.js';
// import Style from './stylee.js';
// import CV from './cv.js';
// import Styled from './styleprops.js';
import Myapp from './router.js';
// import New from './css in js.js';
import Myweb from './homepage.js';
import AboutUs from './aboutus.js';
import Mycontact from './contactus.js';
import Web from './web.js';
// import reportWebVitals from './reportWebVitals';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
   <Myapp/>
   <Myweb/>
   <AboutUs/>
   <Mycontact/>
    {/* <New/>  */}
    {/* <Style/> */}
    {/* <CV/> */}
    {/* <Styled/> */}
    {/* <AboutUs/>
    // <Login/>
    <Home/>
    <NAV/> */}
    {/* <App /> */}
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
// reportWebVitals();
