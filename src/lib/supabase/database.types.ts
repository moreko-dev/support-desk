export type TicketStatusType = "open" | "pending" | "resolved";

export type TicketPriorityType = "low" | "medium" | "high";

export type ActivityActionType =
  | "created"
  | "status_changed"
  | "priority_changed"
  | "category_changed"
  | "reopened";

export type CommentType = "reply" | "internal_note";

export type CommentAuthorType = "agent" | "customer";

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "17.1";
  };
  graphql_public: {
    Tables: {
      [_ in never]: never;
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      graphql: {
        Args: {
          extensions?: Json;
          operationName?: string;
          query?: string;
          variables?: Json;
        };
        Returns: Json;
      };
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
  public: {
    Tables: {
      attachments: {
        Row: {
          comment_id: string;
          created_at: string;
          file_name: string;
          file_path: string;
          file_size: number;
          id: string;
          mime_type: string;
          ticket_id: string;
          uploaded_by: string;
        };
        ComputedFields: never;
        Insert: {
          comment_id?: string;
          created_at?: string;
          file_name?: string;
          file_path?: string;
          file_size?: number;
          id?: string;
          mime_type?: string;
          ticket_id?: string;
          uploaded_by?: string;
        };
        Update: {
          comment_id?: string;
          created_at?: string;
          file_name?: string;
          file_path?: string;
          file_size?: number;
          id?: string;
          mime_type?: string;
          ticket_id?: string;
          uploaded_by?: string;
        };
        Relationships: [
          {
            foreignKeyName: "attachments_comment_id_fkey";
            columns: ["comment_id"];
            isOneToOne: false;
            referencedRelation: "comments";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "attachments_ticket_id_fkey";
            columns: ["ticket_id"];
            isOneToOne: false;
            referencedRelation: "tickets";
            referencedColumns: ["id"];
          },
        ];
      };
      categories: {
        Row: {
          created_at: string;
          description: string | null;
          id: string;
          name: string;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          description?: string | null;
          id?: string;
          name?: string;
        };
        Update: {
          created_at?: string;
          description?: string | null;
          id?: string;
          name?: string;
        };
        Relationships: [];
      };
      comments: {
        Row: {
          author_type: CommentAuthorType;
          content: string;
          created_at: string;
          id: string;
          ticket_id: string;
          type: CommentType;
        };
        ComputedFields: never;
        Insert: {
          author_type?: CommentAuthorType;
          content?: string;
          created_at?: string;
          id?: string;
          ticket_id?: string;
          type?: CommentType;
        };
        Update: {
          author_type?: CommentAuthorType;
          content?: string;
          created_at?: string;
          id?: string;
          ticket_id?: string;
          type?: CommentType;
        };
        Relationships: [
          {
            foreignKeyName: "comments_ticket_id_fkey";
            columns: ["ticket_id"];
            isOneToOne: false;
            referencedRelation: "tickets";
            referencedColumns: ["id"];
          },
        ];
      };
      customers: {
        Row: {
          created_at: string;
          email: string;
          id: string;
          name: string;
          phone: string | null;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          email?: string;
          id?: string;
          name?: string;
          phone?: string | null;
        };
        Update: {
          created_at?: string;
          email?: string;
          id?: string;
          name?: string;
          phone?: string | null;
        };
        Relationships: [];
      };
      ticket_activities: {
        Row: {
          action: ActivityActionType;
          created_at: string;
          id: string;
          new_value: string | null;
          old_value: string | null;
          ticket_id: string;
        };
        ComputedFields: never;
        Insert: {
          action?: ActivityActionType;
          created_at?: string;
          id?: string;
          new_value?: string | null;
          old_value?: string | null;
          ticket_id?: string;
        };
        Update: {
          action?: ActivityActionType;
          created_at?: string;
          id?: string;
          new_value?: string | null;
          old_value?: string | null;
          ticket_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "ticket_activities_ticket_id_fkey";
            columns: ["ticket_id"];
            isOneToOne: false;
            referencedRelation: "tickets";
            referencedColumns: ["id"];
          },
        ];
      };
      tickets: {
        Row: {
          category_id: string | null;
          created_at: string;
          customer_id: string;
          description: string;
          id: string;
          priority: TicketPriorityType;
          resolved_at: string | null;
          status: TicketStatusType;
          ticket_number: number;
          title: string;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          category_id?: string | null;
          created_at?: string;
          customer_id?: string;
          description?: string;
          id?: string;
          priority?: TicketPriorityType;
          resolved_at?: string | null;
          status?: TicketStatusType;
          ticket_number?: number;
          title?: string;
          updated_at?: string;
        };
        Update: {
          category_id?: string | null;
          created_at?: string;
          customer_id?: string;
          description?: string;
          id?: string;
          priority?: TicketPriorityType;
          resolved_at?: string | null;
          status?: TicketStatusType;
          ticket_number?: number;
          title?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "tickets_category_id_fkey";
            columns: ["category_id"];
            isOneToOne: false;
            referencedRelation: "categories";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "tickets_customer_id_fkey";
            columns: ["customer_id"];
            isOneToOne: false;
            referencedRelation: "customers";
            referencedColumns: ["id"];
          },
        ];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      create_comment_with_attachments: {
        Args: { p_attachments: Json; p_comment: Json };
        Returns: {
          author_type: CommentAuthorType;
          content: string;
          created_at: string;
          id: string;
          ticket_id: string;
          type: CommentType;
        }[];
        SetofOptions: {
          from: "*";
          to: "comments";
          isOneToOne: false;
          isSetofReturn: true;
        };
      };
      create_ticket_with_activity:
        | {
            Args: { p_payload: Json };
            Returns: {
              category_id: string | null;
              created_at: string;
              customer_id: string;
              description: string;
              id: string;
              priority: TicketPriorityType;
              resolved_at: string | null;
              status: TicketStatusType;
              ticket_number: number;
              title: string;
              updated_at: string;
            }[];
            SetofOptions: {
              from: "*";
              to: "tickets";
              isOneToOne: false;
              isSetofReturn: true;
            };
          }
        | {
            Args: { p_author: string; p_description: string; p_payload: Json };
            Returns: {
              category_id: string | null;
              created_at: string;
              customer_id: string;
              description: string;
              id: string;
              priority: TicketPriorityType;
              resolved_at: string | null;
              status: TicketStatusType;
              ticket_number: number;
              title: string;
              updated_at: string;
            }[];
            SetofOptions: {
              from: "*";
              to: "tickets";
              isOneToOne: false;
              isSetofReturn: true;
            };
          };
      get_customer_chart: {
        Args: { p_period?: string };
        Returns: {
          date: string;
          total: number;
        }[];
      };
      get_ticket_chart: {
        Args: { p_period?: string };
        Returns: {
          date: string;
          total: number;
        }[];
      };
      update_ticket_with_activities: {
        Args: { p_id: string; p_payload: Json };
        Returns: {
          category_id: string | null;
          created_at: string;
          customer_id: string;
          description: string;
          id: string;
          priority: TicketPriorityType;
          resolved_at: string | null;
          status: TicketStatusType;
          ticket_number: number;
          title: string;
          updated_at: string;
        }[];
        SetofOptions: {
          from: "*";
          to: "tickets";
          isOneToOne: false;
          isSetofReturn: true;
        };
      };
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">;

type DefaultSchema = DatabaseWithoutInternals[Extract<
  keyof Database,
  "public"
>];

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R;
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R;
      }
      ? R
      : never
    : never;

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I;
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I;
      }
      ? I
      : never
    : never;

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U;
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U;
      }
      ? U
      : never
    : never;

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never;

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never;

export const Constants = {
  graphql_public: {
    Enums: {},
  },
  public: {
    Enums: {},
  },
} as const;
