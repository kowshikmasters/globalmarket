export interface Product {
  id: string
  name: string
  description: string
  price: number
  currency: string
  category: string
  imageUrl: string
  createdAt: string
}

export interface ProductsResponse {
  products: Product[]
  total: number
  page: number
  totalPages: number
}
