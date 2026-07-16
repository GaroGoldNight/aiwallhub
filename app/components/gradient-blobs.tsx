export function GradientBlobs() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="absolute -left-1/4 top-0 size-[600px] animate-blob rounded-full bg-violet-600/30 blur-[120px]" />
      <div className="absolute -right-1/4 top-1/4 size-[500px] animate-blob-delayed rounded-full bg-fuchsia-600/25 blur-[120px]" />
      <div className="absolute bottom-0 left-1/3 size-[550px] animate-blob-slow rounded-full bg-indigo-600/20 blur-[120px]" />
      <div className="absolute right-1/4 top-1/2 size-[400px] animate-blob rounded-full bg-purple-500/15 blur-[100px]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,#030303_70%)]" />
    </div>
  );
}
