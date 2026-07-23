import { Loader2 } from "lucide-react";

export default function Loading() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center space-y-4">
      <Loader2 className="w-10 h-10 text-violet-500 animate-spin" />
      <p className="text-xs text-slate-400 font-semibold tracking-wide">Loading MeeshoPro...</p>
    </div>
  );
}
