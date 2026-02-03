
// Icons
export const CartIcon = () => (
    <svg className="cart-icon-svg" viewBox="0 0 24 24">
        <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z" />
    </svg>
);

export const EmptyCartIllustration = () => (
    <div className="empty-cart-illustration">
        <svg viewBox="0 0 200 200" className="empty-cart-svg">
            <circle cx="100" cy="100" r="80" fill="#f0f0f0" />
            <path
                d="M60,70 L140,70"
                stroke="#ccc"
                strokeWidth="8"
                strokeLinecap="round"
            />
            <path
                d="M70,90 L130,90"
                stroke="#ccc"
                strokeWidth="6"
                strokeLinecap="round"
            />
            <circle cx="100" cy="130" r="30" fill="#e0e0e0" />
            <path
                d="M80,130 L120,130"
                stroke="#ccc"
                strokeWidth="4"
                strokeLinecap="round"
            />
        </svg>
        <div className="empty-cart-text">
            <h3>Your Cart is Empty</h3>
            <p>Looks like you haven't added any items yet.</p>
        </div>
    </div>
);

export const CartSkeleton = () => (
    <div className="cart-skeleton">
        {[1, 2, 3].map((i) => (
            <div key={i} className="skeleton-item">
                <div className="skeleton-image"></div>
                <div className="skeleton-content">
                    <div className="skeleton-title"></div>
                    <div className="skeleton-price"></div>
                    <div className="skeleton-actions"></div>
                </div>
            </div>
        ))}
    </div>
);



export const recommendations = [
    {
        id: 1,
        name: "Summer Dress",
        price: 29.99,
        image:
            "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=200&h=200&fit=crop",
    },
    {
        id: 2,
        name: "Casual Shoes",
        price: 49.99,
        image:
            "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=200&h=200&fit=crop",
    },
    {
        id: 3,
        name: "Winter Jacket",
        price: 79.99,
        image:
            "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=200&h=200&fit=crop",
    },
];


export const seasonThemes = {
    "Spring 2024": {
        color: "#4CAF50",
        gradient: "linear-gradient(135deg, #4CAF50, #81C784)",
        image:
            "https://media0.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3MHd0YTZiaWM5MGJsYjgxZ2lvMHZuanBvanRycGZqOGtodzJpOThidyZlcD12MV9naWZzX3NlYXJjaCZjdD1n/TNczgcThXQZpUN1SuP/giphy.webp",
    },
    "Summer 2024": {
        color: "#2196F3",
        gradient: "linear-gradient(135deg, #2196F3, #64B5F6)",
        image: "https://media.giphy.com/media/l0MYt5jPR6QX5pnqM/giphy.gif",
    },
    "Fall 2024": {
        color: "#FF9800",
        gradient: "linear-gradient(135deg, #FF9800, #FFB74D)",
        image: "https://media.giphy.com/media/xT0xeJpnrWC4XWblEk/giphy.gif",
    },
    "Winter 2024": {
        color: "#9C27B0",
        gradient: "linear-gradient(135deg, #9C27B0, #BA68C8)",
        image: "https://media.giphy.com/media/26tknCqiJrBQG6DrK/giphy.gif",
    },
};


export const seasons = ["Spring 2024", "Summer 2024", "Fall 2024", "Winter 2024"];