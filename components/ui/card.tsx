import * as React from "react";

type DivProps = React.HTMLAttributes<HTMLDivElement>;

export function Card({ className, ...props }: DivProps) {
  return (
    <div
      className={`glass-card rounded-2xl ${className ?? ""}`}
      {...props}
    />
  );
}

export function CardHeader({ className, ...props }: DivProps) {
  return <div className={`space-y-2 p-6 ${className ?? ""}`} {...props} />;
}

export function CardTitle({ className, ...props }: DivProps) {
  return (
    <h2
      className={`text-2xl font-bold tracking-tight text-black ${className ?? ""}`}
      {...props}
    />
  );
}

export function CardDescription({ className, ...props }: DivProps) {
  return <p className={`text-sm text-zinc-400 leading-relaxed ${className ?? ""}`} {...props} />;
}

export function CardContent({ className, ...props }: DivProps) {
  return <div className={`p-6 pt-0 ${className ?? ""}`} {...props} />;
}
