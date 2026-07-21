// 'use client'

// import { useEffect, useState } from 'react'

// export default function OrdersPage() {
//   const [orders, setOrders] = useState<any[]>([])

//   useEffect(() => {
//     const storedOrders = JSON.parse(localStorage.getItem('orders') || '[]')
//     setOrders(storedOrders)
//   }, [])

//   if (orders.length === 0) {
//     return (
//       <div className="text-center py-16">
//         <h1 className="text-3xl font-bold mb-4">No Orders Yet</h1>
//         <p className="text-muted-foreground">Start shopping to place your first order.</p>
//       </div>
//     )
//   }

//   return (
//     <div className="max-w-4xl mx-auto py-10 space-y-8">
//       <h1 className="text-3xl font-bold">Orders</h1>

//       {orders.map((order) => (
//         <div key={order.id} className="border rounded-xl p-6 bg-card">
//           {/* Order Header */}
//           <div className="flex justify-between mb-4">
//             <div>
//               <p className="text-sm text-muted-foreground">Order ID</p>
//               <p className="font-bold text-primary">{order.id}</p>
//             </div>
//             <div>
//               <p className="text-sm text-muted-foreground">Date</p>
//               <p>{new Date(order.createdAt).toLocaleDateString()}</p>
//             </div>
//           </div>

//           {/* Items */}
//           <div className="space-y-2 border-b pb-4">
//             {order.items.map((item: any) => (
//               <div key={item.id} className="flex justify-between">
//                 <span>{item.name} x {item.cartQuantity}</span>
//                 <span>₹{item.price * item.cartQuantity}</span>
//               </div>
//             ))}
//           </div>

//           {/* Summary */}
//           <div className="mt-4 space-y-2 text-sm">
//             <div className="flex justify-between">
//               <span>Subtotal</span>
//              <span>₹{order.summary?.subtotal ?? 0}</span>
//             </div>
//             <div className="flex justify-between">
//               <span>Shipping</span>
//              <span>{order.summary?.shipping === 0 ? 'Free' : `₹${order.summary?.shipping ?? 0}`}</span>

//             </div>
//             <div className="flex justify-between">
//               <span>Tax</span>
//               <span>₹{order.summary?.tax ?? 0}</span>

//             </div>
//             <div className="flex justify-between font-bold text-lg border-t pt-2">
//               <span>Total</span>
//            <span className="text-primary">₹{order.summary?.total ?? 0}</span>
//             </div>
//           </div>
//         </div>
//       ))}
//     </div>
//   )
// }

'use client'

import { Trash2 } from 'lucide-react'
import React, { useEffect, useState } from 'react'

