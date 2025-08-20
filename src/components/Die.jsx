//Development
import diceSixBlack from "../assets/images/Six-Black-512.png";
import diceSixWhite from "../assets/images/Six-White-512.png";
import diceFiveBlack from "../assets/images/Five-Black-512.png";
import diceFiveWhite from "../assets/images/Five-White-512.png";
import diceFourBlack from "../assets/images/Four-Black-512.png";
import diceFourWhite from "../assets/images/Four-White-512.png";
import diceThreeBlack from "../assets/images/Three-Black-512.png";
import diceThreeWhite from "../assets/images/Three-White-512.png";
import diceTwoBlack from "../assets/images/Two-Black-512.png";
import diceTwoWhite from "../assets/images/Two-White-512.png";
import diceOneBlack from "../assets/images/One-Black-512.png";
import diceOneWhite from "../assets/images/One-White-512.png";

export const Die = (props) => {
  const selectedNumber = props.value.randomNumber;
  let background = null;
  if (selectedNumber === 6) {
    background = props.value.isSelected ? diceSixBlack : diceSixWhite;
  } else if (selectedNumber === 5) {
    background = props.value.isSelected ? diceFiveBlack : diceFiveWhite;
  } else if (selectedNumber === 4) {
    background = props.value.isSelected ? diceFourBlack : diceFourWhite;
  } else if (selectedNumber === 3) {
    background = props.value.isSelected ? diceThreeBlack : diceThreeWhite;
  } else if (selectedNumber === 2) {
    background = props.value.isSelected ? diceTwoBlack : diceTwoWhite;
  } else if (selectedNumber === 1) {
    background = props.value.isSelected ? diceOneBlack : diceOneWhite;
  }
  return (
    <>
      <button
        onClick={props.clickedDice}
        style={{
          //backgroundColor: props.value.isSelected ? "green" : "white",
          backgroundImage: `url(${background})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          //width: "60px",
          //height: "60px",
          border: "none",
          //margin: "5px",
          color: "transparent", // hides number if not needed
          fontSize: "20px",
        }}
      >
        {props.value.randomNumber}
      </button>
    </>
  );
};
