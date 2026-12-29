import useCart from "../../hooks/useCart";
const Cart = () => {
  const { addToCart, removeFromCart, totalAmount, cart } = useCart();
  return (
    <div style={{ height: "80vh" }}>
      {cart?.map((ele) => {
        let present = cart.find((item) => item.id == ele?.id);
        return (
          <div
            key={ele?.id}
            style={{
              width: "auto",
              margin: "1%",
              gap: "10px",
              display: "flex",
              boxShadow: "1px 2px 1px 2px silver",
              boxSizing: "border-box",
              padding: "10px",
              cursor: "pointer",
            }}
            onClick={() => navigateToDetail(ele?.id)}
          >
            <img
              src={ele.thumbnail}
              alt={ele?.title}
              width="50px"
              height="50px"
            />
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <h1
                style={{
                  fontSize: "16px",
                  padding: "0px",
                  // flex: "80%",
                }}
              >
                {ele?.title}
              </h1>
              <h1
                style={{
                  fontSize: "16px",
                  padding: "0px",
                  marginLeft: "10px",
                }}
              >
                {ele.price}
              </h1>
            </div>
            <div style={{ textAlign: "center", marginTop: "10px" }}>
              {present?.quantity > 0 ? (
                <div>
                  <button onClick={(event) => removeFromCart(event, ele)}>
                    -
                  </button>{" "}
                  {present?.quantity}{" "}
                  <button onClick={(event) => addToCart(event, ele)}>+</button>
                </div>
              ) : (
                <button onClick={(event) => addToCart(event, ele)}>cart</button>
              )}
            </div>
            <h1
              style={{
                fontSize: "16px",
                padding: "0px",
                marginLeft: "10px",
              }}
            >
              {ele.total}
            </h1>
          </div>
        );
      })}
      <h1 style={{ textAlign: "right", margin: "2%" }}>
        Total : {totalAmount}
      </h1>
    </div>
  );
};

export default Cart;
