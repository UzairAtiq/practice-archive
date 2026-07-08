"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as React from "react";
import { SignInButton, UserButton, SignedIn, SignedOut } from "@clerk/nextjs";
const Navigation = () => {
  const pathName = usePathname();
  return (
    <div>
      <div className="flex justify-center gap-6">
        <div className=" flex gap-10">
          <Link
            href="/"
            className={
              pathName === "/" ? "font-bold mr-4" : "text-blue-500 mr-4"
            }
          >
            Home
          </Link>
          <Link
            href="/about"
            className={
              pathName === "/about" ? "font-bold mr-4" : "text-blue-500 mr-4"
            }
          >
            About
          </Link>
          <Link
            href="/products/1"
            className={
              pathName === "/products/1"
                ? "font-bold mr-4"
                : "text-blue-500 mr-4"
            }
          >
            Product
          </Link>
          {
            <SignedOut>
              <SignInButton mode="modal" />
            </SignedOut>
          }
          {
            <SignedIn>
              <UserButton />
            </SignedIn>
          }
        </div>
      </div>
    </div>
  );
};

export default Navigation;
