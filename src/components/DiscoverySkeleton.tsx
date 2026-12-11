// Ruta: src/components/DiscoverySkeleton.tsx
// Shown while the Discovery Workbook lazy chunk loads.
export default function DiscoverySkeleton() {
  return (
    <div className="on-light flex min-h-svh flex-col items-center justify-center bg-paper px-5 py-16">
      <div className="w-full max-w-xl">
        {/* Eyebrow placeholder */}
        <div className="mx-auto h-3 w-28 animate-pulse rounded-full bg-navy-800/10 motion-reduce:animate-none" />
        {/* Headline */}
        <div className="mx-auto mt-7 h-11 w-4/5 animate-pulse rounded-xl bg-navy-800/10 motion-reduce:animate-none" />
        <div className="mx-auto mt-3 h-11 w-2/3 animate-pulse rounded-xl bg-navy-800/10 motion-reduce:animate-none" />
        {/* Subtitle */}
        <div className="mx-auto mt-6 h-4 w-full max-w-sm animate-pulse rounded-full bg-navy-800/10 motion-reduce:animate-none" />
        <div className="mx-auto mt-2.5 h-4 w-3/4 animate-pulse rounded-full bg-navy-800/10 motion-reduce:animate-none" />
        {/* Meta bar */}
        <div className="mt-8 flex justify-center gap-5">
          <div className="h-4 w-20 animate-pulse rounded-full bg-navy-800/10 motion-reduce:animate-none" />
          <div className="h-4 w-24 animate-pulse rounded-full bg-navy-800/10 motion-reduce:animate-none" />
          <div className="h-4 w-20 animate-pulse rounded-full bg-navy-800/10 motion-reduce:animate-none" />
        </div>
        {/* CTA button */}
        <div className="mx-auto mt-10 h-14 w-56 animate-pulse rounded-full bg-navy-800/10 motion-reduce:animate-none" />
      </div>
    </div>
  );
}
