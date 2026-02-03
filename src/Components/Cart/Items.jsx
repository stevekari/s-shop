import { useContext } from "react"
import { CartContext } from "../../context/CartContext"
import { products } from "../../data"
import { Link } from "react-router-dom";
import "./Items.css"


export function Items() {
    const { addToCart } = useContext(CartContext)
    return (
        <div className="CardItems">
            {products.map((item, index) => (
                <div key={index} className="CardItems-Wrapper">
                    <Link to={`/checkout/${item.id}`} className="A_link">
                        <div className="CardItems-Link">
                            <p className="Percent">30%</p>
                            <img className="Item-Img" src={item.imgPth} alt={item.itemName} />
                            <div className="stars">
                                <span>
                                    <i className="fa-solid fa-star"></i>
                                </span>
                            </div>
                            <h4 className="Name-item">{item.itemName}</h4>
                            <p className="Desc">{item.mes}</p>
                        </div>
                    </Link>

                    <div className="Add-BTN">
                        <p className="Price">€ {item.newPrice}</p>
                        <button onClick={() => addToCart(item)} className="btn Btn-Items">
                            Add to Cart
                        </button>
                    </div>
                </div>
            ))}
        </div>
    )
}