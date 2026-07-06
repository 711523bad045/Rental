import AuthLayout from "../../components/layout/AuthLayout";
import { signInWithGoogle } from "../../services/authService";

export default function Login() {
  const handleGoogleLogin = async () => {
    try {
      await signInWithGoogle();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <AuthLayout>
      <h2 className="text-3xl font-bold text-center mb-8">
        Welcome to Rental AI
      </h2>

      <button
        onClick={handleGoogleLogin}
        className="w-full bg-white border rounded-lg p-4 shadow hover:bg-gray-100"
      >
        Continue with Google
      </button>
    </AuthLayout>
  );
}