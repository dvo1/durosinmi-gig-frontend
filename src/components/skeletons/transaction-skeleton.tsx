const TransactionItemSkeleton = () => (
  <div className="flex items-center justify-between py-3 animate-pulse">
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 bg-gray-200 rounded-full" />
      <div>
        <div className="h-4 w-32 bg-gray-200 rounded mb-2" />
        <div className="h-3 w-24 bg-gray-200 rounded" />
      </div>
    </div>
    <div className="h-4 w-20 bg-gray-200 rounded" />
  </div>
);

const TransactionsSkeleton = () => {
  return (
    <div className="bg-white rounded-2xl p-6 h-full flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <div className="h-4 w-24 bg-gray-200 rounded animate-pulse" />
        <div className="h-4 w-16 bg-gray-200 rounded animate-pulse" />
      </div>

      <div className="flex gap-2 mb-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-8 w-20 bg-gray-200 rounded animate-pulse" />
        ))}
      </div>

      <div className="flex-1 overflow-y-auto">
        {/* First group */}
        <div className="mb-4">
          <div className="h-3 w-16 bg-gray-200 rounded mb-2 animate-pulse" />
          <div className="divide-y divide-gray-100">
            {[1, 2, 3].map((i) => (
              <TransactionItemSkeleton key={i} />
            ))}
          </div>
        </div>

        {/* Second group */}
        <div className="mb-4">
          <div className="h-3 w-24 bg-gray-200 rounded mb-2 animate-pulse" />
          <div className="divide-y divide-gray-100">
            {[1, 2].map((i) => (
              <TransactionItemSkeleton key={i} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TransactionsSkeleton;
