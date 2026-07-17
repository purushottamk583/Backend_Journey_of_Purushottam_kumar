import TicketNum from "./TicketNum"
import "./Ticket.css"

export default function Ticket({ticket}){
    return(
        <div className="ticket">
            <h6>Ticket</h6>
            &nbsp;
            {ticket.map((num, idx) => (
                <TicketNum num={num} key={idx} />
            ))}
        </div>
    )
}