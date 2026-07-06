import Logo from "../common/Logo";

export default function AuthLayout({ children }) {
  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center">
      <div className="bg-white rounded-2xl shadow-xl w-[430px] p-8">
        <Logo />

        <div className="mt-8">
          {children}
        </div>
      </div>
    </div>
  );
}