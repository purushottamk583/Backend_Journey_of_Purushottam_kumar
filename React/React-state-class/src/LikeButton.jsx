import {useState} from "react";


export default function LikeButton() {
    let [isLiked, setIsLiked] = useState(false);
    let [count, setCount] = useState(0);


    let clicked = () => {
        setIsLiked(!isLiked);
        setCount(count + 1);
    }

    let likeStyle = {
        color: isLiked ? "red" : "grey",
        cursor: "pointer"
    }
    

    return (
        <div>
            <h1>Like Count = {count}</h1>
            <p onClick={clicked} style={likeStyle}>
                {isLiked ? (
                    <i className="fa-solid fa-heart"></i>
                ) : (
                    <i className="fa-regular fa-heart"></i>
                )}
            </p>
        </div>
    )
}