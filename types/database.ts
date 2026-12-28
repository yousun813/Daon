
export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export type Database = {
  
  "public": {
          Tables: {
            "category": {
                  Row: {
                    "created_at": string,"description": string,"id": string,"image_url": string | null,"is_published": boolean,"material": string,"min_quantity": string,"name": string,"size": string,"slug": string,"sort_order": number,"updated_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string,"description": string,"id"?: string,"image_url"?: string | null,"is_published"?: boolean,"material": string,"min_quantity": string,"name": string,"size": string,"slug": string,"sort_order"?: number,"updated_at"?: string
                  }
                  Update: {
                    "created_at"?: string,"description"?: string,"id"?: string,"image_url"?: string | null,"is_published"?: boolean,"material"?: string,"min_quantity"?: string,"name"?: string,"size"?: string,"slug"?: string,"sort_order"?: number,"updated_at"?: string
                  }
                  Relationships: [
                    
                  ]
                },"faq": {
                  Row: {
                    "answer": string,"created_at": string,"id": string,"question": string,"sort_order": number,"updated_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "answer": string,"created_at"?: string,"id"?: string,"question": string,"sort_order": number,"updated_at"?: string
                  }
                  Update: {
                    "answer"?: string,"created_at"?: string,"id"?: string,"question"?: string,"sort_order"?: number,"updated_at"?: string
                  }
                  Relationships: [
                    
                  ]
                },"inquiry": {
                  Row: {
                    "admin_memo": string | null,"budget": string | null,"category_id": string | null,"client_token": string,"company_name": string | null,"created_at": string,"customer_type": string,"department": string | null,"desired_date": string | null,"desired_size": string | null,"email": string | null,"email_error": string | null,"email_status": string,"id": string,"inquiry_type": string,"ip_hash": string | null,"message": string,"name": string,"phone": string | null,"privacy_consent_at": string,"purpose": string | null,"quantity": string | null,"status": string,"updated_at": string,"work_id": string | null,"work_title_snapshot": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "admin_memo"?: string | null,"budget"?: string | null,"category_id"?: string | null,"client_token": string,"company_name"?: string | null,"created_at"?: string,"customer_type": string,"department"?: string | null,"desired_date"?: string | null,"desired_size"?: string | null,"email"?: string | null,"email_error"?: string | null,"email_status"?: string,"id"?: string,"inquiry_type": string,"ip_hash"?: string | null,"message": string,"name": string,"phone"?: string | null,"privacy_consent_at": string,"purpose"?: string | null,"quantity"?: string | null,"status"?: string,"updated_at"?: string,"work_id"?: string | null,"work_title_snapshot"?: string | null
                  }
                  Update: {
                    "admin_memo"?: string | null,"budget"?: string | null,"category_id"?: string | null,"client_token"?: string,"company_name"?: string | null,"created_at"?: string,"customer_type"?: string,"department"?: string | null,"desired_date"?: string | null,"desired_size"?: string | null,"email"?: string | null,"email_error"?: string | null,"email_status"?: string,"id"?: string,"inquiry_type"?: string,"ip_hash"?: string | null,"message"?: string,"name"?: string,"phone"?: string | null,"privacy_consent_at"?: string,"purpose"?: string | null,"quantity"?: string | null,"status"?: string,"updated_at"?: string,"work_id"?: string | null,"work_title_snapshot"?: string | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "inquiry_category_id_fkey"
      columns: ["category_id"]
isOneToOne: false
      referencedRelation: "category"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "inquiry_work_id_fkey"
      columns: ["work_id"]
isOneToOne: false
      referencedRelation: "work"
      referencedColumns: ["id"]
    }
                  ]
                },"process_step": {
                  Row: {
                    "created_at": string,"description": string,"duration": string,"id": string,"preparation": string,"sort_order": number,"title": string,"updated_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string,"description": string,"duration": string,"id"?: string,"preparation": string,"sort_order": number,"title": string,"updated_at"?: string
                  }
                  Update: {
                    "created_at"?: string,"description"?: string,"duration"?: string,"id"?: string,"preparation"?: string,"sort_order"?: number,"title"?: string,"updated_at"?: string
                  }
                  Relationships: [
                    
                  ]
                },"site_content": {
                  Row: {
                    "created_at": string,"id": string,"key": string,"page": string,"updated_at": string,"value": string
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string,"id"?: string,"key": string,"page": string,"updated_at"?: string,"value": string
                  }
                  Update: {
                    "created_at"?: string,"id"?: string,"key"?: string,"page"?: string,"updated_at"?: string,"value"?: string
                  }
                  Relationships: [
                    
                  ]
                },"work": {
                  Row: {
                    "audience": string,"category_id": string,"created_at": string,"description": string,"id": string,"images": (string)[],"is_featured": boolean,"is_published": boolean,"material": string,"production_period": string,"size": string,"slug": string,"sort_order": number,"title": string,"updated_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "audience": string,"category_id": string,"created_at"?: string,"description": string,"id"?: string,"images"?: (string)[],"is_featured"?: boolean,"is_published"?: boolean,"material": string,"production_period": string,"size": string,"slug": string,"sort_order"?: number,"title": string,"updated_at"?: string
                  }
                  Update: {
                    "audience"?: string,"category_id"?: string,"created_at"?: string,"description"?: string,"id"?: string,"images"?: (string)[],"is_featured"?: boolean,"is_published"?: boolean,"material"?: string,"production_period"?: string,"size"?: string,"slug"?: string,"sort_order"?: number,"title"?: string,"updated_at"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "work_category_id_fkey"
      columns: ["category_id"]
isOneToOne: false
      referencedRelation: "category"
      referencedColumns: ["id"]
    }
                  ]
                }
          }
          Views: {
            [_ in never]: never
          }
          Functions: {
            [_ in never]: never
          }
          Enums: {
            [_ in never]: never
          }
          CompositeTypes: {
            [_ in never]: never
          }
        }
}

type DatabaseWithoutInternals = Omit<Database, '__InternalSupabase'>

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
  ? (DefaultSchema["Tables"] & DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
      Row: infer R
    }
    ? R
    : never
  : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
  ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
      Insert: infer I
    }
    ? I
    : never
  : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
  ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
      Update: infer U
    }
    ? U
    : never
  : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never
> = DefaultSchemaEnumNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
  ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
  : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never
> = PublicCompositeTypeNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
  ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
  : never

export const Constants = {
  "public": {
          Enums: {
            
          }
        }
} as const
