export default function CategoryNavigationSkeleton() {
  return (
    <div className="flex gap-1.5 py-1">
      {[64, 84, 96, 120, 88, 104].map((width, index) => (
        <div
          key={index}
          className="skeleton h-9 rounded-full"
          style={{ width }}
        />
      ))}
    </div>
  );
}
