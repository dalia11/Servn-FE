"use client"
import Image from "next/image";
import Link from "next/link";
import LogoutButton from "../ui/logout-btn";
import { usePathname } from "next/navigation";

export default function Navbar() {

  const pathname = usePathname();

  const hiddenPaths = ["/auth/login", "/auth/signup"];
    if (hiddenPaths.includes(pathname)) {
    return null;
  }

  return (
        <header className="flex h-14 items-center justify-between border-b border-zinc-200 px-4 sm:px-6">
          <Link href="/dashboard" className=" flex items-center text-xl gap-3 font-semibold">
            <Image src="/logoB.svg" alt="" width={100} height={100} priority />
          </Link>
              <nav className="gap-4 flex items-center text-sm font-medium">
              <Link href="/dashboard" className="hover:text-blue-600">
                Home
              </Link>

              <Link href="/user/customer/profile" className="hover:text-blue-600">
                Profile
              </Link>

              <Link href="/about" className="hover:text-blue-600">
                About
              </Link>

              <Link href="/contact" className="hover:text-blue-600">
                Contact
              </Link>
              </nav>
              <LogoutButton />
            </header>
    );
}