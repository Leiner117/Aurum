import { STAGGER_MAX_ITEMS, STAGGER_STEP_MS } from "@/constants/motion.constants";
import type { Goal } from "@/types/goal";
import { GoalCard } from "./GoalCard";

interface GoalSectionProps {
  title: string;
  goals: Goal[];
  onContribute: (goal: Goal) => void;
  onEdit: (goal: Goal) => void;
  onDelete: (id: string) => void;
}

export const GoalSection = ({ title, goals, onContribute, onEdit, onDelete }: GoalSectionProps) => {
  if (goals.length === 0) return null;

  return (
    <div className="space-y-3">
      <h2 className="num text-xs font-semibold uppercase tracking-wider text-[var(--color-muted-foreground)]">
        {title} ({goals.length})
      </h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {goals.map((goal, index) => (
          <div
            key={goal.id}
            className="animate-rise-in"
            style={{ animationDelay: `${Math.min(index, STAGGER_MAX_ITEMS) * STAGGER_STEP_MS}ms` }}
          >
            <GoalCard goal={goal} onContribute={onContribute} onEdit={onEdit} onDelete={onDelete} />
          </div>
        ))}
      </div>
    </div>
  );
};
