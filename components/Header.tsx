"use client";
import { SignInButton, SignUpButton, UserButton } from "@clerk/clerk-react";
import { Authenticated, Unauthenticated } from "convex/react";
import Link from "next/link";
import { useStoreUser } from "@/hooks/useStoreUser";

const Header = () => {
  const { isLoading, isAuthenticated } = useStoreUser();
  return (
    <header className="h-16">
      <div className="flex items-center justify-between container mx-auto px-5 h-full">
        <div className="">Logo</div>
        <nav>
          <ul className="flex items-center gap-4">
            <Link href="/problems">Problems</Link>
            <Link href="/practice">Practice</Link>
            <Link href="/review">Review</Link>
          </ul>
        </nav>
        <div className="flex items-center gap-4">
          <Unauthenticated>
            <SignInButton mode="modal">
              <button>Sign In</button>
            </SignInButton>
            <SignUpButton mode="modal">
              <button>Sign Up</button>
            </SignUpButton>
          </Unauthenticated>
          <Authenticated>
            <UserButton />
          </Authenticated>
        </div>
      </div>
    </header>
  );
};

export default Header;
