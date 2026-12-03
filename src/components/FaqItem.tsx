import { Plus } from "lucide-react";
import { useId, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export function FaqItem({ question, children }: { question: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const id = useId();

  return (
    <div
      className={cn(
        "rounded-xl border bg-card/60 transition-colors duration-500",
        open ? "border-primary/60" : "border-border hover:border-primary/40",
      )}
    >
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((v) => !v)}
          className="grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 py-5 text-left font-medium text-foreground sm:px-7"
        >
          <span>{question}</span>
          <span
            className={cn(
              "grid size-9 shrink-0 place-items-center rounded-full border border-primary/40 text-primary transition-transform duration-500",
              open && "rotate-[135deg] bg-primary text-primary-foreground",
            )}
          >
            <Plus className="size-4" />
          </span>
        </button>
      </h3>
      <div
        id={id}
        role="region"
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-500 ease-out",
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        )}
        {...(open ? {} : { inert: true })}
      >
        <div className="min-h-0 overflow-hidden">
          <p className="px-5 pb-6 text-sm leading-relaxed text-muted-foreground sm:px-7">
            {children}
          </p>
        </div>
      </div>
    </div>
  );
}
