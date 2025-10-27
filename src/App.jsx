import Die from "./Die";
import React from "react";
import { nanoid } from "nanoid";

function App() {
  const [dice, setDice] = React.useState(()=> generateAllNewDice());

  const gamewon = dice.every(die => die.isHeld) && dice.every(die => die.value === dice[0].value)

  function generateAllNewDice() {
    return new Array(10)
      .fill(0)
      .map(() => ({
        value: Math.ceil(Math.random() * 6),
        isHeld: false,
        id: nanoid(),
      }));
  }
  function Roll() {
    if(!gamewon){
      setDice(oldDice => {
      return oldDice.map(die => {
        if(die.isHeld===false){
          return {...die,value:Math.ceil(Math.random() * 6)}
        }else{
          return die
        }
      })
    });

    }else{
            setDice(generateAllNewDice());
    }
    
  }
  function Hold(id){
    setDice(prevState => {
      return prevState.map(die => {
        if(die.id===id){
          return {...die,isHeld :!die.isHeld}
        }else{
          return die
        }
      })
    })
  }

  const diceElements = dice.map((dieObj) => (
    <Die id={dieObj.id} key={dieObj.id} value={dieObj.value} isHeld={dieObj.isHeld}  Hold={Hold}/>
  ));

  

  return (
    <main>
      <div className="dice-container">{diceElements}</div>
      <button className="roll-dice" onClick={Roll}>
        {gamewon ? "NEW GAME":"ROLL"}
      </button>
    </main>
  );
}

export default App;
