export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "12.2.3"
  }
  public: {
    Tables: {
      activities: {
        Row: {
          activity_tags: Json | null
          audience_tags: Json | null
          availability_status: string
          available_days: Json | null
          available_seasons: Json | null
          booking_required: boolean
          booking_type: string | null
          created_at: string
          description: string | null
          disclaimer: string | null
          distance: string | null
          duration_hours: number | null
          duration_minutes: number | null
          id: string
          image: string | null
          image_key: string | null
          is_active: boolean
          is_on_property: boolean | null
          location_name: string | null
          media_keys: Json | null
          media_urls: Json | null
          price_amount: number | null
          price_range_max: number | null
          price_range_min: number | null
          price_type: string | null
          rules_regulations: string | null
          tags: Json | null
          timings: Json | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          activity_tags?: Json | null
          audience_tags?: Json | null
          availability_status?: string
          available_days?: Json | null
          available_seasons?: Json | null
          booking_required?: boolean
          booking_type?: string | null
          created_at?: string
          description?: string | null
          disclaimer?: string | null
          distance?: string | null
          duration_hours?: number | null
          duration_minutes?: number | null
          id?: string
          image?: string | null
          image_key?: string | null
          is_active?: boolean
          is_on_property?: boolean | null
          location_name?: string | null
          media_keys?: Json | null
          media_urls?: Json | null
          price_amount?: number | null
          price_range_max?: number | null
          price_range_min?: number | null
          price_type?: string | null
          rules_regulations?: string | null
          tags?: Json | null
          timings?: Json | null
          title: string
          updated_at?: string
        }
        Update: {
          activity_tags?: Json | null
          audience_tags?: Json | null
          availability_status?: string
          available_days?: Json | null
          available_seasons?: Json | null
          booking_required?: boolean
          booking_type?: string | null
          created_at?: string
          description?: string | null
          disclaimer?: string | null
          distance?: string | null
          duration_hours?: number | null
          duration_minutes?: number | null
          id?: string
          image?: string | null
          image_key?: string | null
          is_active?: boolean
          is_on_property?: boolean | null
          location_name?: string | null
          media_keys?: Json | null
          media_urls?: Json | null
          price_amount?: number | null
          price_range_max?: number | null
          price_range_min?: number | null
          price_type?: string | null
          rules_regulations?: string | null
          tags?: Json | null
          timings?: Json | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      addons: {
        Row: {
          category: string
          created_at: string
          description: string | null
          id: string
          is_active: boolean
          name: string
          price: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category: string
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          name: string
          price?: number
          updated_at?: string
        }
        Update: {
          category?: string
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          name?: string
          price?: number
          updated_at?: string
        }
        Relationships: []
      }
      admin_audit_log: {
        Row: {
          action: string
          actor_email: string | null
          actor_name: string | null
          admin_user_id: string
          created_at: string
          id: string
          ip_address: unknown
          new_values: Json | null
          old_values: Json | null
          record_key: string | null
          target_id: string | null
          target_table: string | null
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_email?: string | null
          actor_name?: string | null
          admin_user_id: string
          created_at?: string
          id?: string
          ip_address?: unknown
          new_values?: Json | null
          old_values?: Json | null
          record_key?: string | null
          target_id?: string | null
          target_table?: string | null
          user_agent?: string | null
        }
        Update: {
          action?: string
          actor_email?: string | null
          actor_name?: string | null
          admin_user_id?: string
          created_at?: string
          id?: string
          ip_address?: unknown
          new_values?: Json | null
          old_values?: Json | null
          record_key?: string | null
          target_id?: string | null
          target_table?: string | null
          user_agent?: string | null
        }
        Relationships: []
      }
      admin_invitations: {
        Row: {
          accepted_at: string | null
          created_at: string
          email: string
          expires_at: string
          id: string
          invitation_token: string
          invited_by: string
          role: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          accepted_at?: string | null
          created_at?: string
          email: string
          expires_at?: string
          id?: string
          invitation_token: string
          invited_by: string
          role: string
          updated_at?: string
        }
        Update: {
          accepted_at?: string | null
          created_at?: string
          email?: string
          expires_at?: string
          id?: string
          invitation_token?: string
          invited_by?: string
          role?: string
          updated_at?: string
        }
        Relationships: []
      }
      admin_profiles: {
        Row: {
          created_at: string
          email: string
          id: string
          role: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          role?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          role?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      api_integration_secrets: {
        Row: {
          created_at: string
          id: string
          integration_id: string
          key: string
          updated_at: string
          value_encrypted: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          integration_id: string
          key: string
          updated_at?: string
          value_encrypted: string
        }
        Update: {
          created_at?: string
          id?: string
          integration_id?: string
          key?: string
          updated_at?: string
          value_encrypted?: string
        }
        Relationships: [
          {
            foreignKeyName: "api_integration_secrets_integration_id_fkey"
            columns: ["integration_id"]
            isOneToOne: false
            referencedRelation: "api_integrations"
            referencedColumns: ["id"]
          },
        ]
      }
      api_integrations: {
        Row: {
          category: string
          config_keys: NonNullable<Json>
          created_at: string
          description: string | null
          id: string
          integration_key: string
          is_enabled: boolean
          last_verified_at: string | null
          name: string
          public_config: NonNullable<Json>
          secret_keys: NonNullable<Json>
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category: string
          config_keys?: NonNullable<Json>
          created_at?: string
          description?: string | null
          id?: string
          integration_key: string
          is_enabled?: boolean
          last_verified_at?: string | null
          name: string
          public_config?: NonNullable<Json>
          secret_keys?: NonNullable<Json>
          status?: string
          updated_at?: string
        }
        Update: {
          category?: string
          config_keys?: NonNullable<Json>
          created_at?: string
          description?: string | null
          id?: string
          integration_key?: string
          is_enabled?: boolean
          last_verified_at?: string | null
          name?: string
          public_config?: NonNullable<Json>
          secret_keys?: NonNullable<Json>
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      blog_posts: {
        Row: {
          author: string
          category: string
          content: string
          created_at: string
          featured_image: string | null
          featured_image_key: string | null
          id: string
          is_published: boolean
          meta_description: string | null
          meta_title: string | null
          publish_date: string | null
          slug: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          author: string
          category: string
          content: string
          created_at?: string
          featured_image?: string | null
          featured_image_key?: string | null
          id?: string
          is_published?: boolean
          meta_description?: string | null
          meta_title?: string | null
          publish_date?: string | null
          slug: string
          title: string
          updated_at?: string
        }
        Update: {
          author?: string
          category?: string
          content?: string
          created_at?: string
          featured_image?: string | null
          featured_image_key?: string | null
          id?: string
          is_published?: boolean
          meta_description?: string | null
          meta_title?: string | null
          publish_date?: string | null
          slug?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      booking_order_quotes: {
        Row: {
          amount: number
          created_at: string
          currency: string
          expires_at: string | null
          order_id: string
          quote: NonNullable<Json>
          request: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          currency?: string
          expires_at?: string | null
          order_id: string
          quote: NonNullable<Json>
          request: NonNullable<Json>
        }
        Update: {
          amount?: number
          created_at?: string
          currency?: string
          expires_at?: string | null
          order_id?: string
          quote?: NonNullable<Json>
          request?: NonNullable<Json>
        }
        Relationships: []
      }
      booking_waitlist: {
        Row: {
          alternative_date_range_end: string | null
          alternative_date_range_start: string | null
          check_in: string
          check_out: string
          created_at: string
          expires_at: string | null
          flexible_dates: boolean | null
          guest_email: string | null
          guest_name: string
          guest_phone: string | null
          guests_count: number
          id: string
          max_price_willing: number | null
          notify_email: boolean | null
          notify_sms: boolean | null
          original_booking_attempt_id: string | null
          preferred_room_unit_id: string | null
          priority_score: number | null
          room_type_id: string | null
          special_requests: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          alternative_date_range_end?: string | null
          alternative_date_range_start?: string | null
          check_in: string
          check_out: string
          created_at?: string
          expires_at?: string | null
          flexible_dates?: boolean | null
          guest_email?: string | null
          guest_name: string
          guest_phone?: string | null
          guests_count?: number
          id?: string
          max_price_willing?: number | null
          notify_email?: boolean | null
          notify_sms?: boolean | null
          original_booking_attempt_id?: string | null
          preferred_room_unit_id?: string | null
          priority_score?: number | null
          room_type_id?: string | null
          special_requests?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          alternative_date_range_end?: string | null
          alternative_date_range_start?: string | null
          check_in?: string
          check_out?: string
          created_at?: string
          expires_at?: string | null
          flexible_dates?: boolean | null
          guest_email?: string | null
          guest_name?: string
          guest_phone?: string | null
          guests_count?: number
          id?: string
          max_price_willing?: number | null
          notify_email?: boolean | null
          notify_sms?: boolean | null
          original_booking_attempt_id?: string | null
          preferred_room_unit_id?: string | null
          priority_score?: number | null
          room_type_id?: string | null
          special_requests?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "booking_waitlist_preferred_room_unit_id_fkey"
            columns: ["preferred_room_unit_id"]
            isOneToOne: false
            referencedRelation: "room_units"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "booking_waitlist_room_type_id_fkey"
            columns: ["room_type_id"]
            isOneToOne: false
            referencedRelation: "room_types"
            referencedColumns: ["id"]
          },
        ]
      }
      bookings: {
        Row: {
          booking_id: string
          cancellation_policy_code: string | null
          check_in: string
          check_out: string
          created_at: string
          guest_counts: Json | null
          guest_email: string | null
          guest_id: string | null
          guest_name: string
          guest_phone: string | null
          guest_policy_snapshot: Json | null
          guests_count: number
          id: string
          meal_cost: number | null
          meal_plan_code: string | null
          notes: string | null
          package_id: string | null
          payment_id: string | null
          payment_method: string | null
          payment_order_id: string | null
          payment_status: string
          rate_breakdown: Json | null
          room_cost: number | null
          room_type_id: string | null
          room_unit_id: string | null
          selected_activities: Json | null
          selected_bedding: Json | null
          selected_meals: Json | null
          selected_spa_services: Json | null
          total_amount: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          booking_id: string
          cancellation_policy_code?: string | null
          check_in: string
          check_out: string
          created_at?: string
          guest_counts?: Json | null
          guest_email?: string | null
          guest_id?: string | null
          guest_name: string
          guest_phone?: string | null
          guest_policy_snapshot?: Json | null
          guests_count?: number
          id?: string
          meal_cost?: number | null
          meal_plan_code?: string | null
          notes?: string | null
          package_id?: string | null
          payment_id?: string | null
          payment_method?: string | null
          payment_order_id?: string | null
          payment_status?: string
          rate_breakdown?: Json | null
          room_cost?: number | null
          room_type_id?: string | null
          room_unit_id?: string | null
          selected_activities?: Json | null
          selected_bedding?: Json | null
          selected_meals?: Json | null
          selected_spa_services?: Json | null
          total_amount?: number
          updated_at?: string
        }
        Update: {
          booking_id?: string
          cancellation_policy_code?: string | null
          check_in?: string
          check_out?: string
          created_at?: string
          guest_counts?: Json | null
          guest_email?: string | null
          guest_id?: string | null
          guest_name?: string
          guest_phone?: string | null
          guest_policy_snapshot?: Json | null
          guests_count?: number
          id?: string
          meal_cost?: number | null
          meal_plan_code?: string | null
          notes?: string | null
          package_id?: string | null
          payment_id?: string | null
          payment_method?: string | null
          payment_order_id?: string | null
          payment_status?: string
          rate_breakdown?: Json | null
          room_cost?: number | null
          room_type_id?: string | null
          room_unit_id?: string | null
          selected_activities?: Json | null
          selected_bedding?: Json | null
          selected_meals?: Json | null
          selected_spa_services?: Json | null
          total_amount?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "bookings_guest_id_fkey"
            columns: ["guest_id"]
            isOneToOne: false
            referencedRelation: "guests"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bookings_package_id_fkey"
            columns: ["package_id"]
            isOneToOne: false
            referencedRelation: "packages"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bookings_room_type_id_fkey"
            columns: ["room_type_id"]
            isOneToOne: false
            referencedRelation: "room_types"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bookings_room_unit_id_fkey"
            columns: ["room_unit_id"]
            isOneToOne: false
            referencedRelation: "room_units"
            referencedColumns: ["id"]
          },
        ]
      }
      cancellation_policy_rules: {
        Row: {
          adjustment_type: string
          adjustment_value: number
          applies_to: string
          cancellation_terms: NonNullable<Json>
          created_at: string
          description: string | null
          display_order: number
          id: string
          is_active: boolean
          is_featured: boolean | null
          policy_code: string
          policy_name: string
          room_type_id: string | null
          season_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          adjustment_type: string
          adjustment_value?: number
          applies_to?: string
          cancellation_terms?: NonNullable<Json>
          created_at?: string
          description?: string | null
          display_order?: number
          id?: string
          is_active?: boolean
          is_featured?: boolean | null
          policy_code: string
          policy_name: string
          room_type_id?: string | null
          season_id?: string | null
          updated_at?: string
        }
        Update: {
          adjustment_type?: string
          adjustment_value?: number
          applies_to?: string
          cancellation_terms?: NonNullable<Json>
          created_at?: string
          description?: string | null
          display_order?: number
          id?: string
          is_active?: boolean
          is_featured?: boolean | null
          policy_code?: string
          policy_name?: string
          room_type_id?: string | null
          season_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "cancellation_policy_rules_room_type_id_fkey"
            columns: ["room_type_id"]
            isOneToOne: false
            referencedRelation: "room_types"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cancellation_policy_rules_season_id_fkey"
            columns: ["season_id"]
            isOneToOne: false
            referencedRelation: "seasons"
            referencedColumns: ["id"]
          },
        ]
      }
      channel_rules: {
        Row: {
          adjustment_type: string
          adjustment_value: number
          applies_to: string
          channel_id: string
          channel_name: string
          created_at: string | null
          id: string
          is_active: boolean | null
          room_type_id: string | null
          season_id: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          adjustment_type: string
          adjustment_value: number
          applies_to: string
          channel_id: string
          channel_name: string
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          room_type_id?: string | null
          season_id?: string | null
          updated_at?: string | null
        }
        Update: {
          adjustment_type?: string
          adjustment_value?: number
          applies_to?: string
          channel_id?: string
          channel_name?: string
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          room_type_id?: string | null
          season_id?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "channel_rules_channel_id_fkey"
            columns: ["channel_id"]
            isOneToOne: false
            referencedRelation: "distribution_channels"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "channel_rules_room_type_id_fkey"
            columns: ["room_type_id"]
            isOneToOne: false
            referencedRelation: "room_types"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "channel_rules_season_id_fkey"
            columns: ["season_id"]
            isOneToOne: false
            referencedRelation: "seasons"
            referencedColumns: ["id"]
          },
        ]
      }
      competitor_rates: {
        Row: {
          competitor_name: string
          competitor_price: number
          created_at: string | null
          id: string
          notes: string | null
          our_room_type_id: string | null
          rate_date: string
          room_category_comparable: string | null
          source: string | null
        }
        ComputedFields: never
        Insert: {
          competitor_name: string
          competitor_price: number
          created_at?: string | null
          id?: string
          notes?: string | null
          our_room_type_id?: string | null
          rate_date: string
          room_category_comparable?: string | null
          source?: string | null
        }
        Update: {
          competitor_name?: string
          competitor_price?: number
          created_at?: string | null
          id?: string
          notes?: string | null
          our_room_type_id?: string | null
          rate_date?: string
          room_category_comparable?: string | null
          source?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "competitor_rates_our_room_type_id_fkey"
            columns: ["our_room_type_id"]
            isOneToOne: false
            referencedRelation: "room_types"
            referencedColumns: ["id"]
          },
        ]
      }
      contact_messages: {
        Row: {
          created_at: string
          email: string
          id: string
          is_read: boolean
          message: string
          name: string
          phone: string | null
          subject: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          is_read?: boolean
          message: string
          name: string
          phone?: string | null
          subject?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          is_read?: boolean
          message?: string
          name?: string
          phone?: string | null
          subject?: string | null
        }
        Relationships: []
      }
      daily_menus: {
        Row: {
          chef_notes: string | null
          created_at: string
          desserts: Json | null
          id: string
          is_active: boolean
          mains: Json | null
          menu_date: string
          specials: Json | null
          starters: Json | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          chef_notes?: string | null
          created_at?: string
          desserts?: Json | null
          id?: string
          is_active?: boolean
          mains?: Json | null
          menu_date: string
          specials?: Json | null
          starters?: Json | null
          updated_at?: string
        }
        Update: {
          chef_notes?: string | null
          created_at?: string
          desserts?: Json | null
          id?: string
          is_active?: boolean
          mains?: Json | null
          menu_date?: string
          specials?: Json | null
          starters?: Json | null
          updated_at?: string
        }
        Relationships: []
      }
      day_types: {
        Row: {
          created_at: string
          description: string | null
          display_order: number
          id: string
          is_active: boolean
          name: string
          slug: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          display_order?: number
          id?: string
          is_active?: boolean
          name: string
          slug: string
        }
        Update: {
          created_at?: string
          description?: string | null
          display_order?: number
          id?: string
          is_active?: boolean
          name?: string
          slug?: string
        }
        Relationships: []
      }
      distribution_channels: {
        Row: {
          code: string
          created_at: string
          id: string
          is_active: boolean
          kind: string
          name: string
          notes: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          id?: string
          is_active?: boolean
          kind: string
          name: string
          notes?: string
          updated_at?: string
        }
        Update: {
          code?: string
          created_at?: string
          id?: string
          is_active?: boolean
          kind?: string
          name?: string
          notes?: string
          updated_at?: string
        }
        Relationships: []
      }
      email_settings: {
        Row: {
          admin_notification_email: string | null
          from_email: string
          from_name: string
          id: string
          reply_to: string | null
          send_booking_confirmation: boolean
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          admin_notification_email?: string | null
          from_email?: string
          from_name?: string
          id?: string
          reply_to?: string | null
          send_booking_confirmation?: boolean
          updated_at?: string
        }
        Update: {
          admin_notification_email?: string | null
          from_email?: string
          from_name?: string
          id?: string
          reply_to?: string | null
          send_booking_confirmation?: boolean
          updated_at?: string
        }
        Relationships: []
      }
      email_templates: {
        Row: {
          html_body: string
          id: string
          is_active: boolean
          name: string
          offset_hours: number
          subject: string
          template_key: string
          trigger_enabled: boolean
          trigger_event: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          html_body: string
          id?: string
          is_active?: boolean
          name: string
          offset_hours?: number
          subject: string
          template_key: string
          trigger_enabled?: boolean
          trigger_event?: string
          updated_at?: string
        }
        Update: {
          html_body?: string
          id?: string
          is_active?: boolean
          name?: string
          offset_hours?: number
          subject?: string
          template_key?: string
          trigger_enabled?: boolean
          trigger_event?: string
          updated_at?: string
        }
        Relationships: []
      }
      faq_categories: {
        Row: {
          created_at: string
          icon: string
          id: string
          is_active: boolean
          parent_id: string | null
          sort_order: number
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          icon?: string
          id?: string
          is_active?: boolean
          parent_id?: string | null
          sort_order?: number
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          icon?: string
          id?: string
          is_active?: boolean
          parent_id?: string | null
          sort_order?: number
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "faq_categories_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "faq_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      faq_items: {
        Row: {
          answer: string
          category_id: string
          created_at: string
          id: string
          is_active: boolean
          question: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          answer: string
          category_id: string
          created_at?: string
          id?: string
          is_active?: boolean
          question: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          answer?: string
          category_id?: string
          created_at?: string
          id?: string
          is_active?: boolean
          question?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "faq_items_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "faq_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      footer_sections: {
        Row: {
          content: NonNullable<Json>
          created_at: string
          id: string
          is_active: boolean
          section_key: string
          sort_order: number
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          content?: NonNullable<Json>
          created_at?: string
          id?: string
          is_active?: boolean
          section_key: string
          sort_order?: number
          title: string
          updated_at?: string
        }
        Update: {
          content?: NonNullable<Json>
          created_at?: string
          id?: string
          is_active?: boolean
          section_key?: string
          sort_order?: number
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      gallery_categories: {
        Row: {
          category_type: string | null
          created_at: string | null
          description: string | null
          id: string
          is_active: boolean | null
          name: string
          slug: string
          sort_order: number | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          category_type?: string | null
          created_at?: string | null
          description?: string | null
          id?: string
          is_active?: boolean | null
          name: string
          slug: string
          sort_order?: number | null
          updated_at?: string | null
        }
        Update: {
          category_type?: string | null
          created_at?: string | null
          description?: string | null
          id?: string
          is_active?: boolean | null
          name?: string
          slug?: string
          sort_order?: number | null
          updated_at?: string | null
        }
        Relationships: []
      }
      gallery_images: {
        Row: {
          alt_text: string | null
          caption: string | null
          category: string
          category_id: string | null
          created_at: string
          file_hash: string | null
          file_size: number | null
          guest_handle: string | null
          guest_name: string | null
          hardcoded_key: string | null
          height: number | null
          id: string
          image_url: string
          is_featured: boolean
          is_hardcoded: boolean | null
          likes_count: number | null
          location: string | null
          media_type: string
          original_filename: string | null
          sort_order: number | null
          source_type: string
          tags: Json | null
          title: string
          updated_at: string
          video_url: string | null
          width: number | null
        }
        ComputedFields: never
        Insert: {
          alt_text?: string | null
          caption?: string | null
          category: string
          category_id?: string | null
          created_at?: string
          file_hash?: string | null
          file_size?: number | null
          guest_handle?: string | null
          guest_name?: string | null
          hardcoded_key?: string | null
          height?: number | null
          id?: string
          image_url: string
          is_featured?: boolean
          is_hardcoded?: boolean | null
          likes_count?: number | null
          location?: string | null
          media_type?: string
          original_filename?: string | null
          sort_order?: number | null
          source_type?: string
          tags?: Json | null
          title: string
          updated_at?: string
          video_url?: string | null
          width?: number | null
        }
        Update: {
          alt_text?: string | null
          caption?: string | null
          category?: string
          category_id?: string | null
          created_at?: string
          file_hash?: string | null
          file_size?: number | null
          guest_handle?: string | null
          guest_name?: string | null
          hardcoded_key?: string | null
          height?: number | null
          id?: string
          image_url?: string
          is_featured?: boolean
          is_hardcoded?: boolean | null
          likes_count?: number | null
          location?: string | null
          media_type?: string
          original_filename?: string | null
          sort_order?: number | null
          source_type?: string
          tags?: Json | null
          title?: string
          updated_at?: string
          video_url?: string | null
          width?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "gallery_images_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "gallery_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      gst_tiers: {
        Row: {
          created_at: string
          display_order: number
          gst_percentage: number
          id: string
          is_active: boolean
          max_amount: number | null
          min_amount: number
          tier_name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          display_order?: number
          gst_percentage: number
          id?: string
          is_active?: boolean
          max_amount?: number | null
          min_amount?: number
          tier_name: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          display_order?: number
          gst_percentage?: number
          id?: string
          is_active?: boolean
          max_amount?: number | null
          min_amount?: number
          tier_name?: string
          updated_at?: string
        }
        Relationships: []
      }
      guest_age_policy_versions: {
        Row: {
          bands: NonNullable<Json>
          revision: number
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          bands: NonNullable<Json>
          revision: number
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          bands?: NonNullable<Json>
          revision?: number
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      guest_composition_rules: {
        Row: {
          base_guests_count: number
          created_at: string | null
          extra_adult_charge: number | null
          extra_child_charge: number | null
          extra_infant_charge: number | null
          guest_type_charges: NonNullable<Json>
          id: string
          is_active: boolean | null
          max_extra_guests: number | null
          room_type_id: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          base_guests_count?: number
          created_at?: string | null
          extra_adult_charge?: number | null
          extra_child_charge?: number | null
          extra_infant_charge?: number | null
          guest_type_charges?: NonNullable<Json>
          id?: string
          is_active?: boolean | null
          max_extra_guests?: number | null
          room_type_id?: string | null
          updated_at?: string | null
        }
        Update: {
          base_guests_count?: number
          created_at?: string | null
          extra_adult_charge?: number | null
          extra_child_charge?: number | null
          extra_infant_charge?: number | null
          guest_type_charges?: NonNullable<Json>
          id?: string
          is_active?: boolean | null
          max_extra_guests?: number | null
          room_type_id?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "guest_composition_rules_room_type_id_fkey"
            columns: ["room_type_id"]
            isOneToOne: false
            referencedRelation: "room_types"
            referencedColumns: ["id"]
          },
        ]
      }
      guest_credit_notes: {
        Row: {
          amount: number
          created_at: string
          created_by: string | null
          expires_at: string
          guest_id: string
          id: string
          is_redeemed: boolean
          original_booking_id: string | null
          reason: string
          redeemed_amount: number | null
          redeemed_at: string | null
          redeemed_booking_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          created_by?: string | null
          expires_at: string
          guest_id: string
          id?: string
          is_redeemed?: boolean
          original_booking_id?: string | null
          reason: string
          redeemed_amount?: number | null
          redeemed_at?: string | null
          redeemed_booking_id?: string | null
          updated_at?: string
        }
        Update: {
          amount?: number
          created_at?: string
          created_by?: string | null
          expires_at?: string
          guest_id?: string
          id?: string
          is_redeemed?: boolean
          original_booking_id?: string | null
          reason?: string
          redeemed_amount?: number | null
          redeemed_at?: string | null
          redeemed_booking_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "guest_credit_notes_guest_id_fkey"
            columns: ["guest_id"]
            isOneToOne: false
            referencedRelation: "guests"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "guest_credit_notes_original_booking_id_fkey"
            columns: ["original_booking_id"]
            isOneToOne: false
            referencedRelation: "bookings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "guest_credit_notes_redeemed_booking_id_fkey"
            columns: ["redeemed_booking_id"]
            isOneToOne: false
            referencedRelation: "bookings"
            referencedColumns: ["id"]
          },
        ]
      }
      guest_email_events: {
        Row: {
          attempts: number
          booking_id: string
          created_at: string
          due_at: string
          event_data: NonNullable<Json>
          event_key: string
          event_type: string
          id: string
          last_error: string | null
          provider_id: string | null
          status: string
          template_key: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          booking_id: string
          created_at?: string
          due_at?: string
          event_data?: NonNullable<Json>
          event_key: string
          event_type: string
          id?: string
          last_error?: string | null
          provider_id?: string | null
          status?: string
          template_key: string
          updated_at?: string
        }
        Update: {
          attempts?: number
          booking_id?: string
          created_at?: string
          due_at?: string
          event_data?: NonNullable<Json>
          event_key?: string
          event_type?: string
          id?: string
          last_error?: string | null
          provider_id?: string | null
          status?: string
          template_key?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "guest_email_events_booking_id_fkey"
            columns: ["booking_id"]
            isOneToOne: false
            referencedRelation: "bookings"
            referencedColumns: ["id"]
          },
        ]
      }
      guest_email_runtime: {
        Row: {
          endpoint: string
          id: boolean
          publishable_key: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          endpoint: string
          id?: boolean
          publishable_key: string
          updated_at?: string
        }
        Update: {
          endpoint?: string
          id?: boolean
          publishable_key?: string
          updated_at?: string
        }
        Relationships: []
      }
      guest_email_wake_tokens: {
        Row: {
          expires_at: string
          token: string
        }
        ComputedFields: never
        Insert: {
          expires_at?: string
          token?: string
        }
        Update: {
          expires_at?: string
          token?: string
        }
        Relationships: []
      }
      guest_identity_documents: {
        Row: {
          created_at: string
          document_image_url: string | null
          document_number: string
          document_type: string
          expiry_date: string | null
          guest_id: string
          id: string
          is_verified: boolean
          notes: string | null
          updated_at: string
          verified_at: string | null
          verified_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          document_image_url?: string | null
          document_number: string
          document_type: string
          expiry_date?: string | null
          guest_id: string
          id?: string
          is_verified?: boolean
          notes?: string | null
          updated_at?: string
          verified_at?: string | null
          verified_by?: string | null
        }
        Update: {
          created_at?: string
          document_image_url?: string | null
          document_number?: string
          document_type?: string
          expiry_date?: string | null
          guest_id?: string
          id?: string
          is_verified?: boolean
          notes?: string | null
          updated_at?: string
          verified_at?: string | null
          verified_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "guest_identity_documents_guest_id_fkey"
            columns: ["guest_id"]
            isOneToOne: false
            referencedRelation: "guests"
            referencedColumns: ["id"]
          },
        ]
      }
      guest_reviews: {
        Row: {
          created_at: string
          guest_name: string | null
          id: string
          is_anonymous: boolean
          is_published: boolean
          rating: number
          review_content: string
          stay_date: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          guest_name?: string | null
          id?: string
          is_anonymous?: boolean
          is_published?: boolean
          rating?: number
          review_content: string
          stay_date?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          guest_name?: string | null
          id?: string
          is_anonymous?: boolean
          is_published?: boolean
          rating?: number
          review_content?: string
          stay_date?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      guest_type_pricing_release: {
        Row: {
          enabled: boolean
          frontend_release: string | null
          id: boolean
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          enabled?: boolean
          frontend_release?: string | null
          id?: boolean
          updated_at?: string
        }
        Update: {
          enabled?: boolean
          frontend_release?: string | null
          id?: boolean
          updated_at?: string
        }
        Relationships: []
      }
      guests: {
        Row: {
          address: string | null
          blacklist_reason: string | null
          contact_emails: Json | null
          contact_phones: Json | null
          created_at: string
          date_of_birth: string | null
          email: string | null
          emergency_contact_name: string | null
          emergency_contact_phone: string | null
          first_name: string
          gender: string | null
          id: string
          is_blacklisted: boolean
          last_name: string
          nationality: string | null
          phone: string | null
          special_requirements: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          blacklist_reason?: string | null
          contact_emails?: Json | null
          contact_phones?: Json | null
          created_at?: string
          date_of_birth?: string | null
          email?: string | null
          emergency_contact_name?: string | null
          emergency_contact_phone?: string | null
          first_name: string
          gender?: string | null
          id?: string
          is_blacklisted?: boolean
          last_name: string
          nationality?: string | null
          phone?: string | null
          special_requirements?: string | null
          updated_at?: string
        }
        Update: {
          address?: string | null
          blacklist_reason?: string | null
          contact_emails?: Json | null
          contact_phones?: Json | null
          created_at?: string
          date_of_birth?: string | null
          email?: string | null
          emergency_contact_name?: string | null
          emergency_contact_phone?: string | null
          first_name?: string
          gender?: string | null
          id?: string
          is_blacklisted?: boolean
          last_name?: string
          nationality?: string | null
          phone?: string | null
          special_requirements?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      holidays: {
        Row: {
          created_at: string
          date: string
          description: string | null
          id: string
          is_long_weekend: boolean
          name: string
          year: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          date: string
          description?: string | null
          id?: string
          is_long_weekend?: boolean
          name: string
          year: number
        }
        Update: {
          created_at?: string
          date?: string
          description?: string | null
          id?: string
          is_long_weekend?: boolean
          name?: string
          year?: number
        }
        Relationships: []
      }
      image_categories: {
        Row: {
          category_id: string
          created_at: string | null
          id: string
          image_id: string
        }
        ComputedFields: never
        Insert: {
          category_id: string
          created_at?: string | null
          id?: string
          image_id: string
        }
        Update: {
          category_id?: string
          created_at?: string | null
          id?: string
          image_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "image_categories_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "gallery_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "image_categories_image_id_fkey"
            columns: ["image_id"]
            isOneToOne: false
            referencedRelation: "gallery_images"
            referencedColumns: ["id"]
          },
        ]
      }
      invoices: {
        Row: {
          booking_id: string
          created_at: string
          due_amount: number
          gst_amount: number
          id: string
          invoice_date: string
          invoice_number: string
          line_items: NonNullable<Json>
          paid_amount: number
          status: string
          subtotal_amount: number
          total_amount: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          booking_id: string
          created_at?: string
          due_amount?: number
          gst_amount?: number
          id?: string
          invoice_date?: string
          invoice_number: string
          line_items?: NonNullable<Json>
          paid_amount?: number
          status?: string
          subtotal_amount?: number
          total_amount?: number
          updated_at?: string
        }
        Update: {
          booking_id?: string
          created_at?: string
          due_amount?: number
          gst_amount?: number
          id?: string
          invoice_date?: string
          invoice_number?: string
          line_items?: NonNullable<Json>
          paid_amount?: number
          status?: string
          subtotal_amount?: number
          total_amount?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "invoices_booking_id_fkey"
            columns: ["booking_id"]
            isOneToOne: true
            referencedRelation: "bookings"
            referencedColumns: ["id"]
          },
        ]
      }
      lead_time_rules: {
        Row: {
          applies_to: string
          created_at: string | null
          days_before_checkin_max: number
          days_before_checkin_min: number
          id: string
          is_active: boolean | null
          price_adjustment: number
          price_adjustment_type: string
          priority: number | null
          room_type_id: string | null
          rule_name: string
          season_id: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          applies_to: string
          created_at?: string | null
          days_before_checkin_max: number
          days_before_checkin_min: number
          id?: string
          is_active?: boolean | null
          price_adjustment: number
          price_adjustment_type: string
          priority?: number | null
          room_type_id?: string | null
          rule_name: string
          season_id?: string | null
          updated_at?: string | null
        }
        Update: {
          applies_to?: string
          created_at?: string | null
          days_before_checkin_max?: number
          days_before_checkin_min?: number
          id?: string
          is_active?: boolean | null
          price_adjustment?: number
          price_adjustment_type?: string
          priority?: number | null
          room_type_id?: string | null
          rule_name?: string
          season_id?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "lead_time_rules_room_type_id_fkey"
            columns: ["room_type_id"]
            isOneToOne: false
            referencedRelation: "room_types"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lead_time_rules_season_id_fkey"
            columns: ["season_id"]
            isOneToOne: false
            referencedRelation: "seasons"
            referencedColumns: ["id"]
          },
        ]
      }
      meal_age_pricing_versions: {
        Row: {
          revision: number
          rules: NonNullable<Json>
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          revision: number
          rules: NonNullable<Json>
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          revision?: number
          rules?: NonNullable<Json>
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      meal_plan_dietary_variants: {
        Row: {
          created_at: string
          description: string
          dietary_type: string
          gallery_image_id: string | null
          id: string
          is_active: boolean
          meal_plan_id: string
          rate_per_person_inr: number
          revision: number
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string
          dietary_type: string
          gallery_image_id?: string | null
          id?: string
          is_active?: boolean
          meal_plan_id: string
          rate_per_person_inr: number
          revision?: number
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          created_at?: string
          description?: string
          dietary_type?: string
          gallery_image_id?: string | null
          id?: string
          is_active?: boolean
          meal_plan_id?: string
          rate_per_person_inr?: number
          revision?: number
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "meal_plan_dietary_variants_gallery_image_id_fkey"
            columns: ["gallery_image_id"]
            isOneToOne: false
            referencedRelation: "gallery_images"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "meal_plan_dietary_variants_meal_plan_id_fkey"
            columns: ["meal_plan_id"]
            isOneToOne: false
            referencedRelation: "meal_plan_rules"
            referencedColumns: ["id"]
          },
        ]
      }
      meal_plan_rules: {
        Row: {
          alias_codes: string[]
          alias_names: string[]
          applies_to: string
          created_at: string
          description: string | null
          display_order: number
          id: string
          included_meal_types: NonNullable<Json>
          is_active: boolean
          is_featured: boolean | null
          meal_choice_groups: NonNullable<Json>
          plan_code: string
          plan_name: string
          preferred_variant: string | null
          room_type_id: string | null
          season_id: string | null
          supplement_effective_from: string
          supplement_guest_basis: string | null
          supplement_per_person_inr: number | null
          supplement_period: string | null
          supplement_pricing_enabled: boolean
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          alias_codes?: string[]
          alias_names?: string[]
          applies_to?: string
          created_at?: string
          description?: string | null
          display_order?: number
          id?: string
          included_meal_types?: NonNullable<Json>
          is_active?: boolean
          is_featured?: boolean | null
          meal_choice_groups?: NonNullable<Json>
          plan_code: string
          plan_name: string
          preferred_variant?: string | null
          room_type_id?: string | null
          season_id?: string | null
          supplement_effective_from?: string
          supplement_guest_basis?: string | null
          supplement_per_person_inr?: number | null
          supplement_period?: string | null
          supplement_pricing_enabled?: boolean
          updated_at?: string
        }
        Update: {
          alias_codes?: string[]
          alias_names?: string[]
          applies_to?: string
          created_at?: string
          description?: string | null
          display_order?: number
          id?: string
          included_meal_types?: NonNullable<Json>
          is_active?: boolean
          is_featured?: boolean | null
          meal_choice_groups?: NonNullable<Json>
          plan_code?: string
          plan_name?: string
          preferred_variant?: string | null
          room_type_id?: string | null
          season_id?: string | null
          supplement_effective_from?: string
          supplement_guest_basis?: string | null
          supplement_per_person_inr?: number | null
          supplement_period?: string | null
          supplement_pricing_enabled?: boolean
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "meal_plan_rules_room_type_id_fkey"
            columns: ["room_type_id"]
            isOneToOne: false
            referencedRelation: "room_types"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "meal_plan_rules_season_id_fkey"
            columns: ["season_id"]
            isOneToOne: false
            referencedRelation: "seasons"
            referencedColumns: ["id"]
          },
        ]
      }
      meal_supplement_versions: {
        Row: {
          amount: number
          changed_by: string | null
          effective_from: string
          guest_basis: string
          id: string
          meal_plan_id: string
          period: string
          plan_code: string
          recorded_at: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          changed_by?: string | null
          effective_from: string
          guest_basis: string
          id?: string
          meal_plan_id: string
          period: string
          plan_code: string
          recorded_at?: string
        }
        Update: {
          amount?: number
          changed_by?: string | null
          effective_from?: string
          guest_basis?: string
          id?: string
          meal_plan_id?: string
          period?: string
          plan_code?: string
          recorded_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "meal_supplement_versions_meal_plan_id_fkey"
            columns: ["meal_plan_id"]
            isOneToOne: false
            referencedRelation: "meal_plan_rules"
            referencedColumns: ["id"]
          },
        ]
      }
      meals: {
        Row: {
          availability_end: string
          availability_start: string
          created_at: string
          description: string | null
          featured_media: string | null
          featured_media_key: string | null
          id: string
          is_active: boolean
          meal_type: string
          media_keys: Json | null
          media_urls: Json | null
          price: number
          title: string
          updated_at: string
          variant: string
        }
        ComputedFields: never
        Insert: {
          availability_end?: string
          availability_start?: string
          created_at?: string
          description?: string | null
          featured_media?: string | null
          featured_media_key?: string | null
          id?: string
          is_active?: boolean
          meal_type: string
          media_keys?: Json | null
          media_urls?: Json | null
          price?: number
          title: string
          updated_at?: string
          variant: string
        }
        Update: {
          availability_end?: string
          availability_start?: string
          created_at?: string
          description?: string | null
          featured_media?: string | null
          featured_media_key?: string | null
          id?: string
          is_active?: boolean
          meal_type?: string
          media_keys?: Json | null
          media_urls?: Json | null
          price?: number
          title?: string
          updated_at?: string
          variant?: string
        }
        Relationships: []
      }
      message_templates: {
        Row: {
          body: string
          created_at: string
          id: string
          is_active: boolean
          is_default: boolean
          module: string
          name: string
          subject: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          body?: string
          created_at?: string
          id?: string
          is_active?: boolean
          is_default?: boolean
          module: string
          name: string
          subject?: string | null
          updated_at?: string
        }
        Update: {
          body?: string
          created_at?: string
          id?: string
          is_active?: boolean
          is_default?: boolean
          module?: string
          name?: string
          subject?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      navigation_items: {
        Row: {
          created_at: string
          href: string
          id: string
          is_active: boolean
          parent_id: string | null
          sort_order: number
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          href: string
          id?: string
          is_active?: boolean
          parent_id?: string | null
          sort_order?: number
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          href?: string
          id?: string
          is_active?: boolean
          parent_id?: string | null
          sort_order?: number
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "navigation_items_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "navigation_items"
            referencedColumns: ["id"]
          },
        ]
      }
      occupancy_yield_rules: {
        Row: {
          applies_to: string
          created_at: string | null
          id: string
          is_active: boolean | null
          occupancy_threshold: number
          price_adjustment: number
          price_adjustment_type: string
          priority: number | null
          room_type_id: string | null
          rule_name: string
          season_id: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          applies_to: string
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          occupancy_threshold: number
          price_adjustment: number
          price_adjustment_type: string
          priority?: number | null
          room_type_id?: string | null
          rule_name: string
          season_id?: string | null
          updated_at?: string | null
        }
        Update: {
          applies_to?: string
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          occupancy_threshold?: number
          price_adjustment?: number
          price_adjustment_type?: string
          priority?: number | null
          room_type_id?: string | null
          rule_name?: string
          season_id?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "occupancy_yield_rules_room_type_id_fkey"
            columns: ["room_type_id"]
            isOneToOne: false
            referencedRelation: "room_types"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "occupancy_yield_rules_season_id_fkey"
            columns: ["season_id"]
            isOneToOne: false
            referencedRelation: "seasons"
            referencedColumns: ["id"]
          },
        ]
      }
      packages: {
        Row: {
          banner_image: string | null
          banner_image_key: string | null
          components: Json | null
          created_at: string
          cta_text: string | null
          description: string | null
          duration_days: number | null
          faqs: Json | null
          featured_image: string | null
          featured_image_key: string | null
          gallery: Json | null
          gallery_keys: Json | null
          id: string
          inclusions: Json | null
          is_active: boolean
          is_featured: boolean
          markup_percentage: number | null
          max_guests: number | null
          package_type: string
          subtitle: string | null
          title: string
          updated_at: string
          weekday_price: number
          weekend_price: number
        }
        ComputedFields: never
        Insert: {
          banner_image?: string | null
          banner_image_key?: string | null
          components?: Json | null
          created_at?: string
          cta_text?: string | null
          description?: string | null
          duration_days?: number | null
          faqs?: Json | null
          featured_image?: string | null
          featured_image_key?: string | null
          gallery?: Json | null
          gallery_keys?: Json | null
          id?: string
          inclusions?: Json | null
          is_active?: boolean
          is_featured?: boolean
          markup_percentage?: number | null
          max_guests?: number | null
          package_type: string
          subtitle?: string | null
          title: string
          updated_at?: string
          weekday_price?: number
          weekend_price?: number
        }
        Update: {
          banner_image?: string | null
          banner_image_key?: string | null
          components?: Json | null
          created_at?: string
          cta_text?: string | null
          description?: string | null
          duration_days?: number | null
          faqs?: Json | null
          featured_image?: string | null
          featured_image_key?: string | null
          gallery?: Json | null
          gallery_keys?: Json | null
          id?: string
          inclusions?: Json | null
          is_active?: boolean
          is_featured?: boolean
          markup_percentage?: number | null
          max_guests?: number | null
          package_type?: string
          subtitle?: string | null
          title?: string
          updated_at?: string
          weekday_price?: number
          weekend_price?: number
        }
        Relationships: []
      }
      pages: {
        Row: {
          content: string | null
          created_at: string
          hero_gallery: Json | null
          hero_gallery_keys: Json | null
          hero_image: string | null
          hero_image_key: string | null
          hero_type: string | null
          id: string
          is_published: boolean
          meta_description: string | null
          meta_keywords: string | null
          meta_title: string | null
          og_image: string | null
          og_image_key: string | null
          parent_id: string | null
          slug: string
          sort_order: number
          structured_content: Json | null
          subtitle: string | null
          template_type: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          content?: string | null
          created_at?: string
          hero_gallery?: Json | null
          hero_gallery_keys?: Json | null
          hero_image?: string | null
          hero_image_key?: string | null
          hero_type?: string | null
          id?: string
          is_published?: boolean
          meta_description?: string | null
          meta_keywords?: string | null
          meta_title?: string | null
          og_image?: string | null
          og_image_key?: string | null
          parent_id?: string | null
          slug: string
          sort_order?: number
          structured_content?: Json | null
          subtitle?: string | null
          template_type?: string
          title: string
          updated_at?: string
        }
        Update: {
          content?: string | null
          created_at?: string
          hero_gallery?: Json | null
          hero_gallery_keys?: Json | null
          hero_image?: string | null
          hero_image_key?: string | null
          hero_type?: string | null
          id?: string
          is_published?: boolean
          meta_description?: string | null
          meta_keywords?: string | null
          meta_title?: string | null
          og_image?: string | null
          og_image_key?: string | null
          parent_id?: string | null
          slug?: string
          sort_order?: number
          structured_content?: Json | null
          subtitle?: string | null
          template_type?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "pages_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "pages"
            referencedColumns: ["id"]
          },
        ]
      }
      payments: {
        Row: {
          amount: number
          booking_id: string
          created_at: string
          id: string
          invoice_id: string
          notes: string | null
          payment_date: string
          payment_method: string
          razorpay_order_id: string | null
          razorpay_payment_id: string | null
          received_by: string | null
          status: string
          transaction_reference: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          booking_id: string
          created_at?: string
          id?: string
          invoice_id: string
          notes?: string | null
          payment_date?: string
          payment_method: string
          razorpay_order_id?: string | null
          razorpay_payment_id?: string | null
          received_by?: string | null
          status?: string
          transaction_reference?: string | null
          updated_at?: string
        }
        Update: {
          amount?: number
          booking_id?: string
          created_at?: string
          id?: string
          invoice_id?: string
          notes?: string | null
          payment_date?: string
          payment_method?: string
          razorpay_order_id?: string | null
          razorpay_payment_id?: string | null
          received_by?: string | null
          status?: string
          transaction_reference?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "payments_booking_id_fkey"
            columns: ["booking_id"]
            isOneToOne: false
            referencedRelation: "bookings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payments_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "invoices"
            referencedColumns: ["id"]
          },
        ]
      }
      policies_content: {
        Row: {
          content: NonNullable<Json>
          created_at: string
          description: string | null
          icon: string | null
          id: string
          is_active: boolean
          section_key: string
          sort_order: number
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          content?: NonNullable<Json>
          created_at?: string
          description?: string | null
          icon?: string | null
          id?: string
          is_active?: boolean
          section_key: string
          sort_order?: number
          title: string
          updated_at?: string
        }
        Update: {
          content?: NonNullable<Json>
          created_at?: string
          description?: string | null
          icon?: string | null
          id?: string
          is_active?: boolean
          section_key?: string
          sort_order?: number
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      pricing_constraints: {
        Row: {
          ceiling_price: number | null
          created_at: string | null
          floor_price: number
          id: string
          is_active: boolean | null
          room_type_id: string | null
          room_unit_id: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          ceiling_price?: number | null
          created_at?: string | null
          floor_price: number
          id?: string
          is_active?: boolean | null
          room_type_id?: string | null
          room_unit_id?: string | null
          updated_at?: string | null
        }
        Update: {
          ceiling_price?: number | null
          created_at?: string | null
          floor_price?: number
          id?: string
          is_active?: boolean | null
          room_type_id?: string | null
          room_unit_id?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "pricing_constraints_room_type_id_fkey"
            columns: ["room_type_id"]
            isOneToOne: false
            referencedRelation: "room_types"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pricing_constraints_room_unit_id_fkey"
            columns: ["room_unit_id"]
            isOneToOne: false
            referencedRelation: "room_units"
            referencedColumns: ["id"]
          },
        ]
      }
      pricing_day_rules: {
        Row: {
          based_on_revision: number
          created_at: string
          created_by: string | null
          effective_from: string
          effective_to: string | null
          revision: number
          weekend_days: number[]
        }
        ComputedFields: never
        Insert: {
          based_on_revision: number
          created_at?: string
          created_by?: string | null
          effective_from: string
          effective_to?: string | null
          revision?: never
          weekend_days: number[]
        }
        Update: {
          based_on_revision?: number
          created_at?: string
          created_by?: string | null
          effective_from?: string
          effective_to?: string | null
          revision?: never
          weekend_days?: number[]
        }
        Relationships: []
      }
      pricing_preservation_periods: {
        Row: {
          end_date: string
          fb_constraint_rate: number
          id: string
          is_active: boolean
          meal_version_snapshot: NonNullable<Json>
          name: string
          preservation_mode: string
          preserve_legacy_days: boolean
          preserve_legacy_ep: boolean
          room_type_id: string
          source_meal_rate: number
          source_meal_version: string | null
          source_snapshot: NonNullable<Json>
          start_date: string
        }
        ComputedFields: never
        Insert: {
          end_date: string
          fb_constraint_rate: number
          id?: string
          is_active?: boolean
          meal_version_snapshot?: NonNullable<Json>
          name: string
          preservation_mode?: string
          preserve_legacy_days?: boolean
          preserve_legacy_ep?: boolean
          room_type_id: string
          source_meal_rate: number
          source_meal_version?: string | null
          source_snapshot: NonNullable<Json>
          start_date: string
        }
        Update: {
          end_date?: string
          fb_constraint_rate?: number
          id?: string
          is_active?: boolean
          meal_version_snapshot?: NonNullable<Json>
          name?: string
          preservation_mode?: string
          preserve_legacy_days?: boolean
          preserve_legacy_ep?: boolean
          room_type_id?: string
          source_meal_rate?: number
          source_meal_version?: string | null
          source_snapshot?: NonNullable<Json>
          start_date?: string
        }
        Relationships: [
          {
            foreignKeyName: "pricing_preservation_periods_room_type_id_fkey"
            columns: ["room_type_id"]
            isOneToOne: false
            referencedRelation: "room_types"
            referencedColumns: ["id"]
          },
        ]
      }
      rate_card_cache: {
        Row: {
          base_price: number
          computed_at: string | null
          date: string
          day_type_id: string | null
          expires_at: string | null
          final_price: number
          id: string
          room_type_id: string
          room_unit_id: string | null
          rules_applied: Json | null
          season_id: string | null
        }
        ComputedFields: never
        Insert: {
          base_price: number
          computed_at?: string | null
          date: string
          day_type_id?: string | null
          expires_at?: string | null
          final_price: number
          id?: string
          room_type_id: string
          room_unit_id?: string | null
          rules_applied?: Json | null
          season_id?: string | null
        }
        Update: {
          base_price?: number
          computed_at?: string | null
          date?: string
          day_type_id?: string | null
          expires_at?: string | null
          final_price?: number
          id?: string
          room_type_id?: string
          room_unit_id?: string | null
          rules_applied?: Json | null
          season_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "rate_card_cache_day_type_id_fkey"
            columns: ["day_type_id"]
            isOneToOne: false
            referencedRelation: "day_types"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rate_card_cache_room_type_id_fkey"
            columns: ["room_type_id"]
            isOneToOne: false
            referencedRelation: "room_types"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rate_card_cache_room_unit_id_fkey"
            columns: ["room_unit_id"]
            isOneToOne: false
            referencedRelation: "room_units"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rate_card_cache_season_id_fkey"
            columns: ["season_id"]
            isOneToOne: false
            referencedRelation: "seasons"
            referencedColumns: ["id"]
          },
        ]
      }
      rate_plan_anchor_versions: {
        Row: {
          anchor_id: string
          changed_by: string | null
          id: string
          recorded_at: string
          snapshot: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          anchor_id: string
          changed_by?: string | null
          id?: string
          recorded_at?: string
          snapshot: NonNullable<Json>
        }
        Update: {
          anchor_id?: string
          changed_by?: string | null
          id?: string
          recorded_at?: string
          snapshot?: NonNullable<Json>
        }
        Relationships: [
          {
            foreignKeyName: "rate_plan_anchor_versions_anchor_id_fkey"
            columns: ["anchor_id"]
            isOneToOne: false
            referencedRelation: "rate_plan_anchors"
            referencedColumns: ["id"]
          },
        ]
      }
      rate_plan_anchors: {
        Row: {
          amount: number
          created_at: string
          day_type: string
          end_date: string | null
          extra_adult_per_night: number | null
          extra_child_per_night: number | null
          extra_infant_per_night: number
          guest_type_charges: NonNullable<Json>
          id: string
          included_adults: number
          is_active: boolean
          los_adjustment_type: string | null
          los_adjustment_value: number | null
          los_min_nights: number | null
          max_nights: number | null
          min_nights: number
          modifier_policy: string
          name: string
          priority: number
          quoted_nights: number
          room_category_id: string | null
          room_type_id: string | null
          room_unit_id: string | null
          source_meal_plan_code: string
          source_override_id: string | null
          start_date: string | null
          updated_at: string
          verified_basis: boolean
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          day_type?: string
          end_date?: string | null
          extra_adult_per_night?: number | null
          extra_child_per_night?: number | null
          extra_infant_per_night?: number
          guest_type_charges?: NonNullable<Json>
          id?: string
          included_adults?: number
          is_active?: boolean
          los_adjustment_type?: string | null
          los_adjustment_value?: number | null
          los_min_nights?: number | null
          max_nights?: number | null
          min_nights?: number
          modifier_policy?: string
          name: string
          priority?: number
          quoted_nights?: number
          room_category_id?: string | null
          room_type_id?: string | null
          room_unit_id?: string | null
          source_meal_plan_code: string
          source_override_id?: string | null
          start_date?: string | null
          updated_at?: string
          verified_basis?: boolean
        }
        Update: {
          amount?: number
          created_at?: string
          day_type?: string
          end_date?: string | null
          extra_adult_per_night?: number | null
          extra_child_per_night?: number | null
          extra_infant_per_night?: number
          guest_type_charges?: NonNullable<Json>
          id?: string
          included_adults?: number
          is_active?: boolean
          los_adjustment_type?: string | null
          los_adjustment_value?: number | null
          los_min_nights?: number | null
          max_nights?: number | null
          min_nights?: number
          modifier_policy?: string
          name?: string
          priority?: number
          quoted_nights?: number
          room_category_id?: string | null
          room_type_id?: string | null
          room_unit_id?: string | null
          source_meal_plan_code?: string
          source_override_id?: string | null
          start_date?: string | null
          updated_at?: string
          verified_basis?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "rate_plan_anchors_room_category_id_fkey"
            columns: ["room_category_id"]
            isOneToOne: false
            referencedRelation: "room_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rate_plan_anchors_room_type_id_fkey"
            columns: ["room_type_id"]
            isOneToOne: false
            referencedRelation: "room_types"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rate_plan_anchors_room_unit_id_fkey"
            columns: ["room_unit_id"]
            isOneToOne: false
            referencedRelation: "room_units"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rate_plan_anchors_source_override_id_fkey"
            columns: ["source_override_id"]
            isOneToOne: true
            referencedRelation: "tactical_overrides"
            referencedColumns: ["id"]
          },
        ]
      }
      rate_plan_managed_overrides: {
        Row: {
          anchor_id: string
          enabled: boolean
          override_id: string
        }
        ComputedFields: never
        Insert: {
          anchor_id: string
          enabled: boolean
          override_id: string
        }
        Update: {
          anchor_id?: string
          enabled?: boolean
          override_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "rate_plan_managed_overrides_anchor_id_fkey"
            columns: ["anchor_id"]
            isOneToOne: false
            referencedRelation: "rate_plan_anchors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rate_plan_managed_overrides_override_id_fkey"
            columns: ["override_id"]
            isOneToOne: true
            referencedRelation: "tactical_overrides"
            referencedColumns: ["id"]
          },
        ]
      }
      room_categories: {
        Row: {
          created_at: string
          description: string | null
          display_order: number
          id: string
          is_active: boolean
          name: string
          slug: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          display_order?: number
          id?: string
          is_active?: boolean
          name: string
          slug: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          display_order?: number
          id?: string
          is_active?: boolean
          name?: string
          slug?: string
          updated_at?: string
        }
        Relationships: []
      }
      room_types: {
        Row: {
          availability_calendar: Json | null
          base_price: number | null
          category_id: string | null
          created_at: string
          description: string | null
          features: Json | null
          gallery: Json | null
          gallery_keys: Json | null
          hero_image: string | null
          hero_image_key: string | null
          id: string
          is_published: boolean
          max_guests: number
          name: string
          pricing_status: string
          seasonal_pricing: Json | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          availability_calendar?: Json | null
          base_price?: number | null
          category_id?: string | null
          created_at?: string
          description?: string | null
          features?: Json | null
          gallery?: Json | null
          gallery_keys?: Json | null
          hero_image?: string | null
          hero_image_key?: string | null
          id?: string
          is_published?: boolean
          max_guests?: number
          name: string
          pricing_status?: string
          seasonal_pricing?: Json | null
          updated_at?: string
        }
        Update: {
          availability_calendar?: Json | null
          base_price?: number | null
          category_id?: string | null
          created_at?: string
          description?: string | null
          features?: Json | null
          gallery?: Json | null
          gallery_keys?: Json | null
          hero_image?: string | null
          hero_image_key?: string | null
          id?: string
          is_published?: boolean
          max_guests?: number
          name?: string
          pricing_status?: string
          seasonal_pricing?: Json | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "room_types_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "room_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      room_units: {
        Row: {
          area_sqft: number | null
          bed_configuration: Json | null
          category_id: string | null
          created_at: string
          custom_pricing: Json | null
          floor_number: number | null
          id: string
          is_active: boolean
          max_occupancy: number | null
          notes: string | null
          room_type_id: string
          special_features: Json | null
          status: string
          unit_name: string | null
          unit_number: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          area_sqft?: number | null
          bed_configuration?: Json | null
          category_id?: string | null
          created_at?: string
          custom_pricing?: Json | null
          floor_number?: number | null
          id?: string
          is_active?: boolean
          max_occupancy?: number | null
          notes?: string | null
          room_type_id: string
          special_features?: Json | null
          status?: string
          unit_name?: string | null
          unit_number: string
          updated_at?: string
        }
        Update: {
          area_sqft?: number | null
          bed_configuration?: Json | null
          category_id?: string | null
          created_at?: string
          custom_pricing?: Json | null
          floor_number?: number | null
          id?: string
          is_active?: boolean
          max_occupancy?: number | null
          notes?: string | null
          room_type_id?: string
          special_features?: Json | null
          status?: string
          unit_name?: string | null
          unit_number?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "room_units_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "room_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "room_units_room_type_id_fkey"
            columns: ["room_type_id"]
            isOneToOne: false
            referencedRelation: "room_types"
            referencedColumns: ["id"]
          },
        ]
      }
      season_periods: {
        Row: {
          created_at: string
          end_day: number
          end_month: number
          id: string
          season_id: string
          start_day: number
          start_month: number
          year: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          end_day: number
          end_month: number
          id?: string
          season_id: string
          start_day: number
          start_month: number
          year: number
        }
        Update: {
          created_at?: string
          end_day?: number
          end_month?: number
          id?: string
          season_id?: string
          start_day?: number
          start_month?: number
          year?: number
        }
        Relationships: [
          {
            foreignKeyName: "season_periods_season_id_fkey"
            columns: ["season_id"]
            isOneToOne: false
            referencedRelation: "seasons"
            referencedColumns: ["id"]
          },
        ]
      }
      seasonal_pricing: {
        Row: {
          created_at: string
          day_type_id: string
          id: string
          price: number
          room_type_id: string
          season_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          day_type_id: string
          id?: string
          price: number
          room_type_id: string
          season_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          day_type_id?: string
          id?: string
          price?: number
          room_type_id?: string
          season_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "seasonal_pricing_day_type_id_fkey"
            columns: ["day_type_id"]
            isOneToOne: false
            referencedRelation: "day_types"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "seasonal_pricing_room_type_id_fkey"
            columns: ["room_type_id"]
            isOneToOne: false
            referencedRelation: "room_types"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "seasonal_pricing_season_id_fkey"
            columns: ["season_id"]
            isOneToOne: false
            referencedRelation: "seasons"
            referencedColumns: ["id"]
          },
        ]
      }
      seasons: {
        Row: {
          color: string
          created_at: string
          description: string | null
          display_order: number
          icon: string | null
          id: string
          is_active: boolean
          name: string
          slug: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          color?: string
          created_at?: string
          description?: string | null
          display_order?: number
          icon?: string | null
          id?: string
          is_active?: boolean
          name: string
          slug: string
          updated_at?: string
        }
        Update: {
          color?: string
          created_at?: string
          description?: string | null
          display_order?: number
          icon?: string | null
          id?: string
          is_active?: boolean
          name?: string
          slug?: string
          updated_at?: string
        }
        Relationships: []
      }
      site_settings: {
        Row: {
          id: string
          setting_key: string
          setting_value: NonNullable<Json>
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          setting_key: string
          setting_value: NonNullable<Json>
          updated_at?: string
        }
        Update: {
          id?: string
          setting_key?: string
          setting_value?: NonNullable<Json>
          updated_at?: string
        }
        Relationships: []
      }
      spa_services: {
        Row: {
          benefits: string | null
          booking_required: boolean
          category: string | null
          created_at: string
          description: string | null
          duration: number | null
          id: string
          image: string | null
          image_key: string | null
          is_active: boolean
          media_keys: Json | null
          media_urls: Json | null
          price: number
          tags: Json | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          benefits?: string | null
          booking_required?: boolean
          category?: string | null
          created_at?: string
          description?: string | null
          duration?: number | null
          id?: string
          image?: string | null
          image_key?: string | null
          is_active?: boolean
          media_keys?: Json | null
          media_urls?: Json | null
          price?: number
          tags?: Json | null
          title: string
          updated_at?: string
        }
        Update: {
          benefits?: string | null
          booking_required?: boolean
          category?: string | null
          created_at?: string
          description?: string | null
          duration?: number | null
          id?: string
          image?: string | null
          image_key?: string | null
          is_active?: boolean
          media_keys?: Json | null
          media_urls?: Json | null
          price?: number
          tags?: Json | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      tactical_overrides: {
        Row: {
          adjustment_type: string | null
          adjustment_value: number | null
          created_at: string | null
          created_by: string | null
          day_type: string | null
          end_date: string
          guest_charge_mode: string
          guest_type_key: string | null
          id: string
          is_active: boolean | null
          max_adults: number | null
          max_children: number | null
          max_nights: number | null
          meal_plan_code: string | null
          min_adults: number | null
          min_children: number | null
          min_nights: number | null
          occupancy_type: string | null
          override_price: number | null
          override_type: string
          reason: string
          room_category_id: string | null
          room_type_id: string | null
          room_unit_id: string | null
          start_date: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          adjustment_type?: string | null
          adjustment_value?: number | null
          created_at?: string | null
          created_by?: string | null
          day_type?: string | null
          end_date: string
          guest_charge_mode?: string
          guest_type_key?: string | null
          id?: string
          is_active?: boolean | null
          max_adults?: number | null
          max_children?: number | null
          max_nights?: number | null
          meal_plan_code?: string | null
          min_adults?: number | null
          min_children?: number | null
          min_nights?: number | null
          occupancy_type?: string | null
          override_price?: number | null
          override_type: string
          reason: string
          room_category_id?: string | null
          room_type_id?: string | null
          room_unit_id?: string | null
          start_date: string
          updated_at?: string | null
        }
        Update: {
          adjustment_type?: string | null
          adjustment_value?: number | null
          created_at?: string | null
          created_by?: string | null
          day_type?: string | null
          end_date?: string
          guest_charge_mode?: string
          guest_type_key?: string | null
          id?: string
          is_active?: boolean | null
          max_adults?: number | null
          max_children?: number | null
          max_nights?: number | null
          meal_plan_code?: string | null
          min_adults?: number | null
          min_children?: number | null
          min_nights?: number | null
          occupancy_type?: string | null
          override_price?: number | null
          override_type?: string
          reason?: string
          room_category_id?: string | null
          room_type_id?: string | null
          room_unit_id?: string | null
          start_date?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "tactical_overrides_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "admin_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tactical_overrides_room_category_id_fkey"
            columns: ["room_category_id"]
            isOneToOne: false
            referencedRelation: "room_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tactical_overrides_room_type_id_fkey"
            columns: ["room_type_id"]
            isOneToOne: false
            referencedRelation: "room_types"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tactical_overrides_room_unit_id_fkey"
            columns: ["room_unit_id"]
            isOneToOne: false
            referencedRelation: "room_units"
            referencedColumns: ["id"]
          },
        ]
      }
      template_module_settings: {
        Row: {
          module: string
          settings: NonNullable<Json>
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          module: string
          settings?: NonNullable<Json>
          updated_at?: string
        }
        Update: {
          module?: string
          settings?: NonNullable<Json>
          updated_at?: string
        }
        Relationships: []
      }
      translation_sections: {
        Row: {
          created_at: string
          description: string | null
          id: string
          is_active: boolean
          section_key: string
          section_name: string
          sort_order: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          section_key: string
          section_name: string
          sort_order?: number | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          section_key?: string
          section_name?: string
          sort_order?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      translations: {
        Row: {
          created_at: string
          id: string
          key: string
          language_code: string
          section: string
          updated_at: string
          value: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          key: string
          language_code: string
          section: string
          updated_at?: string
          value: string
        }
        Update: {
          created_at?: string
          id?: string
          key?: string
          language_code?: string
          section?: string
          updated_at?: string
          value?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      website_integrations: {
        Row: {
          code: string
          created_at: string
          description: string | null
          id: string
          is_active: boolean
          name: string
          page_paths: string[]
          placement: string
          platform: string
          sort_order: number
          target_mode: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          code?: string
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          name: string
          page_paths?: string[]
          placement?: string
          platform?: string
          sort_order?: number
          target_mode?: string
          updated_at?: string
        }
        Update: {
          code?: string
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          name?: string
          page_paths?: string[]
          placement?: string
          platform?: string
          sort_order?: number
          target_mode?: string
          updated_at?: string
        }
        Relationships: []
      }
      website_meal_visibility_plans: {
        Row: {
          meal_plan_id: string
          rule_id: string
        }
        ComputedFields: never
        Insert: {
          meal_plan_id: string
          rule_id: string
        }
        Update: {
          meal_plan_id?: string
          rule_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "website_meal_visibility_plans_meal_plan_id_fkey"
            columns: ["meal_plan_id"]
            isOneToOne: false
            referencedRelation: "meal_plan_rules"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "website_meal_visibility_plans_rule_id_fkey"
            columns: ["rule_id"]
            isOneToOne: false
            referencedRelation: "website_meal_visibility_rules"
            referencedColumns: ["id"]
          },
        ]
      }
      website_meal_visibility_rules: {
        Row: {
          create_payload: NonNullable<Json>
          created_at: string
          created_by: string
          end_date: string | null
          id: string
          is_active: boolean
          name: string
          revision: number
          scope_kind: string
          start_date: string | null
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          create_payload: NonNullable<Json>
          created_at?: string
          created_by: string
          end_date?: string | null
          id?: string
          is_active?: boolean
          name: string
          revision?: number
          scope_kind: string
          start_date?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          create_payload?: NonNullable<Json>
          created_at?: string
          created_by?: string
          end_date?: string | null
          id?: string
          is_active?: boolean
          name?: string
          revision?: number
          scope_kind?: string
          start_date?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      website_meal_visibility_types: {
        Row: {
          room_type_id: string
          rule_id: string
        }
        ComputedFields: never
        Insert: {
          room_type_id: string
          rule_id: string
        }
        Update: {
          room_type_id?: string
          rule_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "website_meal_visibility_types_room_type_id_fkey"
            columns: ["room_type_id"]
            isOneToOne: false
            referencedRelation: "room_types"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "website_meal_visibility_types_rule_id_fkey"
            columns: ["rule_id"]
            isOneToOne: false
            referencedRelation: "website_meal_visibility_rules"
            referencedColumns: ["id"]
          },
        ]
      }
      website_meal_visibility_units: {
        Row: {
          room_unit_id: string
          rule_id: string
        }
        ComputedFields: never
        Insert: {
          room_unit_id: string
          rule_id: string
        }
        Update: {
          room_unit_id?: string
          rule_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "website_meal_visibility_units_room_unit_id_fkey"
            columns: ["room_unit_id"]
            isOneToOne: false
            referencedRelation: "room_units"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "website_meal_visibility_units_rule_id_fkey"
            columns: ["rule_id"]
            isOneToOne: false
            referencedRelation: "website_meal_visibility_rules"
            referencedColumns: ["id"]
          },
        ]
      }
      website_promo_rollout: {
        Row: {
          enabled: boolean
          id: boolean
        }
        ComputedFields: never
        Insert: {
          enabled?: boolean
          id?: boolean
        }
        Update: {
          enabled?: boolean
          id?: boolean
        }
        Relationships: []
      }
      website_promotions: {
        Row: {
          amount_per_booking: number
          amount_per_night: number
          booking_from: string | null
          booking_to: string | null
          code: string
          day_scope: string
          discount_basis: string | null
          discount_kind: string
          discount_value: number | null
          eligible_meal_plan_codes: string[] | null
          eligible_room_category_ids: string[] | null
          excluded_stay_dates: string[]
          is_active: boolean
          is_public: boolean
          label: string
          min_stay_nights: number | null
          mixed_stay_mode: string | null
          per_guest_usage_limit: number | null
          revision: number
          stay_from: string | null
          stay_to: string | null
          total_usage_limit: number | null
          updated_at: string
          updated_by: string | null
          usage_serial: number
        }
        ComputedFields: never
        Insert: {
          amount_per_booking?: number
          amount_per_night?: number
          booking_from?: string | null
          booking_to?: string | null
          code: string
          day_scope?: string
          discount_basis?: string | null
          discount_kind?: string
          discount_value?: number | null
          eligible_meal_plan_codes?: string[] | null
          eligible_room_category_ids?: string[] | null
          excluded_stay_dates?: string[]
          is_active?: boolean
          is_public?: boolean
          label?: string
          min_stay_nights?: number | null
          mixed_stay_mode?: string | null
          per_guest_usage_limit?: number | null
          revision?: number
          stay_from?: string | null
          stay_to?: string | null
          total_usage_limit?: number | null
          updated_at?: string
          updated_by?: string | null
          usage_serial?: number
        }
        Update: {
          amount_per_booking?: number
          amount_per_night?: number
          booking_from?: string | null
          booking_to?: string | null
          code?: string
          day_scope?: string
          discount_basis?: string | null
          discount_kind?: string
          discount_value?: number | null
          eligible_meal_plan_codes?: string[] | null
          eligible_room_category_ids?: string[] | null
          excluded_stay_dates?: string[]
          is_active?: boolean
          is_public?: boolean
          label?: string
          min_stay_nights?: number | null
          mixed_stay_mode?: string | null
          per_guest_usage_limit?: number | null
          revision?: number
          stay_from?: string | null
          stay_to?: string | null
          total_usage_limit?: number | null
          updated_at?: string
          updated_by?: string | null
          usage_serial?: number
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      admin_meal_plan_dietary_variants: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      apply_accommodation_modifiers: {
        Args: {
          p_channel: string
          p_date: string
          p_extra_accommodation: number
          p_included_fb_meals: number
          p_room_only: number
          p_room_type_id: string
          p_room_unit_id: string
        }
        Returns: Json
      }
      apply_guest_policy_with_drafts: {
        Args: {
          p_activate?: boolean
          p_band: Json
          p_expected_plan?: Json
          p_expected_revision: number
        }
        Returns: Json
      }
      assert_legacy_meal_age_supported: {
        Args: {
          p_adults: number
          p_children: number
          p_infants: number
          p_plan_code: string
        }
        Returns: undefined
      }
      attach_guest_age_policy: {
        Args: {
          p_adults: number
          p_children: number
          p_infants: number
          p_variants: Json
        }
        Returns: Json
      }
      calculate_booking_total:
        | {
            Args: {
              p_adults_count?: number
              p_booking_channel?: string
              p_check_in?: string
              p_check_out?: string
              p_children_count?: number
              p_infants_count?: number
              p_room_type_id: string
              p_room_unit_id?: string
            }
            Returns: {
              nightly_breakdown: Json
              total_amount: number
              total_nights: number
            }[]
          }
        | {
            Args: {
              p_booking_channel?: string
              p_check_in?: string
              p_check_out?: string
              p_guests_count?: number
              p_room_type_id: string
              p_room_unit_id?: string
            }
            Returns: {
              nightly_breakdown: Json
              total_amount: number
              total_nights: number
            }[]
          }
      calculate_credit_expiry: {
        Args: { original_booking_date: string }
        Returns: string
      }
      calculate_dynamic_price: {
        Args: {
          p_adults_count?: number
          p_booking_channel?: string
          p_children_count?: number
          p_current_occupancy?: number
          p_date?: string
          p_infants_count?: number
          p_room_type_id: string
          p_room_unit_id?: string
        }
        Returns: {
          adjustments: Json
          base_price: number
          final_price: number
        }[]
      }
      calculate_dynamic_price_legacy_20261025: {
        Args: {
          p_adults_count?: number
          p_booking_channel?: string
          p_children_count?: number
          p_current_occupancy?: number
          p_date?: string
          p_infants_count?: number
          p_room_type_id: string
          p_room_unit_id?: string
        }
        Returns: {
          adjustments: Json
          base_price: number
          final_price: number
        }[]
      }
      calculate_guest_meal_plan_cost: {
        Args: {
          p_adults_count: number
          p_children_count: number
          p_infants_count: number
          p_meal_plan_code: string
          p_nights: number
          p_preferred_variant?: string
        }
        Returns: {
          included_meals: Json
          meal_breakdown: Json
          meal_cost: number
        }[]
      }
      calculate_guest_type_rate_variants: {
        Args: {
          p_booking_channel?: string
          p_check_in: string
          p_check_out: string
          p_guest_counts: Json
          p_policy_revision: number
          p_room_type_id: string
          p_room_unit_id?: string
          p_website?: boolean
        }
        Returns: Json
      }
      calculate_invoice_totals:
        | {
            Args: { p_subtotal: number }
            Returns: {
              gst_amount: number
              subtotal: number
              total_amount: number
            }[]
          }
        | {
            Args: { p_per_night_rate?: number; p_subtotal: number }
            Returns: {
              gst_amount: number
              gst_rate: number
              subtotal: number
              total_amount: number
            }[]
          }
      calculate_keyed_rate_variants_engine: {
        Args: {
          p_adults_count?: number
          p_booking_channel?: string
          p_check_in: string
          p_check_out: string
          p_children_count?: number
          p_guest_counts?: Json
          p_infants_count?: number
          p_room_type_id: string
          p_room_unit_id?: string
        }
        Returns: Json
      }
      calculate_legacy_rate_night_context: {
        Args: {
          p_adults_count: number
          p_booking_channel: string
          p_check_in: string
          p_check_out: string
          p_children_count: number
          p_infants_count: number
          p_pricing_date: string
          p_room_type_id: string
          p_room_unit_id: string
        }
        Returns: number
      }
      calculate_meal_age_charge: {
        Args: {
          p_adult_rate: number
          p_adults: number
          p_children: number
          p_infants: number
          p_plan_code: string
        }
        Returns: Json
      }
      calculate_meal_plan_cost: {
        Args: {
          p_guests_count: number
          p_meal_plan_code: string
          p_nights: number
          p_preferred_variant?: string
        }
        Returns: {
          included_meals: Json
          meal_breakdown: Json
          meal_cost: number
        }[]
      }
      calculate_rate_variants: {
        Args: {
          p_adults_count?: number
          p_booking_channel?: string
          p_check_in: string
          p_check_out: string
          p_children_count?: number
          p_infants_count?: number
          p_room_type_id: string
          p_room_unit_id?: string
        }
        Returns: Json
      }
      calculate_rate_variants_legacy_20261025: {
        Args: {
          p_adults_count?: number
          p_booking_channel?: string
          p_check_in: string
          p_check_out: string
          p_children_count?: number
          p_infants_count?: number
          p_room_type_id: string
          p_room_unit_id?: string
        }
        Returns: Json
      }
      calculate_rate_variants_v2: {
        Args: {
          p_adults_count?: number
          p_booking_channel?: string
          p_check_in: string
          p_check_out: string
          p_children_count?: number
          p_infants_count?: number
          p_room_type_id: string
          p_room_unit_id?: string
        }
        Returns: Json
      }
      calculate_website_rate_variants: {
        Args: {
          p_adults_count?: number
          p_booking_channel?: string
          p_check_in: string
          p_check_out: string
          p_children_count?: number
          p_infants_count?: number
          p_room_type_id: string
          p_room_unit_id?: string
        }
        Returns: Json
      }
      check_room_availability: {
        Args: {
          p_check_in: string
          p_check_out: string
          p_room_type_id: string
        }
        Returns: {
          available_units: number
          unit_ids: string[]
        }[]
      }
      claim_guest_email_events: {
        Args: Record<PropertyKey, never>
        Returns: {
          attempts: number
          booking_id: string
          created_at: string
          due_at: string
          event_data: NonNullable<Json>
          event_key: string
          event_type: string
          id: string
          last_error: string | null
          provider_id: string | null
          status: string
          template_key: string
          updated_at: string
        }[]
        SetofOptions: {
          from: "*"
          to: "guest_email_events"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      clear_room_type_pricing: {
        Args: {
          p_confirmation_name: string
          p_expected_fingerprint: string
          p_type_id: string
        }
        Returns: Json
      }
      consume_guest_email_wake_token: {
        Args: { p_token: string }
        Returns: boolean
      }
      delete_guest_policy: {
        Args: {
          p_band: Json
          p_draft_id?: string
          p_expected_revision: number
          p_expected_updated_at?: string
        }
        Returns: undefined
      }
      deleted_guest_policies: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      distribution_abandon_unpaid_checkout: {
        Args: {
          p_order: Json
          p_owner_scope: string
          p_payments: Json
          p_request_id: string
        }
        Returns: boolean
      }
      distribution_admin_reconciliation_intent: {
        Args: { p_hold_id: string }
        Returns: Json
      }
      distribution_backfill_existing_bookings: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      distribution_begin_payment_intent: {
        Args: { p_intent: Json }
        Returns: Json
      }
      distribution_bind_payment_order: {
        Args: { p_operation_token: string; p_order: Json; p_record: Json }
        Returns: undefined
      }
      distribution_checkout_session_available: {
        Args: { p_request_id: string }
        Returns: boolean
      }
      distribution_checkout_state: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      distribution_close_unused_checkout: {
        Args: { p_owner_scope: string; p_request_id: string }
        Returns: boolean
      }
      distribution_confirm_captured_payment: {
        Args: { p_payment: Json; p_record: Json }
        Returns: Json
      }
      distribution_find_bound_order: {
        Args: { p_order_id: string; p_owner_scope: string }
        Returns: Json
      }
      distribution_get_hold_payment_record: {
        Args: { p_hold_id: string }
        Returns: Json
      }
      distribution_hold_website_inventory: {
        Args: {
          p_check_in: string
          p_check_out: string
          p_request_id: string
          p_type: string
          p_unit?: string
        }
        Returns: Json
      }
      distribution_inventory_activation_audit: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      distribution_inventory_grid: {
        Args: { p_end: string; p_start: string }
        Returns: Json
      }
      distribution_lookup_webhook_order: {
        Args: { p_order_id: string }
        Returns: Json
      }
      distribution_mark_payment_unknown: {
        Args: { p_reason: string; p_record: Json }
        Returns: undefined
      }
      distribution_pending_holds: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      distribution_reconcile_payment_order: {
        Args: { p_hold_id: string; p_order: Json }
        Returns: Json
      }
      distribution_resume_checkout: {
        Args: { p_owner_scope: string; p_request_id: string }
        Returns: Json
      }
      distribution_resume_payment_intent: {
        Args: { p_owner_scope: string; p_request_id: string }
        Returns: Json
      }
      distribution_website_type_availability: {
        Args: { p_check_in: string; p_check_out: string; p_type: string }
        Returns: number
      }
      generate_invoice_number: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      get_base_price_for_date: {
        Args: { p_date: string; p_room_type_id: string }
        Returns: {
          day_type_id: string
          price: number
          season_id: string
        }[]
      }
      get_booking_guest_policy: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      get_current_user_role: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      get_gst_rate_for_amount: { Args: { p_amount: number }; Returns: number }
      get_guest_age_policy: { Args: Record<PropertyKey, never>; Returns: Json }
      get_guest_available_credit: {
        Args: { p_guest_id: string }
        Returns: number
      }
      get_meal_age_pricing_policy: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      get_meal_guest_prices: { Args: Record<PropertyKey, never>; Returns: Json }
      get_meal_pricing_workspace: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      get_pricing_preservation_policy: {
        Args: { p_date: string; p_room_type_id: string }
        Returns: Json
      }
      get_regular_buffet_checkout_meal: {
        Args: {
          p_adult_rate: number
          p_adults: number
          p_check_in: string
          p_check_out: string
          p_children: number
          p_infants: number
          p_meal_plan_id: string
          p_night: string
          p_room_type_id: string
        }
        Returns: Json
      }
      get_room_type_pricing_cleanup_preview: {
        Args: { p_type_id: string }
        Returns: Json
      }
      guest_age_meal_pricing_active: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      guest_policy_charge_count: {
        Args: {
          p_adults: number
          p_children: number
          p_infants: number
          p_kind: string
        }
        Returns: number
      }
      guest_policy_complete: { Args: { p_bands: Json }; Returns: boolean }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_admin: { Args: Record<PropertyKey, never>; Returns: boolean }
      is_admin_new: { Args: Record<PropertyKey, never>; Returns: boolean }
      is_pricing_weekend:
        | {
            Args: { p_date: string; p_legacy_days?: number[] }
            Returns: boolean
          }
        | {
            Args: {
              p_date: string
              p_legacy_days: number[]
              p_room_type_id: string
            }
            Returns: boolean
          }
      is_super_admin: { Args: Record<PropertyKey, never>; Returns: boolean }
      is_super_admin_new: { Args: Record<PropertyKey, never>; Returns: boolean }
      legacy_meal_age_supported: {
        Args: {
          p_adults: number
          p_children: number
          p_infants: number
          p_plan_code: string
        }
        Returns: boolean
      }
      list_guest_policy_drafts: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      list_website_meal_visibility_rules: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      log_admin_action: {
        Args: {
          action_type: string
          new_data?: Json
          old_data?: Json
          record_id?: string
          table_name?: string
        }
        Returns: undefined
      }
      prepare_guest_email_reminders: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      preserved_meal_version: {
        Args: { p_date: string; p_plan_code: string; p_policy: Json }
        Returns: Json
      }
      rate_override_disabled: { Args: { p_id: string }; Returns: boolean }
      resolve_distribution_channel_id: {
        Args: { p_channel: string }
        Returns: string
      }
      resolve_guest_policy_drafts: {
        Args: { p_band: Json; p_current: Json; p_drafts: Json }
        Returns: Json
      }
      room_rate_management_grid: {
        Args: { p_from: string; p_to: string }
        Returns: Json
      }
      room_type_has_pricing: { Args: { p_type: string }; Returns: boolean }
      save_distribution_inventory: {
        Args: { p_changes: Json; p_request_id: string }
        Returns: Json
      }
      save_guest_age_policy: {
        Args: { p_bands: Json; p_expected_revision: number }
        Returns: Json
      }
      save_guest_policy_draft: {
        Args: { p_band: Json; p_expected_updated_at?: string; p_id?: string }
        Returns: Json
      }
      save_managed_website_promotion: {
        Args: { p_expected_revision?: number; p_settings: Json }
        Returns: Json
      }
      save_managed_website_promotion_pre_caps: {
        Args: { p_expected_revision?: number; p_settings: Json }
        Returns: Json
      }
      save_managed_website_promotion_pre_restrictions: {
        Args: { p_expected_revision?: number; p_settings: Json }
        Returns: Json
      }
      save_meal_age_pricing_policy: {
        Args: {
          p_expected_guest_age_revision: number
          p_expected_meal_workspace_revision: number
          p_expected_revision: number
          p_rules: Json
        }
        Returns: Json
      }
      save_meal_guest_prices: {
        Args: {
          p_expected_guest_policy_revision: number
          p_expected_revision: number
          p_meal_id: string
          p_prices: Json
        }
        Returns: Json
      }
      save_meal_plan_dietary_variant: {
        Args: { p_expected_revision?: number; p_settings: Json }
        Returns: Json
      }
      save_meal_plan_groups: {
        Args: {
          p_expected_revision: number
          p_groups: Json
          p_plan_id: string
          p_reason: string
        }
        Returns: Json
      }
      save_pricing_day_rule: {
        Args: {
          p_effective_from: string
          p_effective_to: string
          p_expected_revision: number
          p_weekend_days: number[]
        }
        Returns: number
      }
      save_room_rate_management: { Args: { p_changes: Json }; Returns: Json }
      save_shared_meal_price: {
        Args: {
          p_expected_revision: number
          p_meal_id: string
          p_price: number
          p_reason: string
        }
        Returns: Json
      }
      save_shared_meal_prices: {
        Args: { p_expected_revision: number; p_prices: Json; p_reason: string }
        Returns: Json
      }
      save_website_meal_visibility_rule: {
        Args: { p_expected_revision?: number; p_rule: Json }
        Returns: Json
      }
      save_website_promotion: {
        Args: { p_active: boolean; p_code: string; p_expected_revision: number }
        Returns: Json
      }
      send_guest_email_wake: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      set_guest_age_pricing_active: {
        Args: { p_active: boolean }
        Returns: Json
      }
      set_guest_type_policy_status: {
        Args: { p_band: Json; p_enabled: boolean; p_expected_revision: number }
        Returns: Json
      }
      set_meal_plan_active: {
        Args: {
          p_expected_revision: number
          p_is_active: boolean
          p_plan_id: string
          p_reason: string
        }
        Returns: Json
      }
      shared_meal_pricing_is_live: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      unit_has_direct_pricing: { Args: { p_unit: string }; Returns: boolean }
      unlock_pricing_preservation_period: {
        Args: { p_period_id: string }
        Returns: undefined
      }
      validate_guest_age_bands: { Args: { p_bands: Json }; Returns: boolean }
      validate_meal_age_pricing_rules: {
        Args: { p_rules: Json }
        Returns: boolean
      }
      website_promotion_eligible_dates: {
        Args: {
          p_check_in: string
          p_check_out: string
          p_day_scope: string
          p_room_type_id: string
        }
        Returns: Json
      }
      website_promotion_settings: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
    }
    Enums: {
      app_role: "super_admin" | "admin" | "content_editor"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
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
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["super_admin", "admin", "content_editor"],
    },
  },
} as const
