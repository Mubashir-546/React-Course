import React from "react";
import ReactDOM from 'react-dom/client';

// const heading = React.createElement(
//     "h1",
//     {
//       id: "title",
//     },
//     "heading"
//   );
//   const heading1 = React.createElement(
//     "h1",
//     {
//       id: "title",
//     },
//     "heading1"
//   );
  
//   const container = React.createElement(
//     "div",
//     {
//       id: "container",
//     },
//     [heading, heading1]
//   );
  
//   // create root using createRoot
//   const root = ReactDOM.createRoot(document.getElementById("root"));
//   // passing react element inside root
//   root.render(container);

// const heading = React.createElement("h1",{id : "heading"},"Learning React🚀");
// console.log(heading);

const Title = () => 
        (<h1 className="header" tabIndex="5"> Creating react element with jsx</h1>);


const root = ReactDOM.createRoot(document.getElementById("root"));

//  React Functional based components

// const ComponentName = () => {
//         return <h2>It is Functional based component</h2>
// }

//  Another way of writing functional components
//Component Composition

const ComponentName2 = () => (
        <div id="container">
        <Title/>
        <h3 className = "heading">Another way of writing functional based components</h3>;
        </div>
);
root.render(<ComponentName2/>);