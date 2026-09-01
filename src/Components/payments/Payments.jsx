import { useNavigate } from "react-router-dom";
import { useContext, useState } from "react";

import "./Payments.css";
import { CartContext } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";

export default function Payments() {
    const navigate = useNavigate();
    const { cart, getTotal, clearCart } = useContext(CartContext);
    const { createOrder, user } = useAuth();

    const [loading, setLoading] = useState(false);
    const [cardData, setCardData] = useState({
        name: user?.name || "",
        number: "",
        expiry: "",
        cvc: ""
    });
    const [isFlipped, setIsFlipped] = useState(false);

    const handlePayment = (e) => {
        if (e) e.preventDefault();
        setLoading(true);

        const calculatedTotal = parseFloat(getTotal()) || 59.00;
        const last4 = cardData.number.replace(/\s/g, '').slice(-4) || "3456";

        // Generate official order receipt
        const newOrder = createOrder({
            items: cart.length > 0 ? cart : [
                {
                    id: 101,
                    itemName: "Stephen Shop Fashion Collection Item",
                    newPrice: calculatedTotal.toFixed(2),
                    qty: 1,
                    imgPth: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&auto=format&fit=crop&q=80"
                }
            ],
            total: calculatedTotal,
            subtotal: calculatedTotal,
            shipping: 0,
            discount: 0,
            cardName: cardData.name || user?.name || "Stephen",
            cardLast4: last4,
            paymentMethod: `Credit Card (Visa ending in ${last4})`
        });

        // Payment processing delay
        setTimeout(() => {
            clearCart();
            navigate("/success", { state: { order: newOrder } });
        }, 1800);
    };

    const handleInputChange = (field, value) => {
        setCardData(prev => ({ ...prev, [field]: value }));
    };

    const formatCardNumber = (value) => {
        const cleaned = value.replace(/\s/g, '');
        const chunks = cleaned.match(/.{1,4}/g);
        return chunks ? chunks.join(' ') : cleaned;
    };

    return (
        <div className="payment-container">
            {loading ? (
                <div className="processing">
                    <div className="spinner"></div>
                    <p>Processing your payment...</p>
                </div>
            ) : (
                <>
                    {/* Credit Card Display */}
                    <div className={`credit-card ${isFlipped ? 'flipped' : ''}`}>
                        {/* Front of Card */}
                        <div className="card-face card-front">
                            <div className="card-chip"></div>
                            <div className="card-number">
                                {cardData.number || "•••• •••• •••• ••••"}
                            </div>
                            <div className="card-details">
                                <div className="card-holder">
                                    <div className="card-label">Card Holder</div>
                                    <div className="card-value">
                                        {cardData.name || "YOUR NAME"}
                                    </div>
                                </div>
                                <div className="card-expiry">
                                    <div className="card-label">Expires</div>
                                    <div className="card-value">
                                        {cardData.expiry || "MM/YY"}
                                    </div>
                                </div>
                            </div>
                            <div className="card-logo">VISA</div>
                        </div>

                        {/* Back of Card */}
                        <div className="card-face card-back">
                            <div className="card-stripe"></div>
                            <div className="card-signature">
                                <div className="signature-label">Authorized Signature</div>
                            </div>
                            <div className="card-cvc-display">
                                <div className="cvc-label">CVC</div>
                                <div className="cvc-value">{cardData.cvc || "•••"}</div>
                            </div>
                        </div>
                    </div>

                    {/* Payment Form */}
                    <div className="payment-form">
                        <h3>Payment Details</h3>

                        <label>Name on Card</label>
                        <input
                            type="text"
                            placeholder="Stephen"
                            value={cardData.name}
                            onChange={(e) => handleInputChange("name", e.target.value.toUpperCase())}
                            onFocus={() => setIsFlipped(false)}
                        />

                        <label>Card Number</label>
                        <input
                            type="text"
                            placeholder="1234 5678 9012 3456"
                            value={cardData.number}
                            maxLength="19"
                            onChange={(e) => {
                                const formatted = formatCardNumber(e.target.value.replace(/\D/g, ''));
                                handleInputChange("number", formatted);
                            }}
                            onFocus={() => setIsFlipped(false)}
                        />

                        <div className="row">
                            <div>
                                <label>Expiry</label>
                                <input
                                    type="text"
                                    placeholder="MM/YY"
                                    value={cardData.expiry}
                                    maxLength="5"
                                    onChange={(e) => {
                                        let value = e.target.value.replace(/\D/g, '');
                                        if (value.length >= 2) {
                                            value = value.slice(0, 2) + '/' + value.slice(2, 4);
                                        }
                                        handleInputChange("expiry", value);
                                    }}
                                    onFocus={() => setIsFlipped(false)}
                                />
                            </div>

                            <div>
                                <label>CVC</label>
                                <input
                                    type="text"
                                    placeholder="123"
                                    value={cardData.cvc}
                                    maxLength="3"
                                    onChange={(e) => handleInputChange("cvc", e.target.value.replace(/\D/g, ''))}
                                    onFocus={() => setIsFlipped(true)}
                                    onBlur={() => setIsFlipped(false)}
                                />
                            </div>
                        </div>

                        <button className="pay-btn" onClick={handlePayment}>
                            Pay Now
                        </button>
                    </div>
                </>
            )}
        </div>
    );
}