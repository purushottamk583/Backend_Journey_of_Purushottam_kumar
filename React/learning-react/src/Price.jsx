export default function Price({oldPrice, newPrice}) {

    let styles = {
        backgroundColor: "#e0c367",
        height: "30px",
        width: "200px",
        borderBottomLeftRadius: "10px",
        borderBottomRightRadius: "10px",
    }

  return (
    <div style={styles}>
      <span style={{textDecoration: "line-through"}}>{oldPrice}</span>
      &nbsp;&nbsp;
      <span style={{fontWeight: "bold"}}>{newPrice}</span>
    </div>
  );
}