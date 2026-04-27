function EmptyState({ title, text }) {
  return (
    <div className="card px-6 py-12 text-center">
      <div className="mx-auto mb-4 h-14 w-14 rounded-2xl bg-blue-50" />
      <h3 className="text-lg font-bold text-slate-900">{title}</h3>
      {text ? <p className="mt-2 text-sm text-slate-500">{text}</p> : null}
    </div>
  );
}

export default EmptyState;
