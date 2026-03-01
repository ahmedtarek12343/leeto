"use client";
import { SignInButton, SignUpButton, UserButton } from "@clerk/clerk-react";
import { Authenticated, Unauthenticated } from "convex/react";
import Link from "next/link";
import { useStoreUser } from "@/hooks/useStoreUser";
import { ModeToggle } from "./ToggleThemeBtn";
import { BarChart2Icon, UserIcon } from "lucide-react";
import { Button } from "./ui/button";
import Image from "next/image";

const Header = () => {
  const { isLoading, isAuthenticated } = useStoreUser();
  return (
    <header className="h-16 relative">
      <div className="flex items-center justify-between container mx-auto px-5 h-full">
        <div className="">
          <Link href="/">
            <Image
              src="/logo.png"
              alt="Logo"
              width={42}
              height={42}
              className="rounded "
            />
          </Link>
        </div>
        <nav>
          <ul className="flex items-center gap-6">
            <Link href="/problems" className="underline-hover">
              Problems
            </Link>
            <Link href="/notes" className="underline-hover">
              Notes
            </Link>
            <Link href="/analytics" className="underline-hover">
              Analytics
            </Link>
          </ul>
        </nav>
        <div className="flex items-center gap-4">
          <ModeToggle />
          <Unauthenticated>
            <Button variant="outline">
              <SignInButton mode="modal">Sign In</SignInButton>
            </Button>
            <Button className="text-foreground">
              <SignUpButton mode="modal">Get Started</SignUpButton>
            </Button>
          </Unauthenticated>
          <Authenticated>
            <UserButton>
              <UserButton.MenuItems>
                <UserButton.Link
                  label="My Stats"
                  labelIcon={<BarChart2Icon size={16} />}
                  href="/stats"
                ></UserButton.Link>
                <UserButton.Link
                  label="Profile"
                  labelIcon={<UserIcon size={16} />}
                  href="/profile"
                ></UserButton.Link>
              </UserButton.MenuItems>
            </UserButton>
          </Authenticated>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 w-full h-0.5 bg-primary/10"></div>
    </header>
  );
};

export default Header;
