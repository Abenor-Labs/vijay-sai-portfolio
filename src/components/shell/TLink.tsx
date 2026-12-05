"use client";

import Link from "next/link";
import { forwardRef, type AnchorHTMLAttributes } from "react";
import { usePageTransition } from "./TransitionProvider";

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; "data-cursor"?: string };

/**
 * Internal link that plays the page-wipe transition before routing.
 * External URLs, mailto: and tel: fall through to a normal <a>.
 */
export const TLink = forwardRef<HTMLAnchorElement, Props>(function TLink({ href, onClick, children, ...rest }, ref) {
  const { navigate } = usePageTransition();
  const external = /^(https?:|mailto:|tel:)/.test(href);

  if (external) {
    const isWeb = href.startsWith("http");
    return (
      <a ref={ref} href={href} target={isWeb ? "_blank" : undefined} rel={isWeb ? "noopener noreferrer" : undefined} onClick={onClick} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <Link
      ref={ref}
      href={href}
      scroll={false}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        navigate(href);
      }}
      {...rest}
    >
      {children}
    </Link>
  );
});
