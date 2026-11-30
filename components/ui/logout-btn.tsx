"use client";

import { SignOut } from "@/services/actions/auth";

export default function LogoutButton() {

  return (
    <button 
    type="button"
    onClick={() => SignOut()}
    className="hover:text-blue-600 cursor-pointer">
      Logout
    </button>
  );
}