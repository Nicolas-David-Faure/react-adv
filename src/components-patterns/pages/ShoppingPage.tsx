import {
  ProductButtons,
  ProductCard,
  ProductImage,
  ProductTitle,
} from "../components";
import { products } from "../data/products";
import { useShoppingCart } from "../hooks/useShoppingCart";

import "../styles/custom-styles.css";




export const ShoppingPage = () => {
  const { shoppingCart , onProductCountChange } =  useShoppingCart()
  

  return (
    <div>
      <h1>Shopping Store</h1>
      <hr />
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
        }}
      >
        {products.map((product) => {
          return (
            <ProductCard
              key={product.id}
              product={product}
              className="bg-dark text-white"
              onChange={onProductCountChange}
              value={shoppingCart[product.id]?.count || 0}
            >
              <ProductImage className="custom-image" />
              <ProductTitle className="text-bold" />
              <ProductButtons className="custom-buttons" />
            </ProductCard>
          );
        })}
      </div>

      <div className="shopping-cart">
        {Object.values(shoppingCart).map(({ count, id, title, img }) => (
          <ProductCard
            key={id}
            style={{ width: "100px" }}
            className="bg-dark text-white"
            product={{
              id, title, img
            }}
            value={count}
            onChange={onProductCountChange}
          >
            <ProductImage />
            <ProductButtons
              className="custom-buttons"
              style={{ display: "flex", justifyContent: "center" }}
            />
          </ProductCard>
        ))}
      </div>
    </div>
  );
};

{
  /* <ProductCard className="bg-dark text-white" product={product}>
  <ProductCard.Image className="custom-image" />
  <ProductCard.Title className="text-bold" title="hola mundo" />
  <ProductCard.Buttons className="custom-buttons" />
  </ProductCard> */
}
{
  /* <ProductCard product={product2} className="bg-dark text-white">
    <ProductImage className="custom-image" style={{ boxShadow: "10px 10px 10px rgba(0,0,0,.2)"}}  />
    <ProductTitle className="text-bold" />
    <ProductButtons className="custom-buttons" />
  </ProductCard> */
}
