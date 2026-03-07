"use client";
import { Link } from "next-view-transitions";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const NavLink = ({ ...props }: { href: string; children: React.ReactNode }) => {
  const pathname = usePathname();
  return (
    <Link
      href={props.href}
      className={cn(
        "underline-hover",
        pathname === props.href ? "text-primary" : "",
      )}
    >
      {props.children}
    </Link>
  );
};

export default NavLink;
