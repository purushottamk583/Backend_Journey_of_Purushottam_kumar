import { useEffect, useState } from "react";

export default function Joker(){
    let [joke, setjoke] = useState({});

    const URL = "https://official-joke-api.appspot.com/random_joke";

    const getNewJoke = async() => {
        let response = await fetch(URL);
        let jsonResponse = await response.json();
        setjoke({setup: jsonResponse.setup, punchline: jsonResponse.punchline});
    }

    useEffect(() => {
            async function getNewFirstJoke() {
            let response = await fetch(URL);
            let jsonResponse = await response.json();
            setjoke({setup: jsonResponse.setup, punchline: jsonResponse.punchline});
        }
        getNewFirstJoke();
    }, []);

    

    return(
        <div>
            <h3>Joker!</h3>
            <h5>{joke.setup}</h5>
            <p>{joke.punchline}</p>
            <br></br>
            <button onClick={getNewJoke}>get joke</button>
        </div>
    );
}