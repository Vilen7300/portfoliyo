export function BackgroundBlobs() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute left-[-12%] top-[-8%] h-[28rem] w-[28rem] rounded-full bg-accent/20 blur-[100px]" />
      <div className="absolute right-[-10%] top-[28%] h-[24rem] w-[24rem] rounded-full bg-highlight/15 blur-[110px]" />
      <div className="absolute bottom-[5%] left-[35%] h-[22rem] w-[22rem] rounded-full bg-accent-secondary/12 blur-[100px]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,transparent_0%,#0B1120_72%)]" />
    </div>
  );
}
