import Link from "next/link";
import { Logo } from "./logo";

export function SiteFooter() {
  return (
    <footer className="bd k-pink foot">
      <div className="in">
        <div className="ft">
          <p>
            © {new Date().getFullYear()} CPXi Asia. All rights reserved.
            <Link href="/privacy">Privacy policy</Link>
          </p>
          <Logo mono className="ft-logo" />
        </div>
      </div>
    </footer>
  );
}
