// src/utils/supabaseClient.ts
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
    'https://airdwtypeztisoymjbex.supabase.co',
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFpcmR3dHlwZXp0aXNveW1qYmV4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDY3MDYwMjMsImV4cCI6MjA2MjI4MjAyM30.wnuKLAGHbBrp93flko7NTT6pAFGNbMYJAM4kRZ3pZwc'
);

export { supabase };