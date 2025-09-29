import Image from "next/image";
import Logo from "@/public/Logo.webp";

export default function Header() {
  return (
    <header className="w-full shadow-md sticky top-0 z-50 bg-white">
      <nav className="flex justify-between p-6">
        <button className="cursor-pointer">
          <Image className="w-48" src={Logo} alt="Logo" />
        </button>
        <div className="flex gap-6">
          <button className="hover:text-blue-600 hover:underline cursor-pointer">
            About
          </button>
          <button className="hover:text-blue-600 hover:underline cursor-pointer">
            Services
          </button>
          <button className="hover:text-blue-600 hover:underline cursor-pointer">
            Contact
          </button>
        </div>
      </nav>
    </header>
  );
}
