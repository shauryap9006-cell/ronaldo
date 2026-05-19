import { cn } from "@/utils/cn";
import { HTMLAttributes } from "react";

export function Container({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("mx-auto w-full max-w-[1440px] px-6 md:px-10 xl:px-14", className)} {...props} />;
}
