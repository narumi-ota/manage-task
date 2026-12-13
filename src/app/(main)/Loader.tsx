export default function Loader() {
  return (
    <div className="flex justify-center py-8">
      <div
        className="size-10 animate-spin rounded-full border-4 border-sky-100 border-t-sky-500"
        role="status"
        aria-label="読み込み中"
      />
    </div>
  );
}
