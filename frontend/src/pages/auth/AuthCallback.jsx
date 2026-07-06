import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../../services/supabase";
import { getProfile } from "../../services/profileService";

export default function AuthCallback() {
  const navigate = useNavigate();

  useEffect(() => {
    async function check() {

      console.log("Step 1");

      const {
        data: { session },
      } = await supabase.auth.getSession();

      console.log("Session:", session);

      const {
        data: { user },
      } = await supabase.auth.getUser();

      console.log("User:", user);

      if (!user) {
        navigate("/login");
        return;
      }

      console.log("Getting profile...");

      const profile = await getProfile(user.id);

      console.log("Profile:", profile);

      if (!profile) {
        navigate("/complete-profile");
        return;
      }

      if (profile.role === "merchant") {
        navigate("/merchant");
      } else {
        navigate("/customer");
      }
    }

    check();
  }, []);

  return <h2>Signing you in...</h2>;
}