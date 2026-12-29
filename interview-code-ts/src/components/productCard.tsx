import { productProps } from "./productsList";

const ProductCard = ({
  thumbnail,
  title,
  price,
  availabilityStatus: status,
}: productProps) => {
  return (
    <div
      style={{
        height: "300px",
        width: "200px",
        padding: "15px",
        border: "1px solid grey",
        margin: "5px",
        flex: "16%",
        boxShadow: "0px 2px 4px 1px dimgrey",
      }}
    >
      <img
        alt={title}
        src={thumbnail}
        height="170px"
        width="170px"
        style={{ padding: "3px" }}
      />
      <p>{title}</p>
      <p>{price}</p>
      <p>{status}</p>
    </div>
  );
};
export default ProductCard;
