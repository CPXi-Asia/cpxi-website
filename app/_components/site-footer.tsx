import Link from "next/link";
import { SKYLINE, SKYLINE_PHONE } from "../_lib/skyline";
import { Logo } from "./logo";
import { Skyline } from "./skyline";

export function SiteFooter() {
  return (
    <footer className="bd k-pink foot" data-motion>
      <div className="in">
        <div className="ft">
          <Logo mono className="ft-logo" />
          <p>
            © {new Date().getFullYear()} CPXi Asia. All rights reserved.
            <Link href="/privacy">Privacy policy</Link>
          </p>
        </div>
      </div>
      <Skyline drawing={SKYLINE} className="sky sky-wide" />
      <Skyline drawing={SKYLINE_PHONE} className="sky sky-phone" />
    </footer>
  );
}
