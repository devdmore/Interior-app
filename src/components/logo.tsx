import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center justify-center font-bold text-foreground", className)}>
      <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground">
        <span className="text-lg">K</span>
        <span className="text-lg -ml-1 text-accent">I</span>
      </div>
      <span className="ml-3 text-lg font-headline">Karni Interior</span>
    </div>
  );
}
