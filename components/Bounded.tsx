import { ElementType, ReactNode, forwardRef } from "react";
import clsx from "clsx";

type BoundedProps = {
  as?: ElementType;
  className?: string;
  children: ReactNode;
};

export const Bounded = forwardRef<HTMLElement, BoundedProps>(
  ({ as: Comp = "section", className, children, ...restProps }, ref) => {
    return (
      <Comp
        ref={ref}
        className={clsx(
          "px-6 [.header+&]:pt-44 [.header+&]:md:pt-32 max-w-6xl mx-auto",
          className,
        )}
        {...restProps}
      >
        <div className="mx-auto w-full">{children}</div>
      </Comp>
    );
  },
);

Bounded.displayName = "Bounded";
