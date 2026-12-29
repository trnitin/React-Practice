import { useProducts } from "../../contexts/product-context";
import { useCarousel } from "../../hooks/useCarousel";
import { Link, useNavigate } from "react-router-dom";
const Homepage = () => {
  const { products } = useProducts();
  const { activeImage } = useCarousel(3, 2000);
  const navigate = useNavigate();

  const toShop = () => {
    navigate("/products");
  };
  return (
    <>
      <h1>Homepage</h1>
      <div>
        {products && (
          <div>
            <div
              data-testid="sliderDiv"
              style={{
                border: "1px solid grey",
                width: "80%",
                height: "400px",
                boxShadow: "2px 0px 3px 4px silver",
                margin: "0 auto",
              }}
            >
              <img
                src={products[activeImage]?.images[0]}
                alt={`${activeImage}`}
                width="100%"
                height="400px"
              />
            </div>
          </div>
        )}
      </div>
      <button
        onClick={toShop}
        style={{
          margin: "0 auto",
          position: "relative",
          left: "50%",
          translate: "-50%",
        }}
      >
        Shop
      </button>
    </>
  );
};

export default Homepage;
