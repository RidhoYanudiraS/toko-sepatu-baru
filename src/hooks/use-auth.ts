import { useState, useEffect } from "react";
import type { User as AuthUser } from "@supabase/supabase-js";
import { supabase, type User } from "../lib/supabase";

export function useAuth() {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [profile, setProfile] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      if (session?.user) {
        fetchProfile(session.user.id);
      } else {
        setLoading(false);
      }
    });

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (_event, session) => {
      setUser(session?.user ?? null);
      if (session?.user) {
        fetchProfile(session.user.id);
      } else {
        setProfile(null);
        setLoading(false);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const fetchProfile = async (userId: string) => {
    try {
      const { data, error } = await supabase
        .from("users")
        .select("*")
        .eq("id", userId)
        .single();

      if (error) throw error;
      setProfile(data);
    } catch (error) {
      console.error("Error fetching profile:", error);
    } finally {
      setLoading(false);
    }
  };

  const signIn = async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    return { error };
  };

  const signUp = async (
    email: string,
    password: string,
    fullName: string,
    phone?: string
  ) => {
    try {
      // 1. Sign up user in auth
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: fullName,
          },
          emailRedirectTo: undefined, // Disable email confirmation for seeding
        },
      });

      if (authError) throw authError;
      if (!authData.user) throw new Error("No user returned from sign up");

      // 2. Create user profile in public.users table
      const { error: profileError } = await supabase.from("users").insert({
        id: authData.user.id,
        email: email,
        full_name: fullName,
        phone: phone || null,
        role: "customer",
        is_active: true,
      });

      if (profileError) throw profileError;

      // Re-fetch profile now that the row exists, resolving the race where
      // onAuthStateChange fires before the INSERT completes.
      if (authData.session) {
        await fetchProfile(authData.user.id);
      }

      return { data: authData, error: null as Error | null };
    } catch (error) {
      console.error("Error during sign up:", error);
      return { data: null, error: error as Error };
    }
  };

  const signOut = async () => {
    const { error } = await supabase.auth.signOut();
    if (!error) {
      setUser(null);
      setProfile(null);
    }
    return { error };
  };

  // Update user profile
  const updateProfile = async (updates: Partial<User>) => {
    if (!user) return { error: new Error("No user logged in") };

    try {
      // Remove fields that shouldn't be updated directly
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { id, created_at, ...updateData } = updates;

      const { error } = await supabase
        .from("users")
        .update(updateData)
        .eq("id", user.id);

      if (error) throw error;

      // Refresh profile data
      await fetchProfile(user.id);

      return { error: null };
    } catch (error) {
      console.error("Error updating profile:", error);
      return { error: error as Error };
    }
  };

  // Update avatar
  const updateAvatar = async (file: File) => {
    if (!user) return { error: new Error("No user logged in") };

    try {
      // 1. Upload file to storage
      const fileExt = file.name.split(".").pop();
      const fileName = `${user.id}-${Math.random()}.${fileExt}`;
      const filePath = `avatars/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from("avatars")
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      // 2. Get public URL
      const {
        data: { publicUrl },
      } = supabase.storage.from("avatars").getPublicUrl(filePath);

      // 3. Update profile with avatar URL
      const { error: updateError } = await supabase
        .from("users")
        .update({ avatar_url: publicUrl })
        .eq("id", user.id);

      if (updateError) throw updateError;

      // 4. Refresh profile
      await fetchProfile(user.id);

      return { error: null, url: publicUrl };
    } catch (error) {
      console.error("Error uploading avatar:", error);
      return { error: error as Error, url: null };
    }
  };

  return {
    user,
    profile,
    loading,
    signIn,
    signUp,
    signOut,
    updateProfile,
    updateAvatar,
    isAdmin: profile?.role === "admin",
    isActive: profile?.is_active ?? false,
  };
}