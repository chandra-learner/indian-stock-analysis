export default function Loader({ text = 'Loading…' }: { text?: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-24 gap-4 text-gray-400 dark:text-gray-600">
      <div className="w-10 h-10 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
      <p className="text-sm">{text}</p>
    </div>
  )
}

export function SkeletonRow() {
  return (
    <div className="flex items-center gap-4 px-4 py-3 animate-pulse">
      <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded w-20" />
      <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded flex-1" />
      <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded w-16" />
      <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded w-16" />
      <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded w-16" />
    </div>
  )
}
