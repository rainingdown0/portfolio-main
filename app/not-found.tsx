import Link from "next/link";
import { underlineHover } from "./ui/css-effects";

export default function NotFound() {
  return (
    <main className="flex min-w-0 flex-1 flex-col items-center justify-center gap-4">
      <p className="text-lg font-medium">Page Was Not Found.</p>
      <button className="group cursor-pointer">
        <Link href="/" className={underlineHover}>
          Return Home
        </Link>
      </button>
    </main>
  );
}
