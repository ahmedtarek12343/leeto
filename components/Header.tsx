"use client";
import { SignInButton, SignUpButton, UserButton } from "@clerk/clerk-react";
import { Authenticated, Unauthenticated } from "convex/react";
import { useStoreUser } from "@/hooks/useStoreUser";
import { ModeToggle } from "./ToggleThemeBtn";
import { BarChart2Icon, FileText, Trophy, UserIcon } from "lucide-react";
import { Button } from "./ui/button";
import Image from "next/image";
import NavLink from "./NavLink";

const Header = () => {
  const { isLoading, isAuthenticated } = useStoreUser();
  return (
    <header className="h-16 relative">
      <div className="flex items-center justify-between container mx-auto px-5 h-full">
        <div className="">
          <NavLink href="/">
            <Image
              src="/logo.png"
              alt="Logo"
              width={42}
              height={42}
              className="rounded "
            />
          </NavLink>
        </div>
        <nav className="hidden md:block">
          <ul className="flex items-center gap-6">
            {" "}
            <NavLink href="/">Home</NavLink>
            <NavLink href="/problems">Problems</NavLink>
            <NavLink href="/analytics">Analytics</NavLink>
            <NavLink href="/leaderboard">Leaderboard</NavLink>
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
                  label="Analytics"
                  labelIcon={<BarChart2Icon size={16} />}
                  href="/analytics"
                ></UserButton.Link>
                <UserButton.Link
                  label="Problems"
                  labelIcon={<FileText size={16} />}
                  href="/problems"
                ></UserButton.Link>
                <UserButton.Link
                  label="Leaderboard"
                  labelIcon={<Trophy size={16} />}
                  href="/leaderboard"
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
