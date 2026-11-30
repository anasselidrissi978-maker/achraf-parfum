export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type AdminRole = "admin" | "staff";
export type ProductGender = "homme" | "femme" | "unisexe";
export type ProductAvailability = "available" | "low_stock" | "out_of_stock" | "draft";
export type OrderStatus = "new" | "confirmed" | "preparing" | "shipped" | "delivered" | "cancelled";
export type PaymentStatus = "paid" | "unpaid" | "partial";

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: { id: string; full_name: string | null; role: AdminRole; created_at: string; updated_at: string };
        Insert: { id: string; full_name?: string | null; role?: AdminRole; created_at?: string; updated_at?: string };
        Update: { full_name?: string | null; role?: AdminRole; updated_at?: string };
        Relationships: [];
      };
      brands: {
        Row: { id: string; name: string; slug: string; logo_url: string | null; display_order: number; is_active: boolean; created_at: string; updated_at: string };
        Insert: { id?: string; name: string; slug: string; logo_url?: string | null; display_order?: number; is_active?: boolean; created_at?: string; updated_at?: string };
        Update: { name?: string; slug?: string; logo_url?: string | null; display_order?: number; is_active?: boolean; updated_at?: string };
        Relationships: [];
      };
      categories: {
        Row: { id: string; name: string; slug: string; description: string | null; display_order: number; is_active: boolean; created_at: string; updated_at: string };
        Insert: { id?: string; name: string; slug: string; description?: string | null; display_order?: number; is_active?: boolean; created_at?: string; updated_at?: string };
        Update: { name?: string; slug?: string; description?: string | null; display_order?: number; is_active?: boolean; updated_at?: string };
        Relationships: [];
      };
      products: {
        Row: {
          id: string; name: string; slug: string; description: string | null; description_ar: string | null; sku: string | null;
          price: number; compare_at_price: number | null; stock: number; category_id: string | null;
          brand_id: string | null; gender: ProductGender; concentration: string | null; size_ml: number | null;
          olfactory_family: string | null;
          notes_top: string[]; notes_heart: string[]; notes_base: string[]; image_url: string | null;
          gallery: string[]; availability: ProductAvailability; low_stock_threshold: number; is_active: boolean; is_featured: boolean;
          display_order: number; seo_title: string | null; seo_description: string | null; created_at: string; updated_at: string;
        };
        Insert: {
          id?: string; name: string; slug: string; description?: string | null; description_ar?: string | null; sku?: string | null;
          price?: number; compare_at_price?: number | null; stock?: number; category_id?: string | null;
          brand_id?: string | null; gender?: ProductGender; concentration?: string | null; size_ml?: number | null;
          olfactory_family?: string | null;
          notes_top?: string[]; notes_heart?: string[]; notes_base?: string[]; image_url?: string | null;
          gallery?: string[]; availability?: ProductAvailability; low_stock_threshold?: number; is_active?: boolean; is_featured?: boolean;
          display_order?: number; seo_title?: string | null; seo_description?: string | null; created_at?: string; updated_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["products"]["Insert"]>;
        Relationships: [
          { foreignKeyName: "products_brand_id_fkey"; columns: ["brand_id"]; isOneToOne: false; referencedRelation: "brands"; referencedColumns: ["id"] },
          { foreignKeyName: "products_category_id_fkey"; columns: ["category_id"]; isOneToOne: false; referencedRelation: "categories"; referencedColumns: ["id"] },
        ];
      };
      customers: {
        Row: { id: string; full_name: string; phone: string; email: string | null; address: string | null; city: string | null; created_at: string; updated_at: string };
        Insert: { id?: string; full_name: string; phone: string; email?: string | null; address?: string | null; city?: string | null; created_at?: string; updated_at?: string };
        Update: { full_name?: string; phone?: string; email?: string | null; address?: string | null; city?: string | null; updated_at?: string };
        Relationships: [];
      };
      orders: {
        Row: { id: string; order_number: string; customer_id: string | null; status: OrderStatus; payment_status: PaymentStatus; payment_method: string | null; subtotal: number; delivery_fee: number; total: number; shipping_address: string | null; city: string | null; notes: string | null; created_at: string; updated_at: string };
        Insert: { id?: string; order_number?: string; customer_id?: string | null; status?: OrderStatus; payment_status?: PaymentStatus; payment_method?: string | null; subtotal?: number; delivery_fee?: number; total?: number; shipping_address?: string | null; city?: string | null; notes?: string | null; created_at?: string; updated_at?: string };
        Update: { status?: OrderStatus; payment_status?: PaymentStatus; payment_method?: string | null; subtotal?: number; delivery_fee?: number; total?: number; shipping_address?: string | null; city?: string | null; notes?: string | null; updated_at?: string };
        Relationships: [{ foreignKeyName: "orders_customer_id_fkey"; columns: ["customer_id"]; isOneToOne: false; referencedRelation: "customers"; referencedColumns: ["id"] }];
      };
      order_items: {
        Row: { id: string; order_id: string; product_id: string | null; product_name: string; quantity: number; unit_price: number; total: number; created_at: string };
        Insert: { id?: string; order_id: string; product_id?: string | null; product_name: string; quantity?: number; unit_price: number; total: number; created_at?: string };
        Update: { product_name?: string; quantity?: number; unit_price?: number; total?: number };
        Relationships: [
          { foreignKeyName: "order_items_order_id_fkey"; columns: ["order_id"]; isOneToOne: false; referencedRelation: "orders"; referencedColumns: ["id"] },
          { foreignKeyName: "order_items_product_id_fkey"; columns: ["product_id"]; isOneToOne: false; referencedRelation: "products"; referencedColumns: ["id"] },
        ];
      };
      order_status_history: {
        Row: { id: string; order_id: string; status: OrderStatus; note: string | null; created_at: string; created_by: string | null };
        Insert: { id?: string; order_id: string; status: OrderStatus; note?: string | null; created_at?: string; created_by?: string | null };
        Update: { status?: OrderStatus; note?: string | null };
        Relationships: [{ foreignKeyName: "order_status_history_order_id_fkey"; columns: ["order_id"]; isOneToOne: false; referencedRelation: "orders"; referencedColumns: ["id"] }];
      };
      store_settings: {
        Row: { id: number; store_name: string; whatsapp: string | null; phone: string | null; address: string | null; instagram: string | null; facebook: string | null; opening_hours: string | null; logo_url: string | null; banner_url: string | null; delivery_fee: number; free_delivery_from: number | null; updated_at: string };
        Insert: { id?: number; store_name?: string; whatsapp?: string | null; phone?: string | null; address?: string | null; instagram?: string | null; facebook?: string | null; opening_hours?: string | null; logo_url?: string | null; banner_url?: string | null; delivery_fee?: number; free_delivery_from?: number | null; updated_at?: string };
        Update: { store_name?: string; whatsapp?: string | null; phone?: string | null; address?: string | null; instagram?: string | null; facebook?: string | null; opening_hours?: string | null; logo_url?: string | null; banner_url?: string | null; delivery_fee?: number; free_delivery_from?: number | null; updated_at?: string };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: {
      is_admin: { Args: Record<PropertyKey, never>; Returns: boolean };
      get_delivery_terms: { Args: Record<PropertyKey, never>; Returns: { delivery_fee: number; free_delivery_from: number | null }[] };
      create_order: {
        Args: {
          p_full_name: string;
          p_phone: string;
          p_email: string | null;
          p_customer_address: string | null;
          p_customer_city: string | null;
          p_payment_method: string | null;
          p_shipping_address: string | null;
          p_order_city: string | null;
          p_notes: string | null;
          p_fulfillment_mode: "domicile" | "boutique";
          p_items: Json;
        };
        Returns: {
          order_id: string;
          order_number: string;
          order_subtotal: number;
          order_delivery_fee: number;
          order_total: number;
        }[];
      };
      create_order_once: {
        Args: {
          p_request_key: string;
          p_full_name: string;
          p_phone: string;
          p_email: string | null;
          p_customer_address: string | null;
          p_customer_city: string | null;
          p_payment_method: string | null;
          p_shipping_address: string | null;
          p_order_city: string | null;
          p_notes: string | null;
          p_fulfillment_mode: "domicile" | "boutique";
          p_items: Json;
          p_expected_total: number;
        };
        Returns: {
          order_id: string;
          order_number: string;
          order_subtotal: number;
          order_delivery_fee: number;
          order_total: number;
        }[];
      };
    };
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
}
