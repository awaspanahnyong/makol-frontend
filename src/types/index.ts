// User Roles and Enums
export type UserRole = 'BUYER' | 'SELLER' | 'SUPERADMIN';

export type ProductCategory = 'kelapa' | 'jagung' | 'turunan';

export type OrderStatus = 'pending' | 'paid' | 'failed';

export type OrderType = 'PRODUCT_PURCHASE' | 'EQUIPMENT_RENTAL';

export type PricingType = 'per_hour' | 'per_day' | 'per_week';

export type RentalDurationType = 'hour' | 'day' | 'week';

// Core User
export interface User {
  id: string;
  email: string;
  phone_number: string;
  name?: string;
  role: UserRole;
  is_active?: boolean;
  created_at: string;
  updated_at?: string;
}

// Auth Types
export interface RegisterRequest {
  email: string;
  phone_number: string;
  password: string;
  role: UserRole;
  name?: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RefreshRequest {
  refresh_token: string;
}

export interface AuthResponse {
  access_token: string;
  refresh_token: string;
  token_type?: string;
  expires_in?: number;
  user: User;
}

// Products
export interface Product {
  id: string;
  seller_id: string;
  name: string;
  category: ProductCategory;
  price: number;
  unit: string;
  stock: number;
  short_description?: string | null;
  image_url?: string | null;
  seller?: User | null;
  created_at: string;
  updated_at: string;
}

export interface ProductCreateRequest {
  name: string;
  category: ProductCategory;
  price: number;
  unit: string;
  stock: number;
  short_description?: string;
  image_url?: string;
}

export interface ProductUpdateRequest {
  name?: string;
  category?: ProductCategory;
  price?: number;
  unit?: string;
  stock?: number;
  short_description?: string;
  image_url?: string;
}

// Rental Items
export interface RentalItem {
  id: string;
  seller_id?: string;
  name: string;
  description?: string | null;
  images?: string[] | null;
  available_units: number;
  pricing_type: PricingType;
  price_per_hour?: number | null;
  price_per_day?: number | null;
  price_per_week?: number | null;
  seller?: User | null;
  created_at: string;
  updated_at: string;
}

export interface RentalItemCreateRequest {
  name: string;
  description?: string;
  images?: string[];
  available_units: number;
  pricing_type: PricingType;
  price_per_hour?: number | null;
  price_per_day?: number | null;
  price_per_week?: number | null;
}

export interface RentalItemUpdateRequest {
  name?: string;
  description?: string;
  images?: string[];
  available_units?: number;
  pricing_type?: PricingType;
  price_per_hour?: number | null;
  price_per_day?: number | null;
  price_per_week?: number | null;
}

// Cart
export interface CartItem {
  product_id?: string | null;
  quantity: number;
  price_snapshot: number;
  product?: Product | null;
  subtotal: number;
  rental_item_id?: string | null;
  duration_type?: RentalDurationType | null;
  item_type: 'product' | 'rental';
  rental_item?: RentalItem | null;
}

export interface Cart {
  id: string;
  buyer_id: string;
  items: CartItem[];
  total_amount: number;
  total_items: number;
  created_at?: string;
  updated_at?: string;
}

export interface AddToCartRequest {
  quantity: number;
  product_id?: string | null;
  rental_item_id?: string | null;
  duration_type?: RentalDurationType | null;
  item_type?: 'product' | 'rental';
}

export interface UpdateCartItemRequest {
  quantity: number;
}

// Orders
export interface OrderItem {
  product_id?: string | null;
  quantity: number;
  price: number;
  subtotal: number;
  product?: Product | null;
  rental_item_id?: string | null;
  duration_type?: RentalDurationType | null;
  item_type: 'product' | 'rental';
  rental_item?: RentalItem | null;
}

export interface Order {
  id: string;
  buyer_id: string;
  total_amount: number;
  status: OrderStatus;
  items: OrderItem[];
  order_type?: OrderType;
  created_at: string;
  updated_at?: string;
}

export interface SimulatePayRequest {
  simulate?: 'success' | 'failure';
}

// Seller Dashboard Analytics
export interface DailySales {
  date: string;
  sales: number;
  orders_count?: number;
}

export interface TopProduct {
  product_id: string;
  name: string;
  total_sold: number;
  revenue: number;
}

export interface DailyRentalRevenue {
  date: string;
  revenue: number;
  orders_count?: number;
}

export interface TopRentedItem {
  rental_item_id: string;
  name: string;
  total_rented: number;
  revenue: number;
}

export interface SellerDashboardResponse {
  total_sales_revenue: number;
  total_orders: number;
  total_units_sold: number;
  average_order_value: number;
  sales_last_7_days: DailySales[];
  top_3_best_selling_products: TopProduct[];
  total_rental_revenue: number;
  total_rental_orders: number;
  total_rented_units: number;
  average_rental_order_value: number;
  rental_revenue_last_7_days: DailyRentalRevenue[];
  top_3_rented_items: TopRentedItem[];
}

// Midtrans Payment
export interface MidtransCreatePaymentRequest {
  order_id: string;
  gross_amount: number;
  customer_details?: Record<string, unknown>;
  item_details?: Record<string, unknown>[];
}

export interface MidtransCreatePaymentData {
  order_id: string;
  snap_token: string;
  redirect_url: string;
}

export interface MidtransCreatePaymentResponse {
  success: boolean;
  message: string;
  data: MidtransCreatePaymentData;
}

// Admin Types
export interface AdminUpdateUserRequest {
  role?: UserRole;
  is_active?: boolean;
}

export interface AdminUpdateOrderStatusRequest {
  status: OrderStatus;
}

// API Metadata and Standard Envelope
export interface PaginationMeta {
  page?: number;
  limit?: number;
  total?: number;
  totalPages?: number;
  timestamp?: string;
  request_id?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  meta?: PaginationMeta;
}

export interface ApiListResponse<T> {
  success: boolean;
  message: string;
  data: T[];
  meta?: PaginationMeta;
}

export interface ErrorResponse {
  success: false;
  message: string;
  error?: {
    code?: string;
    details?: Record<string, string[]>;
  };
  meta?: {
    timestamp?: string;
    request_id?: string;
  };
}
