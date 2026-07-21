'use client'

import React from 'react'
import { User, ShoppingBag, Heart, LogOut, Edit2 } from 'lucide-react'
import Link from 'next/link'

export default function AccountPage() {
  const [activeTab, setActiveTab] = React.useState<'profile' | 'orders' | 'wishlist'>('profile')

  // Mock data
  const userData = {
    name: 'John Doe',
    email: 'john@example.com',
    phone: '+91 9876543210',
    address: '123 Main St, Mumbai, MH 400001',
  }

  const orders = [
    {
      id: '#ORD123456',
      date: '2024-04-15',
      total: 3500,
      status: 'Delivered',
      items: 3,
    },
    {
      id: '#ORD123455',
      date: '2024-04-10',
      total: 2100,
      status: 'In Transit',
      items: 2,
    },
    {
      id: '#ORD123454',
      date: '2024-04-05',
      total: 1599,
      status: 'Delivered',
      items: 1,
    },
  ]

  return (
    <div className="space-y-8">
      <h1 className="text-4xl font-bold text-foreground">My Account</h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Sidebar */}
        <aside className="md:col-span-1">
          <div className="card-base p-6 space-y-4">
            <div className="flex items-center gap-3 pb-4 border-b border-border">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <User size={24} className="text-primary" />
              </div>
              <div>
                <p className="font-semibold text-foreground">Welcome back!</p>
                <p className="text-xs text-muted-foreground">{userData.name}</p>
              </div>
            </div>

            <button
              onClick={() => setActiveTab('profile')}
              className={`w-full text-left px-4 py-2 rounded-lg transition-colors font-medium ${
                activeTab === 'profile'
                  ? 'bg-primary/10 text-primary'
                  : 'text-foreground hover:bg-secondary'
              }`}
            >
              My Profile
            </button>

            <button
              onClick={() => setActiveTab('orders')}
              className={`w-full text-left px-4 py-2 rounded-lg transition-colors font-medium ${
                activeTab === 'orders'
                  ? 'bg-primary/10 text-primary'
                  : 'text-foreground hover:bg-secondary'
              }`}
            >
              Orders
            </button>

            <button
              onClick={() => setActiveTab('wishlist')}
              className={`w-full text-left px-4 py-2 rounded-lg transition-colors font-medium ${
                activeTab === 'wishlist'
                  ? 'bg-primary/10 text-primary'
                  : 'text-foreground hover:bg-secondary'
              }`}
            >
              Wishlist
            </button>

            <button className="w-full text-left px-4 py-2 rounded-lg text-destructive hover:bg-destructive/10 transition-colors font-medium flex items-center gap-2">
              <LogOut size={18} />
              Sign Out
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="md:col-span-3">
          {activeTab === 'profile' && (
            <div className="card-base p-8 space-y-6 animate-fade-in">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-foreground">Profile Information</h2>
                <button className="flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-lg hover:bg-primary/20 transition-colors font-medium">
                  <Edit2 size={18} />
                  Edit
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-muted-foreground mb-2">Full Name</label>
                  <p className="text-lg text-foreground font-medium">{userData.name}</p>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-muted-foreground mb-2">Email</label>
                  <p className="text-lg text-foreground font-medium">{userData.email}</p>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-muted-foreground mb-2">Phone</label>
                  <p className="text-lg text-foreground font-medium">{userData.phone}</p>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-muted-foreground mb-2">Address</label>
                  <p className="text-lg text-foreground font-medium">{userData.address}</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'orders' && (
            <div className="card-base p-8 space-y-6 animate-fade-in">
              <h2 className="text-2xl font-bold text-foreground">My Orders</h2>

              <div className="space-y-4">
                {orders.map((order) => (
                  <div key={order.id} className="border border-border rounded-lg p-6 hover:bg-secondary/30 transition-colors">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                      <div>
                        <p className="text-sm text-muted-foreground">Order ID</p>
                        <p className="font-bold text-foreground text-lg">{order.id}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Date</p>
                        <p className="font-semibold text-foreground">{new Date(order.date).toLocaleDateString()}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Status</p>
                        <p className={`font-semibold ${
                          order.status === 'Delivered'
                            ? 'text-primary'
                            : order.status === 'In Transit'
                            ? 'text-accent'
                            : 'text-muted-foreground'
                        }`}>
                          {order.status}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-muted-foreground">Total</p>
                        <p className="font-bold text-foreground text-lg">₹{order.total}</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between pt-4 border-t border-border">
                      <p className="text-sm text-muted-foreground">{order.items} items</p>
                      <button className="px-4 py-2 text-primary font-semibold hover:bg-primary/10 rounded-lg transition-colors">
                        View Details
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'wishlist' && (
            <div className="card-base p-8 space-y-6 animate-fade-in">
              <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
                <Heart size={24} className="text-accent" />
                My Wishlist
              </h2>

              <div className="text-center py-12">
                <Heart size={48} className="text-muted mx-auto mb-4" />
                <p className="text-lg text-muted-foreground mb-4">Your wishlist is empty</p>
                <Link
                  href="/products"
                  className="inline-block px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors"
                >
                  Browse Products
                </Link>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
