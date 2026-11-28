export default function TopicDistribution({ topics, total }) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6">
      <div className="mb-6">
        <h2 className="text-lg font-bold text-gray-900">
          Explore Topics
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Discover problems organized by topic.
        </p>
      </div>

      {topics.length > 0 ? (
        <div className="space-y-6">
          {topics.slice(0, 8).map((topic) => {
            const percentage =
              total > 0 ? (topic.total / total) * 100 : 0;

            return (
              <div key={topic.name}>
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-sm font-semibold text-gray-700">
                    {topic.name}
                  </span>

                  <span className="text-xs text-gray-500">
                    {topic.total} problems
                  </span>
                </div>

                <div className="h-2 overflow-hidden rounded-full bg-gray-100">
                  <div
                    className="h-full rounded-full bg-gray-900 transition-all"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <p className="py-8 text-center text-sm text-gray-400">
          Topics will appear when problems are published.
        </p>
      )}
    </div>
  );
}