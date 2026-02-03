import { useState } from "react";


const [animateAdd, setAnimateAdd] = useState(false);
const [removingIndex, setRemovingIndex] = useState(null);
const [couponCode, setCouponCode] = useState("");
const [appliedCoupon, setAppliedCoupon] = useState(null);
const [shippingCost, setShippingCost] = useState(0);
const [isCheckingOut, setIsCheckingOut] = useState(false);
const [recommendedProducts, setRecommendedProducts] = useState([]);
const [showClearCartModal, setShowClearCartModal] = useState(false);
const [cartAnimation, setCartAnimation] = useState("");