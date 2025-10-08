import { cn } from "@/lib/utils";

export function BokehBackgroundWhite({ className }: { className?: string }) {
  return (
    <div className={cn("fixed inset-0 -z-10", className)}>
      <div className="absolute inset-0 bg-white" />
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 10 10"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          filter: "blur(80px)",
          transform: "translateZ(0)",
          backfaceVisibility: "hidden",
        }}
      >
        <circle
          cx="75%"
          cy="85%"
          r="20%"
          className="animate-float-1 opacity-10 fill-black"
          style={{ transformOrigin: "center" }}
        />
        <circle
          cx="25%"
          cy="40%"
          r="15%"
          className="animate-float-2 opacity-15 fill-black"
          style={{ transformOrigin: "center" }}
        />
        <circle
          cx="85%"
          cy="25%"
          r="12%"
          className="animate-float-3 opacity-10 fill-black"
          style={{ transformOrigin: "center" }}
        />
        <circle
          cx="15%"
          cy="70%"
          r="18%"
          className="animate-float-4 opacity-5 fill-black"
          style={{ transformOrigin: "center" }}
        />
        <circle
          cx="50%"
          cy="50%"
          r="10%"
          className="animate-float-2 opacity-8 fill-black"
          style={{ transformOrigin: "center" }}
        />
        <circle
          cx="65%"
          cy="30%"
          r="8%"
          className="animate-float-3 opacity-12 fill-black"
          style={{ transformOrigin: "center" }}
        />
      </svg>
    </div>
  );
}
