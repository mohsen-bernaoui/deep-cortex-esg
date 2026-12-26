import { Skeleton } from "@/components/ui/skeleton";

export default function RequestSkeleton() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Skeleton className="h-5 w-5 rounded-full" />
          <Skeleton className="h-6 w-40" />
        </div>
        <Skeleton className="h-4 w-32" />
      </div>

      <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
        <Skeleton className="h-5 w-40 mb-2" />
        <Skeleton className="h-4 w-full mb-2" />
        <Skeleton className="h-4 w-full mb-2" />
        <Skeleton className="h-4 w-3/4" />
      </div>

      <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
        <Skeleton className="h-5 w-64 mb-2" />
        <Skeleton className="h-4 w-full" />
      </div>
    </div>
  );
}
