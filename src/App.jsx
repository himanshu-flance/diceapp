import { useEffect, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { Die } from "./components/Die";
import FireworksDisplay from "./components/FireworksDisplay";

const getRandomNumber = () => {
  return Math.ceil(Math.random() * 6);
};
let diceArray = [];
const setRandomNumber = () => {
  diceArray = [];
  for (let i = 0; i < 10; i++) {
    diceArray.push({ randomNumber: getRandomNumber(), isSelected: false });
  }
  return diceArray;
};

function App() {
  const [dice, SetDice] = useState(setRandomNumber());
  const [countOfRolls, setCountOfRolls] = useState(0);
  const [newGame, setNewGame] = useState(false);
  const [tenzies, setTenzies] = useState(false);

  useEffect(() => {
    const slectedCount = dice.filter((a) => a.isSelected === true);
    if (slectedCount.length === 10) {
      setNewGame(true);
      setTenzies(true);
    }
  }, [dice]);

  // useEffect(() => {
  //   if (tenzies) {
  //     const timer = setTimeout(() => setTenzies(false), 5000); // stop fireworks after 5s
  //     return () => clearTimeout(timer);
  //   }
  // }, [tenzies]);

  const setDicearray = () => {
    setCountOfRolls(countOfRolls + 1);
    SetDice(
      dice.map((value, index) =>
        value.isSelected === false
          ? { ...value, randomNumber: Math.ceil(Math.random() * 6) }
          : value
      )
    );
  };
  const newGameClick = () => {
    setNewGame(false);
    SetDice(setRandomNumber());
    setCountOfRolls(0);
    setTenzies(false);
  };
  const clickedDice = (i) => {
    const selectedDice = dice[i];
    const prevSelected = dice.filter((a) => a.isSelected === true);
    if (prevSelected.length === 0) {
      SetDice((prevState) =>
        prevState.map((diceValue, index) => {
          return index === i
            ? { ...diceValue, isSelected: !diceValue.isSelected }
            : diceValue;
        })
      );
    } else {
      const selectedDiceFound = prevSelected.filter(
        (a) => a.randomNumber !== selectedDice.randomNumber
      );
      if (selectedDiceFound.length === 0) {
        SetDice((prevState) =>
          prevState.map((diceValue, index) => {
            return index === i
              ? { ...diceValue, isSelected: !diceValue.isSelected }
              : diceValue;
          })
        );
      } else {
        alert("Only the matching dice! Select those with the same number!");
        return;
      }
    }
  };
  return (
    <>
      <main>
        {tenzies && <FireworksDisplay show={tenzies} />}
        <div style={{ textAlign: "left", fontSize: "20px" }}>
          <div style={{ textAlign: "center" }}>
            {newGame === true ? (
              <span
                style={{ fontWeight: "bold", fontSize: "25px", color: "green" }}
              >
                You Won!
              </span>
            ) : null}
          </div>
          {tenzies === true ? (
            <div>
              <br></br>
            </div>
          ) : (
            ""
          )}
          <span>
            <b>Total Rolls:&nbsp;&nbsp;{countOfRolls}</b>
          </span>
        </div>
        <br></br>
        <br></br>
        <div className="dice-container">
          {dice.map((value, index) => (
            <Die
              key={index}
              value={value}
              clickedDice={tenzies === false ? () => clickedDice(index) : ""}
            ></Die>
          ))}
        </div>
        <br></br>
        <br></br>
        {newGame === false ? (
          <button className="roll-dice" onClick={setDicearray}>
            Roll
          </button>
        ) : (
          <button className="roll-dice" onClick={newGameClick}>
            New Game!
          </button>
        )}
      </main>
    </>
  );
}

export default App;
