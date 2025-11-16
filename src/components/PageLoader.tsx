import { Loader2 } from 'lucide-react';
export function PageLoader() {
  return (
    <div className="flex items-center justify-center h-screen">
      <div className="flex flex-col items-center gap-4">
        <Loader2 className="h-12 w-12 animate-spin text-brand-accent" />
        <p className="text-muted-foreground">Loading page...</p>
      </div>
    </div>
  );
}