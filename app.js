import React from "react";
import ReactDom from "react-dom/client";

const heading = React.createElement("h1", {}, "Namaste react");
const root = ReactDom.createRoot(document.getElementById("root"));

const Heading = () => <h1>Namaste React from Component</h1>;
console.log(Heading());
root.render(heading);
console.log(heading);
