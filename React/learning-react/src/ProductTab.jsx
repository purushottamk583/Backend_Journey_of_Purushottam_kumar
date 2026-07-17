import Product from './Product'

function ProductTab() {
    let styles = {
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        alignItems: "center",
    }


    return (
        <div style={styles}>
            <Product tittle="Logitech MX Master 3" idx={0}/>
            <Product tittle="Apple Magic Keyboard" idx={1}/>
            <Product tittle="Dell UltraSharp 27 Inch" idx={2}/>
            <Product tittle="Samsung Galaxy Buds" idx={3}/>
        </div>
    )
}

export default ProductTab