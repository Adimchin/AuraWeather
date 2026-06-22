"use client";

export default function Error({
  error,
}: {
  error: Error
}) {
  return (
    <div className="flex flex-col items-center gap-4 p-6">
      <h2 className="text-xl font-semibold">
        Something went wrong
      </h2>

      <p className="text-sm text-gray-500">
        {error.message}
      </p>
    </div>
  );
}