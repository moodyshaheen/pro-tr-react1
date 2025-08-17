import { useContext, useEffect, useState } from "react";
import { CartContext } from "../../contexet/CartContexet";
import { Link } from "react-router-dom";
import LotyHendeler from "../../Common/LotiyHendelar/lotyHendeler";
import { AuthContext } from "../../contexet/Authcontext.jsx";
import { PalceOlderContext } from "../../contexet/PlaceOlderContext.jsx";

function Cart() {
  const { placeOrder } = useContext(PalceOlderContext);
  const { currentuser } = useContext(AuthContext);

  const [isloading, setIsloading] = useState(false);
  const [error, setError] = useState(null);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const {
    cartIdes,
    getproductofcart,
    recordes,
    isLodingRecordes,
    removeFromCart,
    handelChangeAmount,
    clearcart
  } = useContext(CartContext);

  const totalCartPrice = recordes.reduce((acc, item) => {
    const qty = cartIdes[item.id] || 1;
    return acc + item.price * qty;
  }, 0);

  const placeOrderHandler = async (total) => {
    setIsloading(true);
    setError(null);

    const res = await placeOrder(total);

    if (res.success) {
      clearcart();
      setOrderPlaced(true);
    } else {
      setError(res.message || "Failed to place order.");
    }

    setIsloading(false);
  };

  useEffect(() => {
    getproductofcart();
  }, [cartIdes]);

  return (
    <div className="container my-5">
      <h2 className="text-center mb-4">
        YOUR <span style={{ color: "var(--main-color)" }}>CART</span>
      </h2>

      {recordes.length > 0 && (
        <div className="d-flex justify-content-center mb-4">
          <div
            className="bg-white p-3 px-5 rounded shadow text-center"
            style={{ minWidth: "300px", fontSize: "1.2rem", fontWeight: "bold" }}
          >
            Total : ${totalCartPrice.toFixed(2)}
          </div>
        </div>
      )}

      {isLodingRecordes ? (
        <LotyHendeler status="page" />
      ) : recordes.length === 0 ? (
        <div className="text-center">
          <p className="h3 text-danger">No Products</p>
          <Link to="/shop" className="h5 mt-4 text-primary d-block">
            What about getting some?
          </Link>
        </div>
      ) : (
        <>
          {recordes.map((item) => {
            const quantity = cartIdes[item.id] || 1;
            const itemTotal = item.price * quantity;

            return (
              <div
                key={item.id}
                className="bg-white p-4 mb-3 rounded shadow d-flex align-items-center justify-content-between flex-wrap"
              >
                <div className="col-md-2 text-center mb-3 mb-md-0">
                  <img
                    src={item.image}
                    alt={item.title}
                    style={{ width: "80px", height: "80px", objectFit: "contain" }}
                  />
                </div>

                <div className="col-md-2 text-center mb-3 mb-md-0">
                  <h6 className="m-0">{item.title}</h6>
                </div>

                <div className="col-md-2 text-center mb-3 mb-md-0">
                  <p className="m-0">Price: ${item.price}</p>
                  <p className="m-0 fw-bold">Total: ${itemTotal.toFixed(2)}</p>
                </div>

                <div className="col-md-2 text-center mb-3 mb-md-0">
                  <select
                    className="form-select"
                    value={quantity}
                    onChange={(e) =>
                      handelChangeAmount(item.id, Number(e.target.value))
                    }
                  >
                    {[...Array(item.stock).keys()].map((_, i) => (
                      <option key={i + 1} value={i + 1}>
                        {i + 1}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="col-md-2 text-center">
                  <button
                    className="btn btn-danger"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove From Cart
                  </button>
                </div>
              </div>
            );
          })}

          {currentuser && !orderPlaced && (
            <>
              <div className="text-center mt-4">
                <button
                  className="btn btn-dark"
                  data-bs-toggle="modal"
                  data-bs-target="#exampleModal2"
                >
                  Placing Order
                </button>
              </div>

              <div
                className="modal fade"
                id="exampleModal2"
                tabIndex="-1"
                aria-labelledby="exampleModalLabel"
                aria-hidden="true"
              >
                <div className="modal-dialog">
                  <div className="modal-content">
                    <div className="modal-header">
                      <h1 className="modal-title fs-5" id="exampleModalLabel">
                        Placing Order
                      </h1>
                      <button
                        type="button"
                        className="btn-close"
                        data-bs-dismiss="modal"
                        aria-label="Close"
                      ></button>
                    </div>
                    <div className="modal-body fs-5 text-center">
                      Are you sure you want to place this order?
                      {error && (
                        <div className="alert alert-danger mt-3">
                          {error}
                        </div>
                      )}
                    </div>
                    <div className="modal-footer justify-content-between">
                      <button
                        type="button"
                        className="btn btn-outline-secondary px-4 py-2"
                        data-bs-dismiss="modal"
                      >
                        Cancel
                      </button>

                      <button
                        type="button"
                        className="btn btn-success px-4 py-2 fw-bold fs-6"
                        data-bs-dismiss="modal"
                        onClick={() => placeOrderHandler(totalCartPrice)}
                      >
                        {isloading ? (
                          <div className="d-flex align-items-center justify-content-center">
                            <div className="spinner-border spinner-border-sm me-2" role="status">
                              <span className="visually-hidden">Loading...</span>
                            </div>
                            Loading...
                          </div>
                        ) : (
                          "Confirm Order"
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}

          {orderPlaced && (
            <div className="alert alert-success text-center mt-4">
              ✅ Order placed successfully!
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default Cart;
