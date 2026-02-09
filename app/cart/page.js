import { Suspense } from "react";
import CartClient from "./Cart";

export default function CartPage() {
  return (
    <Suspense fallback={<div style={{ padding: 40 }}>Loading cart...</div>}>
      <CartClient />
    </Suspense>
  );
}
