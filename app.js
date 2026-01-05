
//const heading = React.createElement("h1", {}, "Hello World From React.js");
//const root = ReactDOM.createRoot(document.getElementById("root")); //This is the place where all react elements are rendered
//root.render(heading);

//const parent = React.createElement(
   // "div",
    //{id:"parent"},
    //React.createElement(
      //  "div",
        //{id:"child"},
        //React.createElement("h1", {}, "I'm Heading TAG inside child div ")
        const parent = React.createElement("div", {id:"parent"},[
        React.createElement("div", {id: "child"},[
            React.createElement("h1", {}, "I'm heading 1"),
            React.createElement("h2", {}, "I'm heading 2"),
        ]),
                React.createElement("div", {id: "child2"},[
            React.createElement("h1", {}, "I'm heading 1"),
            React.createElement("h2", {}, "I'm heading 2"),

        ]),
    ]);
    
console.log(parent);
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(parent);


