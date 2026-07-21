# Next Steps: Backend Development Guide

Now that you have a fully functional frontend, here's how to build the backend and integrate it.

## Quick Start

1. **Run the frontend**:
   ```bash
   pnpm dev
   ```
   Visit `http://localhost:3000` to see the complete e-commerce site.

2. **Review the code structure**:
   - Check `lib/products.ts` for sample data structure
   - Check `lib/types.ts` for TypeScript interfaces
   - Check `lib/context.tsx` for state management pattern

3. **Plan your backend**:
   - Choose your tech stack (Node.js, Python, etc.)
   - Set up your database (PostgreSQL, MongoDB, etc.)
   - Plan your API structure

## Recommended Backend Tech Stack

### Node.js + Express + PostgreSQL (Recommended)
```
- Runtime: Node.js
- Framework: Express or Fastify
- Database: PostgreSQL
- ORM: Prisma or Sequelize
- Auth: JWT tokens
- Payment: Stripe/Razorpay
```

### Alternative: Next.js API Routes
```
- Use Next.js API Routes (/app/api/*)
- Database: PostgreSQL or MongoDB
- ORM: Prisma
- Auth: NextAuth.js or Clerk
```

### Alternative: Python + FastAPI
```
- Framework: FastAPI
- Database: PostgreSQL
- ORM: SQLAlchemy
- Auth: JWT tokens
```

## Key API Endpoints to Build

### Authentication
```
POST /api/auth/register
POST /api/auth/login
POST /api/auth/logout
GET /api/auth/me (get current user)
POST /api/auth/refresh (refresh token)
```

### Products
```
GET /api/products (list with filtering)
GET /api/products/[id] (get single)
GET /api/categories
GET /api/products/[id]/reviews
```

### Cart & Orders
```
POST /api/orders (create order from cart)
GET /api/orders (user's orders)
GET /api/orders/[id] (order details)
PATCH /api/orders/[id] (update order status)
```

### Wishlist
```
POST /api/wishlist (add item)
DELETE /api/wishlist/[id] (remove item)
GET /api/wishlist (get all)
```

### Reviews
```
POST /api/reviews (submit review)
GET /api/products/[id]/reviews (get product reviews)
DELETE /api/reviews/[id] (delete review)
```

### Admin (Optional)
```
POST /api/admin/products (create)
PATCH /api/admin/products/[id] (update)
DELETE /api/admin/products/[id]
GET /api/admin/orders
PATCH /api/admin/orders/[id] (update status)
```

## Database Schema Design

