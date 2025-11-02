import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

export const supabase = createClient(supabaseUrl, supabaseKey);

// 类型定义
export interface User {
  id: string;
  email: string;
  name: string;
  avatar_url?: string;
  university?: string;
  skills?: string[];
  created_at: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  author_id: string;
  author: User;
  created_at: string;
  updated_at: string;
  likes_count: number;
  team_size: number;
  members_count: number;
}

export interface TeamMember {
  id: string;
  project_id: string;
  user_id: string;
  user: User;
  role: 'admin' | 'member';
  joined_at: string;
}

export interface Message {
  id: string;
  project_id: string;
  user_id: string;
  user: User;
  content: string;
  created_at: string;
}