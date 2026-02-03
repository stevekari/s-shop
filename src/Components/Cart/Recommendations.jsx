import { recommendations } from "./IconItems"

export function Recommendations() {
    return (
        <div>
            {
                recommendations.length > 0 && (
                    <div className="cart-recommendations">
                        <h3>Frequently bought together</h3>
                        <div className="recommended-grid">
                            {recommendedProducts.map((product) => (
                                <div key={product.id} className="recommended-item">
                                    <img src={product.image} alt={product.name} />
                                    <div className="recommended-info">
                                        <h4>{product.name}</h4>
                                        <p className="price">€{product.price.toFixed(2)}</p>
                                        <button
                                            className="add-recommended-btn"
                                            onClick={() => addToCart(product)}
                                        >
                                            <i className="fa-solid fa-cart-plus"></i> Add
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )
            }
        </div>
    )
}