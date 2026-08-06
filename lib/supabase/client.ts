"use client";

import { createBrowserClient } from "@supabase/ssr";
import type { Database } from "./database.types";
import { supabaseAnonKey, supabaseUrl } from "./env";

export const createClient = () => createBrowserClient<Database>(supabaseUrl, supabaseAnonKey);

