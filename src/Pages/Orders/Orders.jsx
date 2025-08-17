import React, { useEffect, useState } from "react";
import axios from "axios";
import { Card, Row, Col, Spinner, Container, Button } from "react-bootstrap";

function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // تحميل الطلبات عند بداية الصفحة
  useEffect(() => {
    fetchOrders();
  }, []);

  // دالة جلب الطلبات
  const fetchOrders = () => {
    setLoading(true);
    axios
      .get("http://localhost:3000/orders")
      .then((response) => {
        setOrders(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching orders:", error);
        setLoading(false);
      });
  };

  // دالة حذف الطلب
  const deleteOrder = (orderId) => {
    axios
      .delete(`http://localhost:3000/orders/${orderId}`)
      .then(() => {
        fetchOrders(); // إعادة تحميل الطلبات بعد الحذف
      })
      .catch((error) => {
        console.error("Error deleting order:", error);
      });
  };

  if (loading) {
    return (
      <div className="text-center mt-5">
        <Spinner animation="border" variant="primary" />
        <p>Loading orders...</p>
      </div>
    );
  }

  return (
    <Container className="py-5">
      <h2 className="text-center mb-4">
        Your <span style={{ color: "var(--main-color)" }}>Orders</span>
      </h2>

      {orders.length === 0 ? (
        <div className="text-center text-muted">No orders found.</div>
      ) : (
        orders.map((order, index) => (
          <Card key={index} className="mb-4 shadow-sm">
            <Card.Header className="d-flex justify-content-between align-items-center">
              <strong>Order #{order.id || index + 1}</strong>
              <div>
                <Button
                  variant="outline-danger"
                  size="sm"
                  onClick={() => deleteOrder(order.id)}
                >
                  ❌ Delete Order
                </Button>
              </div>
            </Card.Header>

            <Card.Body>
              <Row>
                {order.items.map((item, idx) => (
                  <Col key={idx} md={4} sm={6} xs={12} className="mb-3">
                    <Card className="h-100">
                      <Card.Img
                        variant="top"
                        src={item.image || "https://via.placeholder.com/150"}
                        style={{ height: "200px", objectFit: "contain" }}
                      />
                      <Card.Body>
                        <Card.Title>{item.name}</Card.Title>
                        <Card.Text>
                          Price: ${item.price} <br />
                          Quantity: {item.amount}
                        </Card.Text>
                      </Card.Body>
                    </Card>
                  </Col>
                ))}
              </Row>

              <div className="text-end mt-3">
                <strong>Total: ${order.subTotal}</strong>
              </div>
            </Card.Body>
          </Card>
        ))
      )}
    </Container>
  );
}

export default Orders;
