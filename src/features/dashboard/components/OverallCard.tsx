import type { ReactNode } from "react";
import { toFA } from "../../../utils/Utils";

const colorStyles = {
  blue: "from-blue-600 to-indigo-700 shadow-blue-600/30",
  green: "from-emerald-600 to-teal-700 shadow-emerald-600/30",
  amber: "from-amber-600 to-orange-700 shadow-amber-600/30",
  red: "from-rose-600 to-red-700 shadow-rose-600/30",
  purple: "from-violet-600 to-purple-700 shadow-violet-600/30",
  gray: "from-slate-600 to-slate-800 shadow-slate-600/30",
} as const;

export type OverallCardColor = keyof typeof colorStyles;

export interface OverallCardProps {
  title: string;
  value: number | string;
  color?: OverallCardColor;
  icon?: ReactNode;
  description?: string;
}

export default function OverallCard({
  title,
  value,
  color = "blue",
  icon,
  description,
}: OverallCardProps) {
  const formattedValue = typeof value === "number" ? toFA(value) : value;

  return (
    <article
      className={`relative isolate min-w-60 overflow-hidden rounded-2xl bg-linear-to-br p-5 text-white ${colorStyles[color]}`}
    >
      <span className="absolute -inset-e-8 -top-8 -z-10 h-32 w-32 rounded-full bg-white/10" />
      <span className="absolute -bottom-12 inset-e-10 -z-10 h-28 w-28 rounded-full bg-white/5" />

      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h3 className="truncate text-sm font-medium text-white/90">
            {title}
          </h3>
          <p className="mt-2 text-3xl font-bold tabular-nums">
            {formattedValue}
          </p>
        </div>
        {icon && (
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/20 ring-1 ring-white/30 backdrop-blur-sm [&>svg]:h-6 [&>svg]:w-6">
            {icon}
          </div>
        )}
      </div>
      {description && (
        <p className="mt-4 border-t border-white/20 pt-3 text-xs text-white/90">
          {description}
        </p>
      )}
    </article>
  );
}
