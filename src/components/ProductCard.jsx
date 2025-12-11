import { useState } from "react"
import ProductDetail from "./ProductDetail"
import styles from "../styles/product-card.module.css"

const ProductCard = ({ product, onAddToCart }) => {
  const [showDetail, setShowDetail] = useState(false)
  return (
    <>
      <div className={styles.card}>
        <div className={styles.imageContainer} onClick={() => setShowDetail(true)}>
          <img src={product.image || "/placeholder.svg"} alt={product.title} className={styles.image} />
        </div>

        <div className={styles.content}>
          <h3 className={styles.title} onClick={() => setShowDetail(true)}>
            {product.title}
          </h3>
          <p className={styles.description}>{product.description}</p>

          <div className={styles.footer}>
            <div className={styles.price}>${product.price.toFixed(2)}</div>
            <button
              onClick={() =>
                onAddToCart({
                  id: product.id,
                  title: product.title,
                  price: product.price,
                  image: product.image,
                })
              }
              className={styles.button}
            >
              Add
            </button>
          </div>
        </div>
      </div>

      {showDetail && <ProductDetail product={product} onClose={() => setShowDetail(false)} onAddToCart={onAddToCart} />}
    </>
  )
}


export default ProductCard