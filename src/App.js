import React, { Component } from "react";
import "./App.css";

class App extends Component {
  state = {
    playerchoice: null,
    compchoice: null,
    result: "",
    // input: true,
  };

  handlePlayer = (choice, animation) => {
    const playerchoice = { value: choice, anime: animation };
    this.setState({ playerchoice }, () => this.handlecomp());
  };

  handlecomp = () => {
    const comp = Math.random();
    let compchoice = {};

    if (comp < 0.4) {
      compchoice = { value: "rock", anime: "✊" };
    } else if (comp < 0.7) {
      compchoice = { value: "paper", anime: "✋" };
    } else {
      compchoice = { value: "scissor", anime: "✌" };
    }

    this.setState({ compchoice }, () => this.handleresult());
  };

  handleresult = () => {
    const { playerchoice, compchoice } = this.state;
    let result = "";

    if (playerchoice.value === compchoice.value) {
      result = "Game draw";
    } else if (
      (playerchoice.value === "rock" && compchoice.value === "scissor")||
      (playerchoice.value === "paper" && compchoice.value === "rock") ||
      (playerchoice.value === "scissor" && compchoice.value === "paper")
    ) 

    {
      result = "player win"
    } else {
      result = "you lose computer is win!"
    }
   
    this.setState({ result });

  };

  render() {
    const { playerchoice, compchoice, result } = this.state;
    let resultClass="result-box"
    if (result === "you lose computer is win!") {
      resultClass += " result-box-red";
    } else if (result === "player win") {
      resultClass += " result-box-green";
    } else if (result === "Game draw") {
      resultClass += " result-box-blue";
    }
    return (
      <>
        <div className="container">
          <h1>Rock paper scissor</h1>
          <div>
            <button
              className="signs"
              onClick={() => this.handlePlayer("rock", "✊")}
            >
              ✊
            </button>
            <button
              className="signs"
              onClick={() => this.handlePlayer("paper", "✋")}
            >
              ✋
            </button>
            <button
              className="signs"
              onClick={() => this.handlePlayer("scissor", "✌")}
            >
              ✌
            </button>
          </div>

          <div className="lp">
            <p>Player Choice: {playerchoice ? playerchoice.anime : "-"}</p>
            <p>Computer Choice: {compchoice ? compchoice.anime : "-"}</p>
          </div>
          <div>
    <div className={resultClass}>
      <h2>{result}</h2>
    </div>
    
          </div>
        </div>
      </>
    );
  }
}

export default App;
