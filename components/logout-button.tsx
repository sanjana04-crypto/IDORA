"use client";

import { LogOut } from "lucide-react";
import { useRouter } from "next/navigation";

import { createClient } from "@/lib/supabase/client";
import { useResumeStore } from "@/store/resume-store";

export default function LogoutButton() {
const router = useRouter();

const clearResumeData = useResumeStore(
(state) => state.clearResumeData
);

const handleLogout = async () => {
try {
// Sign out from Supabase
const supabase = createClient();
await supabase.auth.signOut();

  // Clear IDORA's locally stored profile data
  clearResumeData();

  // Remove persisted Zustand data
  localStorage.removeItem("idora-resume-data");

  // Redirect back to the home page
  router.replace("/");
  router.refresh();
} catch (error) {
  console.error("Logout error:", error);

  // Still clear local data even if Supabase logout fails
  clearResumeData();
  localStorage.removeItem("idora-resume-data");

  router.replace("/");
  router.refresh();
}

};

return ( <button
   onClick={handleLogout}
   className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-slate-400 transition hover:border-red-400/30 hover:bg-red-500/10 hover:text-red-300"
 > <LogOut size={16} /> <span className="hidden sm:inline">Log out</span> </button>
);
}
