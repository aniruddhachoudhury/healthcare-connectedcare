import { LogOut } from "lucide-react";

export default function Logout({ t }) {
  // export function logout() {
  const handleLogout = () => {
    window.location.href = "/loginPage/?language=en";
  };

  // }
  return (
    <button
      onClick={handleLogout}
      className="flex items-center bg-red-500 hover:bg-red-700 transition duration-150 p-2 rounded-full font-medium"
    >
      <LogOut className="w-4 h-4 mr-1" />
      {t("logout")}
    </button>
  );
}
