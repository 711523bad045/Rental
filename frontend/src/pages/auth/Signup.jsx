import { useNavigate } from "react-router-dom";
import AuthLayout from "../../components/layout/AuthLayout";
import { signInWithGoogle } from "../../services/authService";

export default function Signup() {
  const navigate = useNavigate();

  const handleGoogleSignup = async () => {
    try {
      await signInWithGoogle();
    } catch (err) {
      console.error(err);
      alert(err.message);
    }
  };

  return (
    <AuthLayout>
      <div className="text-center">

        <h2 className="text-3xl font-bold mb-3">
          Create Account
        </h2>

        <p className="text-gray-500 mb-8">
          Continue with your Google account
        </p>

        <button
          onClick={handleGoogleSignup}
          className="w-full bg-white border border-gray-300 rounded-lg p-4 shadow hover:bg-gray-100 transition"
        >
          Continue with Google
        </button>

        <p className="mt-6 text-sm text-gray-500">
          After signing in, you'll complete your profile with
          your phone number, address, role and other details.
        </p>

      </div>
    </AuthLayout>
  );
}