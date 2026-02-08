import { Suspense } from "react";
import CartClient from "./CartClient";

export default function CartPage() {
  return (
    <Suspense fallback={<div style={{ padding: 40 }}>Loading cart...</div>}>
      <CartClient />
    </Suspense>
  );
}
