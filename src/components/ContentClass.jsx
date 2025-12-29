import { Component } from "react";

export default class ContentClass extends Component {
  render() {
    return (
      <main>
        <h1 style={{ backgroundColor: "red", color: "white" }}>
          {this.props.contents}
        </h1>
      </main>
    );
  }
}
