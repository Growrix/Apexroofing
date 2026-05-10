import { ShieldCheck, Award, Clock, Star, BadgeCheck } from "lucide-react";
import { trust } from "@/lib/content";
import { cn } from "@/lib/utils";

const badges = [
  {
    icon: BadgeCheck,
    label: trust.badge.licensed,
    aria: trust.badge.licensed_aria,
  },
  {
    icon: ShieldCheck,
    label: trust.badge.insured,
    aria: trust.badge.insured_aria,
  },
  {
    icon: Clock,
    label: trust.badge.years,
    aria: trust.badge.years_aria,
  },
  {
    icon: Award,
    label: trust.badge.guarantee,
    aria: trust.badge.guarantee_aria,
  },
  {
    icon: Star,
    label: trust.badge.rating,
    aria: trust.badge.rating_aria,
  },
] as const;

interface TrustBadgeClusterProps {
  variant?: "hero" | "light";
  className?: string;
}

export function TrustBadgeCluster({ variant = "hero", className }: TrustBadgeClusterProps) {
  return (
    <ul
      aria-label="Trust credentials"
      className={cn("flex flex-wrap gap-[var(--space-2)]", className)}
    >
      {badges.map(({ icon: Icon, label, aria }) => (
        <li key={label}>
          <div
            aria-label={aria}
            className={cn(
              "trust-chip",
              variant === "light" &&
                "bg-[var(--color-inset)] text-[var(--color-text)] backdrop-filter-none"
            )}
          >
            <Icon size={14} strokeWidth={1.5} aria-hidden="true" />
            <span>{label}</span>
          </div>
        </li>
      ))}
    </ul>
  );
}
