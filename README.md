# Organic Health - E-Commerce Frontend

A modern, fully-functional e-commerce website for organic, chemical-free health products including cold-pressed oils, A2 ghee, honey, and Ayurvedic wellness solutions.

## Features

### Core Features
- **Product Catalog**: Browse 18+ organic products across 6 categories
- **Advanced Filtering**: Filter by category, price range, and rating
- **Product Search**: Full-text search across product names and descriptions
- **Product Details**: Detailed product pages with images, benefits, certifications, and reviews
- **Shopping Cart**: Add/remove items, adjust quantities, view subtotal with tax and shipping
- **Wishlist**: Save favorite products for later
- **Customer Reviews**: View ratings and reviews on product detail pages
- **Responsive Design**: Fully responsive on mobile, tablet, and desktop

### Design
- **Organic/Natural Theme**: Sage green primary color with warm gold accents and earth tones
- **Modern Typography**: Clean, readable fonts optimized for web
- **Accessible UI**: WCAG-compliant components with proper ARIA labels
- **Mobile-First**: Designed and optimized for mobile devices first

### Pages
1. **Homepage** - Hero section, featured products, categories, benefits, testimonials
2. **Products** - Product listing with advanced filtering and search
3. **Product Details** - Full product information, reviews, related products
4. **Shopping Cart** - View cart, adjust quantities, order summary with tax/shipping
5. **Wishlist** - Saved products for later
6. **About** - Company mission and product information
7. **FAQ** - Frequently asked questions about products and policies
8. **Shipping & Returns** - Shipping and return policies
9. **Privacy Policy** - Data protection and privacy information
10. **Terms & Conditions** - Terms of service

## Tech Stack

- **Framework**: Next.js 16 with App Router
- **UI Components**: Shadcn/ui with Radix UI
- **Styling**: Tailwind CSS 4 with custom design tokens
- **Icons**: Lucide React
- **Images**: Next.js Image optimization with generated product images
- **State Management**: React Context API with localStorage persistence
- **Language**: TypeScript
- **Font**: Geist (system fonts)

## Project Structure

```
/vercel/share/v0-project/
├── app/
│   ├── layout.tsx           # Root layout with providers
│   ├── page.tsx             # Homepage
│   ├── products/
│   │   ├── page.tsx         # Product listing with filtering
│   │   └── [id]/
│   │       └── page.tsx     # Product detail page
│   ├── cart/
│   │   └── page.tsx         # Shopping cart
│   ├── wishlist/
│   │   └── page.tsx         # Wishlist
│   ├── about/
│   │   └── page.tsx         # About page
│   ├── faq/
│   │   └── page.tsx         # FAQ page
│   ├── shipping/
│   │   └── page.tsx         # Shipping policy
│   ├── privacy/
│   │   └── page.tsx         # Privacy policy
│   ├── terms/
│   │   └── page.tsx         # Terms & conditions
│   ├── globals.css          # Global styles with design tokens
│   └── page.tsx             # Home page
├── components/
│   ├── header.tsx           # Navigation header
│   ├── footer.tsx           # Footer
│   ├── hero.tsx             # Hero section
│   ├── categories-section.tsx
│   ├── featured-products.tsx
│   └── product-card.tsx     # Product card component
├── lib/
│   ├── types.ts             # TypeScript types
│   ├── products.ts          # Mock product data
│   ├── context.tsx          # React context for cart & wishlist
│   └── utils.ts             # Utility functions
├── public/
│   └── images/              # Product images (18 generated)
├── tailwind.config.ts       # Tailwind CSS configuration
├── tsconfig.json            # TypeScript configuration
├── next.config.mjs          # Next.js configuration
└── package.json             # Dependencies
```

## Getting Started

### Prerequisites
- Node.js 18+ 
- pnpm (or npm/yarn)

### Installation

```bash
# Install dependencies
pnpm install

# Run development server
pnpm dev

# Open http://localhost:3000 in your browser
```

### Build for Production

```bash
pnpm build
pnpm start
```

## Key Components

### Cart & Wishlist System
- **Context-based state management** using React Context API
- **Persistent storage** using localStorage
- **Real-time updates** across components
- **Automatic cart count** in header navigation

### Product Filtering
- **Category filtering** - Filter by product type
- **Price range filtering** - Min/max price inputs and slider
- **Rating filtering** - Filter by star ratings
- **Text search** - Real-time search across products

### Shopping Cart
- **Quantity management** - Increase/decrease quantities
- **Tax calculation** - Automatic 5% tax calculation
- **Shipping calculation** - Free shipping above ₹1,000
- **Order summary** - Clear breakdown of costs

## Mock Data

The project includes 18 sample products across 6 categories:
- **Cold-Pressed Oils** (5 products)
- **Ghee** (2 products)
- **Honey** (2 products)
- **Healthy Foods** (3 products)
- **Health Supplements** (3 products)
- **Ayurvedic Medicines** (3 products)

Each product includes:
- Name, description, price
- Product image (AI-generated)
- Rating and review count
- Health benefits
- Certification information
- Stock status

## Design System

### Colors
- **Primary**: Sage Green (#52, 12, 160 in OkLCh) - Natural, calming
- **Secondary**: Warm Gold (#75, 15, 70 in OkLCh) - Organic, premium
- **Accent**: Earth Orange (#65, 18, 40 in OkLCh) - Energetic, warm
- **Neutrals**: Cream backgrounds, gray text, natural borders

### Typography
- **Headings**: Geist Sans (default)
- **Body**: Geist Sans (default)
- **Monospace**: Geist Mono (fallback)
- **Line Height**: 1.5-1.6 for optimal readability

## Future Development (Backend Ready)

The frontend is structured to easily integrate with a backend:

### API Integration Points
1. **Product Management** - Replace mock data with API calls
2. **User Accounts** - Login, registration, order history
3. **Checkout** - Payment processing integration
4. **Order Management** - Order tracking and history
5. **Reviews** - Fetch and post customer reviews
6. **Analytics** - Track user behavior and conversions

### Recommended Backend Stack
- **Database**: PostgreSQL or MongoDB
- **Authentication**: JWT or session-based
- **Payment**: Stripe or Razorpay integration
- **API**: REST or GraphQL endpoints

## Performance Optimizations

- **Image Optimization**: Next.js Image component with automatic optimization
- **Code Splitting**: App Router automatically code-splits pages
- **CSS-in-JS**: Tailwind CSS with tree-shaking
- **LocalStorage**: Persistent cart/wishlist without server calls
- **Responsive Images**: Automatic srcset generation

## Accessibility

- **Semantic HTML**: Proper heading structure and landmarks
- **ARIA Labels**: Labels for screen readers
- **Color Contrast**: WCAG AA compliant
- **Keyboard Navigation**: Full keyboard support
- **Focus Management**: Clear focus indicators

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Android)

## License

This project is provided as-is for development and commercial use.

## Support

For questions or issues during development, refer to:
- Next.js Documentation: https://nextjs.org/docs
- Tailwind CSS: https://tailwindcss.com/docs
- Shadcn/ui: https://ui.shadcn.com
- React Documentation: https://react.dev

---

**Next Steps**: Connect this frontend to a backend API to enable real user accounts, payment processing, and order management.