type Order = {
  id: string
  customer?: {
    name?: string
    phone?: string
    email?: string
  }
  address?: {
    street?: string
    city?: string
    state?: string
    pincode?: string
  }
  items: {
    name: string
    quantity: number
    price: number
    total: number
  }[]
  pricing?: {
    subtotal?: number
    shipping?: number
    tax?: number
    total?: number
  }
  createdAt: string
}

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([])
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null)

  useEffect(() => {
    const storedOrders = JSON.parse(localStorage.getItem('orders') || '[]')
    setOrders(storedOrders)
  }, [])

  const closeModal = () => setSelectedOrder(null)

  const handleDelete = (id: string) => {
  const updatedOrders = orders.filter((order) => order.id !== id)

  setOrders(updatedOrders)
  localStorage.setItem('orders', JSON.stringify(updatedOrders))

  // if currently opened in modal, close it
  if (selectedOrder?.id === id) {
    setSelectedOrder(null)
  }
}

  return (
    <div className="max-w-6xl mx-auto py-10">
      <h1 className="text-3xl font-bold mb-6">Orders</h1>

      {/* EMPTY STATE */}
      {orders.length === 0 ? (
             <div className="text-center py-16">
        <h1 className="text-3xl font-bold mb-4">No Orders Yet</h1>
        <p className="text-muted-foreground">Start shopping to place your first order.</p>
      </div>
      ) : (
        <div className="overflow-x-auto border rounded-xl">
          <table className="w-full text-sm">
            <thead className="bg-secondary text-left">
              <tr>
                <th className="p-4">Order No</th>
                <th className="p-4">Product</th>
                <th className="p-4">User</th>
                <th className="p-4">Date</th>
                <th className="p-4 text-right">Amount</th>
                <th className="p-4 text-right">Action</th>
              </tr>
            </thead>

            <tbody>
              {orders.map((order) => (
                <tr
                  key={order.id}
                  onClick={() => setSelectedOrder(order)}
                  className="border-t cursor-pointer hover:bg-secondary/50"
                >
                  <td className="p-4 text-primary font-medium">
                    {order.id}
                  </td>

                  <td className="p-4">
                    {order.items?.[0]?.name ?? 'No items'}
                    {order.items?.length > 1 &&
                      ` +${order.items.length - 1}`}
                  </td>

                  <td className="p-4">
                    {order.customer?.name ?? 'Unknown'}
                  </td>

                  <td className="p-4 text-muted-foreground">
                    {order.createdAt
                      ? new Date(order.createdAt).toLocaleDateString()
                      : '-'}
                  </td>

                  <td className="p-4 text-right font-semibold">
                    ₹{order.pricing?.total ?? 0}
                  </td>

                   <td className="p-4 text-right">
    <button
      onClick={(e) => {
        e.stopPropagation() // IMPORTANT: prevents modal opening
        handleDelete(order.id)
      }}
      className="font-medium"
    >
      <Trash2 className="w-4 h-4 text-center text-red-500 hover:text-red-700 cursor-pointer"/>
    </button>
  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* MODAL */}
   {selectedOrder && (
  <div
    className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center z-50 p-4"
    onClick={() => setSelectedOrder(null)}
  >
    <div
      className="bg-card w-full max-w-2xl max-h-[90vh] rounded-2xl shadow-2xl overflow-hidden flex flex-col border border-border"
      onClick={(e) => e.stopPropagation()}
    >

      {/* HEADER */}
      <div className="flex items-start justify-between px-6 py-5 border-b bg-secondary/30">
        <div>
          <h2 className="text-xl font-bold text-foreground mt-4">
            Order Details
          </h2>

          <p className="text-sm text-muted-foreground mt-1">
            Order ID: <span className="font-medium text-primary">
              {selectedOrder?.id}
            </span>
          </p>

          <p className="text-xs text-muted-foreground mt-1">
            Placed on {new Date(selectedOrder.createdAt).toLocaleString()}
          </p>
        </div>

        <button
          onClick={() => setSelectedOrder(null)}
          className="w-9 h-9 rounded-full hover:bg-secondary flex items-center justify-center text-lg"
        >
          ✕
        </button>
      </div>

      {/* BODY */}
      <div className="overflow-y-auto px-6 py-6 space-y-8 text-sm">

        {/* ITEMS */}
        <div>
          <h3 className="font-semibold text-foreground mb-3">
            Items Ordered
          </h3>

          <div className="space-y-3">
            {selectedOrder?.items?.map((item, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-3 rounded-xl bg-secondary/40 border border-border"
              >
                <div>
                  <p className="font-medium text-foreground">
                    {item.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Qty: {item.quantity}
                  </p>
                </div>

                <p className="font-semibold text-primary">
                  ₹{item.total}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* SUMMARY */}
        <div>
          <h3 className="font-semibold text-foreground mb-3">
            Payment Summary
          </h3>

          <div className="bg-secondary/30 border border-border rounded-xl p-4 space-y-2">

            <div className="flex justify-between">
              <span className="text-muted-foreground">Subtotal</span>
              <span>₹{selectedOrder?.pricing?.subtotal ?? 0}</span>
            </div>

            <div className="flex justify-between">
              <span className="text-muted-foreground">Shipping</span>
              <span>
                {selectedOrder?.pricing?.shipping === 0
                  ? 'Free'
                  : `₹${selectedOrder?.pricing?.shipping ?? 0}`}
              </span>
            </div>

            <div className="flex justify-between">
              <span className="text-muted-foreground">Tax</span>
              <span>₹{selectedOrder?.pricing?.tax ?? 0}</span>
            </div>

            <div className="border-t border-border pt-2 mt-2 flex justify-between text-base font-bold">
              <span>Total</span>
              <span className="text-primary">
                ₹{selectedOrder?.pricing?.total ?? 0}
              </span>
            </div>

          </div>
        </div>

        {/* CUSTOMER + ADDRESS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          {/* CUSTOMER */}
          <div className="bg-secondary/30 border border-border rounded-xl p-4">
            <h3 className="font-semibold mb-2">Customer</h3>

            <p className="font-medium text-foreground">
              {selectedOrder?.customer?.name ?? '-'}
            </p>
            <p className="text-muted-foreground">
              {selectedOrder?.customer?.phone ?? '-'}
            </p>
            <p className="text-muted-foreground">
              {selectedOrder?.customer?.email ?? '-'}
            </p>
          </div>

          {/* ADDRESS */}
          <div className="bg-secondary/30 border border-border rounded-xl p-4">
            <h3 className="font-semibold mb-2">Delivery Address</h3>

            <p>{selectedOrder?.address?.street ?? '-'}</p>
            <p>
              {selectedOrder?.address?.city ?? '-'}, {selectedOrder?.address?.state ?? '-'}
            </p>
            <p>{selectedOrder?.address?.pincode ?? '-'}</p>
          </div>

        </div>

      </div>

    </div>
  </div>
)}
    </div>
  )
}