import { Link } from "react-router-dom";
import "./Success.css"

export function Success() {
    return (
        <div className="Success">
            <h1>🎉 Order Successful!</h1>
            <p>Thank you for your purchase. Your Products is on the way!</p>
            <p>Estimated delivery time: 5 days</p>

            <Link to="/" className="BackShop">
                Continue Shopping
            </Link>
        </div>
    );
}