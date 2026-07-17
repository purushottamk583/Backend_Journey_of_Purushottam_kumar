import { useState } from "react";
import { genTicket, sum } from "./Helper";
import "./Lottery.css"
import Ticket from "./Ticket";
import Button from "./Button";


export default function Lottery({n=3, winCondition}) {

    let [ticket, setTicket] = useState(genTicket(3));
    let isWinning = winCondition(ticket);

    let buyTicket = () => {
        setTicket(genTicket(n));
    };

    return(
        <div className="body">
            <h1>Lottery Game</h1>
             
            <Ticket ticket={ticket} />
            
            
            <Button action={buyTicket}/>
            <h3>{isWinning && "Congratulations, you won!!!"}</h3>
        </div>
    )
}