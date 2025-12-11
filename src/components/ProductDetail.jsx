import styles from "../styles/product-detail.module.css"

const ProductDetail = ({ product, onClose, onAddToCart }) => {
  if (!product) return null

  return (
    <>
      <div className={styles.backdrop} onClick={onClose} />

      <div className={styles.modal}>
        <button onClick={onClose} className={styles.closeButton}>
          <svg className={styles.closeIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className={styles.content}>
          <div className={styles.imageSection}>
            <div className={styles.imageBg}>
              <img src={product.image || "/placeholder.svg"} alt={product.title} className={styles.image} />
            </div>
          </div>

          <div className={styles.detailsSection}>
            <div>
              <p className={styles.category}>Category: {product.category}</p>
              <h1 className={styles.title}>{product.title}</h1>
              <p className={styles.description}>{product.description}</p>
            </div>

            {product.rating && (
              <div className={styles.rating}>
                <div className={styles.stars}>
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className={i < Math.round(product.rating.rate) ? styles.starFilled : styles.starEmpty}
                      viewBox="0 0 20 20"
                    >
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                    </svg>
                  ))}
                </div>
                <span className={styles.ratingText}>
                  {product.rating.rate} ({product.rating.count} reviews)
                </span>
              </div>
            )}

            <div className={styles.actions}>
              <div className={styles.priceTag}>${product.price.toFixed(2)}</div>
              <button
                onClick={() => {
                  onAddToCart({
                    id: product.id,
                    title: product.title,
                    price: product.price,
                    image: product.image,
                  })
                  onClose()
                }}
                className={styles.addButton}
              >
                Add to Cart
              </button>
              <button onClick={onClose} className={styles.cancelButton}>
                Continue Shopping
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default ProductDetail