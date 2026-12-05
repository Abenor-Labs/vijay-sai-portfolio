import clsx from "clsx";
import { TLink } from "@/components/shell/TLink";
import { Magnetic } from "@/components/motion/Magnetic";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "solid" | "ghost";
  arrow?: string;
  cursor?: string;
};

/** Pill button with liquid-fill hover, magnetic pull and page-transition routing. */
export function Button({ href, children, variant = "ghost", arrow = "→", cursor }: Props) {
  return (
    <Magnetic>
      <TLink href={href} className={clsx("btn", variant === "solid" && "btn--solid")} data-cursor={cursor}>
        {children} <span className="btn__arrow">{arrow}</span>
      </TLink>
    </Magnetic>
  );
}
