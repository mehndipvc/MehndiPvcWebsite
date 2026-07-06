import { Link } from "react-router-dom";
function ProductCard() {
  return (
    <div className="product-card">
      <div className="product-thumb">
        <span className="discount-per">44% OFF</span>

        <button className="wishlist-btn">
          <i className="fa-regular fa-heart"></i>
        </button>
        <Link to="/product-details">
          <img src="/assets/img/collection/BEDROOM.webp" alt="" />
        </Link>
      </div>

      <div className="product-info">
        <h3>Premium PVC Bedroom Interior</h3>

        <div className="rating">
          ★★★★★ <span>(146)</span>
        </div>

        <div className="price-box">
          <span className="price">₹45,999</span>

          <span className="old-price">₹81,999</span>
        </div>

        <div className="product-actions">
          <button className="cart-btn">
            <i className="fa-solid fa-cart-shopping"></i>
            Add To Cart
          </button>

            <Link to="/product-details" className="view-btn">
            <i className="fa-regular fa-eye"></i>
            </Link>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
