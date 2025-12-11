import styles from "../styles/cart.module.css"

const Cart = ({ items, onRemove, onUpdateQuantity }) => {
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Your Cart</h2>

      {items.length === 0 ? (
        <p className={styles.empty}>Your cart is empty</p>
      ) : (
        <>
          <div className={styles.itemsList}>
            {items.map((item) => (
              <div key={item.id} className={styles.item}>
                <div className={styles.itemImage}>
                  <img src={item.image || "/placeholder.svg"} alt={item.title} />
                </div>

                <div className={styles.itemContent}>
                  <h3 className={styles.itemTitle}>{item.title}</h3>
                  <p className={styles.itemPrice}>${item.price.toFixed(2)}</p>

                  <div className={styles.controls}>
                    <button onClick={() => onUpdateQuantity(item.id, item.quantity - 1)} className={styles.quantityBtn}>
                      −
                    </button>
                    <span className={styles.quantity}>{item.quantity}</span>
                    <button onClick={() => onUpdateQuantity(item.id, item.quantity + 1)} className={styles.quantityBtn}>
                      +
                    </button>
                    <button onClick={() => onRemove(item.id)} className={styles.removeBtn}>
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className={styles.summary}>
            <div className={styles.subtotal}>
              <span>Subtotal</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <div className={styles.totalAmount}>
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <button className={styles.checkoutBtn}>Checkout</button>
          </div>
        </>
      )}
    </div>
  )
}

export default Cart