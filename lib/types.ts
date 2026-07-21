// export type Category = 'oils' | 'ghee' | 'honey' | 'healthy-foods' | 'butter' | 'medicines'

// export interface Product {
//   id: string
//   name: string
//   description: string
//   price: number
//   originalPrice?: number
//   image: string
//   category: Category
//   rating: number
//   reviewCount: number
//   inStock: boolean
//   quantity?: number
//   unit: string
//   benefits: string[]
//   certification?: string
// }

// export interface CartItem extends Product {
//   cartQuantity: number
// }

// export interface Review {
//   id: string
//   productId: string
//   author: string
//   rating: number
//   title: string
//   text: string
//   date: string
//   helpful: number
// }

// export interface FilterOptions {
//   categories: Category[]
//   priceRange: [number, number]
//   rating: number
//   inStockOnly: boolean
// }



export type Category =
  | 'oils'
  | 'ghee'
  | 'honey'
  | 'healthy-foods'
  | 'butter'


export interface ProductVariant {
  unit: string
  price: number
}

export interface Product {
  id: string
  name: string
  description: string

  // REMOVE OLD SINGLE PRICE
  // price: number

  originalPrice?: number

  image: string
  category: Category

  rating: number
  reviewCount: number

  inStock: boolean

  quantity?: number

  // REMOVE OLD SINGLE UNIT
  // unit: string

  // NEW MULTIPLE VARIANTS
  variants: ProductVariant[]

  benefits: string[]

  certification?: string
}

export interface CartItem extends Product {
  cartQuantity: number

  selectedVariant?: ProductVariant
}

export interface Review {
  id: string
  productId: string
  author: string
  rating: number
  title: string
  text: string
  date: string
  helpful: number
}

export interface FilterOptions {
  categories: Category[]
  priceRange: [number, number]
  rating: number
  inStockOnly: boolean
}