### Users Table
```sql
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  first_name VARCHAR(100),
  last_name VARCHAR(100),
  phone VARCHAR(20),
  address TEXT,
  city VARCHAR(100),
  state VARCHAR(100),
  pincode VARCHAR(10),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Products Table
```sql
CREATE TABLE products (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  price INTEGER NOT NULL,
  original_price INTEGER,
  category VARCHAR(50),
  unit VARCHAR(20),
  image_url VARCHAR(500),
  rating DECIMAL(2,1),
  review_count INTEGER DEFAULT 0,
  in_stock BOOLEAN DEFAULT true,
  certification VARCHAR(100),
  benefits JSONB,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Orders Table
```sql
CREATE TABLE orders (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id),
  total_amount INTEGER NOT NULL,
  tax_amount INTEGER,
  shipping_amount INTEGER,
  status VARCHAR(50) DEFAULT 'pending',
  payment_status VARCHAR(50) DEFAULT 'pending',
  delivery_address TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Order Items Table
```sql
CREATE TABLE order_items (
  id SERIAL PRIMARY KEY,
  order_id INTEGER REFERENCES orders(id),
  product_id INTEGER REFERENCES products(id),
  quantity INTEGER NOT NULL,
  price INTEGER NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Reviews Table
```sql
CREATE TABLE reviews (
  id SERIAL PRIMARY KEY,
  product_id INTEGER REFERENCES products(id),
  user_id INTEGER REFERENCES users(id),
  rating INTEGER CHECK (rating >= 1 AND rating <= 5),
  title VARCHAR(255),
  text TEXT,
  helpful_count INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## Frontend to Backend Integration

### 1. Replace Mock Data with API Calls

**Current (Mock Data):**
```typescript
// lib/products.ts
import { products } from '@/lib/products'
```

**After Integration:**
```typescript
// lib/api.ts
export async function getProducts(filters?: FilterOptions) {
  const response = await fetch('/api/products', {
    method: 'POST',
    body: JSON.stringify(filters)
  })
  return response.json()
}
```

### 2. Implement Authentication

**Add login page:**
```
/app/auth/login/page.tsx
/app/auth/register/page.tsx
```

**Create auth context:**
```typescript
// lib/auth-context.tsx
export function useAuth() {
  // Returns user, login, logout, isLoggedIn
}
```

### 3. Update Cart to Orders

**Replace localStorage with API:**
```typescript
// Before: Save to localStorage
localStorage.setItem('cart', JSON.stringify(cartItems))

// After: Send to API
POST /api/orders {
  items: cartItems,
  deliveryAddress: userAddress,
  paymentMethod: 'card'
}
```

### 4. Add Payment Processing

**Integrate Stripe or Razorpay:**
```typescript
// app/checkout/page.tsx
import Stripe from '@stripe/stripe-js'

export default function CheckoutPage() {
  const handlePayment = async () => {
    // Call API to create payment intent
    // Initialize Stripe payment form
    // Handle success/error
  }
}
```

### 5. Add User Accounts

**Create account pages:**
```
/app/account/page.tsx
/app/account/orders/page.tsx
/app/account/addresses/page.tsx
/app/account/settings/page.tsx
```

## Environment Variables Needed

Create a `.env.local` file:
```
# API
NEXT_PUBLIC_API_URL=http://localhost:3001

# Stripe (if using Stripe)
NEXT_PUBLIC_STRIPE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...

# Payment Gateway (if using Razorpay)
NEXT_PUBLIC_RAZORPAY_KEY_ID=rzp_test_...
RAZORPAY_KEY_SECRET=...

# Email Service (for order confirmations)
EMAIL_SERVICE=gmail
EMAIL_USER=noreply@organichealth.com
EMAIL_PASSWORD=...
```

## Development Workflow

### Week 1: Backend Foundation
- [ ] Set up Node.js/Express project
- [ ] Create PostgreSQL database
- [ ] Implement authentication
- [ ] Build API endpoints for products
- [ ] Test with Postman

### Week 2: Core Features
- [ ] Implement cart/order system
- [ ] Add user account management
- [ ] Build admin dashboard
- [ ] Implement review system
- [ ] Add search and filtering API

### Week 3: Payment Integration
- [ ] Integrate Stripe or Razorpay
- [ ] Implement payment flow
- [ ] Add order confirmation emails
- [ ] Set up webhook handlers
- [ ] Test payment scenarios

### Week 4: Polish & Deployment
- [ ] Add error handling
- [ ] Implement logging
- [ ] Security audit
- [ ] Performance optimization
- [ ] Deploy to production (Vercel/Railway/AWS)

## Testing Your Integration

### 1. Test API Endpoints
```bash
# Example: Test products endpoint
curl http://localhost:3001/api/products

# Test with filters
curl -X POST http://localhost:3001/api/products \
  -H "Content-Type: application/json" \
  -d '{"category":"oils","maxPrice":500}'
```

### 2. Test Frontend Integration
```typescript
// In a component
useEffect(() => {
  const fetchProducts = async () => {
    const data = await getProducts()
    setProducts(data)
  }
  fetchProducts()
}, [])
```

### 3. Test End-to-End Flow
- Login → Browse Products → Add to Cart → Checkout → Payment → Confirmation

## Deployment Checklist

- [ ] Backend deployed (Railway, Heroku, AWS, etc.)
- [ ] Frontend deployed (Vercel recommended)
- [ ] Environment variables configured
- [ ] HTTPS enabled
- [ ] CORS configured properly
- [ ] Database backups enabled
- [ ] Error monitoring (Sentry)
- [ ] Performance monitoring (New Relic)
- [ ] SSL certificate installed
- [ ] Email service configured
- [ ] Payment gateway live (not sandbox)
- [ ] Analytics set up (Google Analytics)

## Security Considerations

- [ ] Hash passwords (bcrypt)
- [ ] Use JWT for authentication
- [ ] Validate all inputs
- [ ] Implement rate limiting
- [ ] Use HTTPS everywhere
- [ ] Sanitize user inputs
- [ ] Implement CORS properly
- [ ] Add security headers (helmet.js)
- [ ] Use parameterized queries (prevent SQL injection)
- [ ] Implement role-based access control (RBAC)
- [ ] Store payment data securely
- [ ] Implement CSRF protection

## Helpful Resources

- **Express.js**: https://expressjs.com/
- **Prisma ORM**: https://www.prisma.io/
- **PostgreSQL**: https://www.postgresql.org/docs/
- **Stripe Integration**: https://stripe.com/docs
- **Next.js API Routes**: https://nextjs.org/docs/app/building-your-application/routing/route-handlers
- **REST API Design**: https://restfulapi.net/

## Support

If you need help with:
- Frontend modifications: Review the component structure in `/components`
- Adding new pages: Check the routing pattern in `/app`
- State management: See `/lib/context.tsx` for context examples
- Type definitions: Check `/lib/types.ts` for all interfaces

---

**You now have a production-ready frontend! Build that backend and make it live! 🚀**
