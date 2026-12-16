export default function Loading() {
  return (
    <div className="flex min-h-[100dvh] items-center justify-center bg-sumi px-4">
      <div className="w-full max-w-3xl space-y-6">
        <div className="h-5 w-44 animate-pulse rounded-[2px] bg-wood" />
        <div className="h-14 w-3/4 animate-pulse rounded-[2px] bg-wood" />
        <div className="h-24 w-full animate-pulse rounded-[2px] bg-wood" />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="h-20 animate-pulse rounded-[2px] bg-wood" />
          <div className="h-20 animate-pulse rounded-[2px] bg-wood" />
          <div className="h-20 animate-pulse rounded-[2px] bg-wood" />
        </div>
      </div>
    </div>
  );
}
