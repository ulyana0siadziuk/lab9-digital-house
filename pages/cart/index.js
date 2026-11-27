import Head from "next/head";
import Link from "next/link";
import { Button, ListGroup } from "react-bootstrap";
import { useCart } from "@/context/CartContext.jsx";

export default function CartPage() {
  const { items, totalCount } = useCart();

  return (
    <>
      <Head>
        <title>Корзина — Digital House</title>
      </Head>
      <h1 className="mb-3">Корзина</h1>
      <p className="text-secondary mb-4" data-testid="cart-count">
        Товаров в корзине: {totalCount}
      </p>

      {items.length === 0 ? (
        <div data-testid="cart-empty">
          <p>Корзина пуста.</p>
          <Button as={Link} href="/products" variant="primary">
            Перейти в каталог
          </Button>
        </div>
      ) : (
        <ListGroup data-testid="cart-list">
          {items.map((item) => (
            <ListGroup.Item
              key={item.id}
              className="d-flex justify-content-between align-items-center"
              data-testid={`cart-item-${item.id}`}
            >
              <div>
                <div className="fw-semibold" data-testid="cart-item-title">
                  {item.title}
                </div>
                <div className="text-secondary small">
                  {item.price} BYN × {item.quantity}
                </div>
              </div>
              <span className="fw-bold">{item.price * item.quantity} BYN</span>
            </ListGroup.Item>
          ))}
        </ListGroup>
      )}
    </>
  );
}
