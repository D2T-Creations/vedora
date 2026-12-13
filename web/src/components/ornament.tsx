export default function Ornament({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`flex items-center justify-center gap-3 ${className}`}>
      <span className="h-px w-10 bg-gold-dim" />
      <span className="text-xs text-gold">✦</span>
      <span className="h-px w-10 bg-gold-dim" />
    </div>
  );
}
