const ROWS = ["w-32", "w-24", "w-36", "w-28", "w-20"];

/** Placeholder for the list column while it loads. */
export const ListPanelSkeleton = () => (
  <>
    <div
      role="status"
      aria-label="Loading"
      className="w-full space-y-2 border-r px-3 pt-32 motion-safe:animate-pulse lg:w-80"
    >
      {ROWS.map((width) => (
        <div key={width} className="flex items-center gap-3 p-2.5">
          <div className="bg-muted size-10 rounded-full" />
          <div className="space-y-2">
            <div className={`bg-muted h-3 rounded ${width}`} />
            <div className="bg-muted h-3 w-44 rounded" />
          </div>
        </div>
      ))}
    </div>
    <div className="bg-surface hidden flex-1 lg:block" />
  </>
);
