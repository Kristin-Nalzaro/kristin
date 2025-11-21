import { createClient } from '@supabase/supabase-js';

const supabaseUrl = "https://ehrjjuumtvcxlfemjmar.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVocmpqdXVtdHZjeGxmZW1qbWFyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM3MDczMDksImV4cCI6MjA3OTI4MzMwOX0.Xg37pBEVWgnRsQd-BM4oYICaduijGsxLjraqJS39c3A"; // from Supabase settings
export const supabase = createClient(supabaseUrl, supabaseKey);