import { useState } from "react";

export default function LudoBoard() {
    let [moves, setMoves] = useState({
        blue: 0,
        yellow: 0,
        green: 0,
        red: 0
    });

    let [arr, setArr] = useState(["no moves yet"]);

    // setArr((prevArr) => {
    //     return [...prevArr, "blue moved"];
    //     console.log(arr);
    // });

    return (
        <div>
            <p>Game Begins!</p>
            <p>Moves History: {arr}</p>
            <div className="board">
                <p>Blue moves = {moves.blue}</p>
                <button style={{ backgroundColor: 'lightblue', color: "black" }} onClick={() => {
                    setMoves({...moves, blue: moves.blue + 1});
                    setArr((prevArr) => [...prevArr, " blue moved"]);
                }}>+1</button>
                <p>Yellow moves = {moves.yellow}</p>
                <button style={{ backgroundColor: 'lightyellow', color: "black" }} onClick={() => {
                    setMoves({...moves, yellow: moves.yellow + 1});
                    setArr((prevArr) => [...prevArr, " yellow moved"]);
                }}>+1</button>
                <p>Green moves = {moves.green}</p>
                <button style={{ backgroundColor: 'lightgreen', color: "black" }} onClick={() => {
                    setMoves({...moves, green: moves.green + 1});
                    setArr((prevArr) => [...prevArr, " green moved"]);
                }}>+1</button>
                <p>Red moves = {moves.red}</p>
                <button style={{ backgroundColor: 'lightcoral', color: "black" }} onClick={() => {
                    setMoves({...moves, red: moves.red + 1});
                    setArr((prevArr) => [...prevArr, "red moved"]);
                }}>+1</button>
            </div>
        </div>
    )
}