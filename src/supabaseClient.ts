import { createClient } from "@supabase/supabase-js";

export const supabase = createClient(
  "https://uyhgxbpikcytxapgqfol.supabase.co",
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InV5aGd4YnBpa2N5dHhhcGdxZm9sIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ4MzA1MzMsImV4cCI6MjA4MDQwNjUzM30.-mqii_JYTTfl7MIhNr-2ehccoeoBZPwQDQeaelFHhaA"
);
