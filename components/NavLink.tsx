import Link from "next/link";
import type { ComponentProps } from "react";

// Pautan dalaman. Dalam mod pratonton (NEXT_PUBLIC_PREVIEW=1) ia menjadi <a> biasa
// supaya laman boleh dibuka dari mana-mana folder tanpa penghala Next.js.
export default function NavLink(props: ComponentProps<typeof Link>) {
  if (process.env.NEXT_PUBLIC_PREVIEW === "1") {
    const { href, prefetch, replace, scroll, shallow, passHref, legacyBehavior, locale, ...rest } = props as any;
    return <a href={typeof href === "string" ? href : String(href)} {...rest} />;
  }
  return <Link {...props} />;
}
