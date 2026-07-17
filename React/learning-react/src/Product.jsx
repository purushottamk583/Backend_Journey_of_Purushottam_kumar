import "./Product.css"
import Price from "./Price.jsx"

function Product({tittle, idx}) {
  let oldPrice = ["$100", "$200", "$300", "$400"];
  let newPrice = ["$95", "$190", "$285", "$380"];
  let description = [
    ["A fast, modern development .","5 programmable buttons"],
    ["A sleek and stylish keyboard.","Ergonomic design"],
    ["A high-resolution monitor.","144Hz refresh rate"],
    ["Wireless earbuds with active .","30-hour battery life"]
  ];
  return (
    <div className="Product">
        <h4>{tittle}</h4>
        <p>{description[idx][0]}</p>
        <p>{description[idx][1]}</p>
        <Price oldPrice={oldPrice[idx]} newPrice={newPrice[idx]}/>
    </div>
  );
}

export default Product