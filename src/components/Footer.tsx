"use client";

import Link from "next/link";

export function Footer() {
  return (
    <footer className="w-full border-t py-6">
      <div className="flex flex-col items-center text-center text-black text-sm">
        <p className="text-sm">
          &copy; {new Date().getFullYear()} Made with ❤️ by{" "}
          <Link
            href="https://github.com/pratyoos"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-500 hover:text-blue-600"
          >
            Pratyoos
          </Link>
        </p>
      </div>
    </footer>
  );
}
