export default function DashboardSkeleton() {
  return (
    <div className="min-h-screen bg-[#f3e5f5]">
      {/* Header skeleton */}
      <div className="bg-purple-600 h-16" />
      <div className="max-w-screen-lg mx-auto px-4 sm:px-6 py-6 space-y-5">
        {/* Profile card skeleton */}
        <div className="bg-white rounded-2xl card-shadow p-5 animate-pulse">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-2xl bg-purple-100" />
            <div className="flex-1 space-y-2">
              <div className="h-5 bg-purple-100 rounded-lg w-48" />
              <div className="h-3 bg-gray-100 rounded w-32" />
              <div className="grid grid-cols-3 gap-3 mt-3">
                <div className="h-10 bg-gray-100 rounded-xl" />
                <div className="h-10 bg-gray-100 rounded-xl" />
                <div className="h-10 bg-gray-100 rounded-xl" />
              </div>
            </div>
          </div>
        </div>

        {/* Attendance skeleton */}
        <div className="bg-white rounded-2xl card-shadow p-5 animate-pulse">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-xl bg-purple-100" />
            <div className="h-5 bg-purple-100 rounded-lg w-40" />
          </div>
          <div className="h-3 bg-gray-100 rounded-full w-full mb-2" />
          <div className="h-8 bg-gray-100 rounded-xl w-full" />
        </div>

        {/* Assignments skeleton */}
        <div className="bg-white rounded-2xl card-shadow p-5 animate-pulse space-y-3">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-xl bg-purple-100" />
            <div className="h-5 bg-purple-100 rounded-lg w-44" />
          </div>
          {[1, 2, 3]?.map(i => (
            <div key={`skel-assign-${i}`} className="h-16 bg-gray-100 rounded-xl" />
          ))}
        </div>

        {/* Marks skeleton */}
        <div className="bg-white rounded-2xl card-shadow p-5 animate-pulse space-y-3">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-xl bg-purple-100" />
            <div className="h-5 bg-purple-100 rounded-lg w-40" />
          </div>
          {[1, 2, 3, 4]?.map(i => (
            <div key={`skel-mark-${i}`} className="h-14 bg-gray-100 rounded-xl" />
          ))}
          <div className="h-20 bg-purple-100 rounded-xl" />
        </div>

        {/* Feedback skeleton */}
        <div className="bg-white rounded-2xl card-shadow p-5 animate-pulse">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-xl bg-purple-100" />
            <div className="h-5 bg-purple-100 rounded-lg w-36" />
          </div>
          <div className="h-24 bg-gray-100 rounded-xl" />
          <div className="mt-3 h-10 bg-purple-100 rounded-xl w-40" />
        </div>
      </div>
    </div>
  );
}