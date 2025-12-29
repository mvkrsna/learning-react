// rafce

import styled from "styled-components";

let contentStyle = {
  backgroundColor: "orange",
  color: "white",
};

const Button = styled.button`
  background: transparent;
  border-radius: 3px;
  border: 2px solid #bf4f74;
  color: #bf4f74;
  margin: 0 1em;
  padding: 0.25em 1em;
`;
const NewButton = styled.button`
  ackground: transparent;
  border-radius: 3px;
  border: 2px solid #bf4f74;
  color: #bf4f74;
  margin: 0.5em 1em;
  padding: 0.25em 1em;
`;

function printSomething(e) {
  // console.log("event information:", e);
  // console.log(e.target.innerText + " Clicked!");
  user = "Admin";
  console.log("User is now:", user);
}

function printNewButton(e) {
  // console.log("event information in New Button:", e);
  // console.log(e.target.innerText + " Clicked!");
  user = "Super Admin";
  console.log("User is now:", user);
}

let user = "Guest";

export const Content = (props) => {
  // console.log("Content component rendered");
  // console.log("Props Received:", props);
  return (
    <>
      <main>
        <h1 style={contentStyle}>{props.content + ": " + user}</h1>
        <Button onClick={printSomething}>Click Me!</Button>
        <NewButton
          onClick={(e) => {
            printNewButton(e);
          }}
        >
          Click New Button
        </NewButton>
      </main>
    </>
  );
};
