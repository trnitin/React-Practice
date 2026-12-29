import { useState, useEffect } from "react";

const ProductList = () => {
  const [data, setData] = useState([]);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((result) => setData(result.products.slice(0, 3)));
  }, []);

  const addToCart = (ele) => {
    const carts = [...cart];
    const present = carts.filter((item) => item?.id == ele?.id);
    if (present?.length > 0) {
      let updatedCart = carts.map((item) => {
        if (item?.id === ele?.id) {
          return {
            ...item,
            quantity: item?.quantity + 1,
            total: +parseFloat(item?.total + item?.price).toFixed(2),
          };
        }
        return item;
      });
      setCart(updatedCart);
    } else {
      carts.push({ ...ele, quantity: 1, total: ele?.price });
      setCart(carts);
    }
  };

  const removeFromCart = (ele) => {
    const carts = [...cart];
    const updatedCart = carts
      .map((item) => {
        if (item?.id === ele?.id) {
          return item?.quantity > 1
            ? {
                ...item,
                quantity: item?.quantity - 1,
                total: +parseFloat(item?.total - item?.price).toFixed(2),
              }
            : null;
        }
        return item;
      })
      .filter(Boolean);
    setCart(updatedCart);
  };

  return (
    <>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "10px",
          justifyContent: "center",
        }}
      >
        {data?.map((ele) => {
          let inCart = cart.find((item) => item.id === ele.id);
          return (
            <div
              key={ele?.id}
              style={{
                border: "1px solid silver",
                boxShadow: "0px 1px 3px 1px grey",
                // width: "200px",
                flex: "16%",
                padding: "10px",
              }}
            >
              <img
                src={ele?.thumbnail}
                style={{ width: "200px", height: "200px" }}
              />
              <p>{ele?.title}</p>
              <p>{ele?.price}</p>
              {inCart?.quantity > 0 ? (
                <div>
                  <button onClick={() => removeFromCart(ele)}>-</button>
                  {inCart?.quantity}
                  <button onClick={() => addToCart(ele)}>+</button>
                </div>
              ) : (
                <button onClick={() => addToCart(ele)}>Add to Cart</button>
              )}
            </div>
          );
        })}
      </div>
      <div>
        {cart.map((ele) => {
          return (
            <div style={{ display: "flex", gap: "5px" }}>
              <img
                src={ele.thumbnail}
                alt={ele.title}
                style={{ width: "100px", height: "100px" }}
              />
              <p>{ele?.title}</p>
              <p>{ele?.quantity}</p>
              <p>{ele?.total}</p>
            </div>
          );
        })}
        <p>
          {" "}
          Total:{" "}
          {
            +parseFloat(
              cart.reduce((acc, next) => acc + next?.total, 0)
            ).toFixed(2)
          }
        </p>
      </div>
    </>
  );
};

export default ProductList;
