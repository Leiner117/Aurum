import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card, CardHeader } from "@/components/ui/Card";

interface DashboardSectionCardProps {
  title: string;
  href: string;
  children: React.ReactNode;
}

// Card with a title and a "View all" link to the full page
export const DashboardSectionCard = ({ title, href, children }: DashboardSectionCardProps) => (
  <Card>
    <CardHeader>
      <h3 className="text-sm font-semibold text-[var(--color-foreground)]">{title}</h3>
      <Link href={href}>
        <Button variant="ghost" size="sm" className="h-7 gap-1 text-xs">
          View all <ArrowRight className="h-3 w-3" />
        </Button>
      </Link>
    </CardHeader>
    {children}
  </Card>
);
