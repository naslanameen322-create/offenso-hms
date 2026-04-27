function StatCard({ label, value, helper }) {
  return (
    <div className="card p-6">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">
        {label}
      </p>
      <p className="mt-3 text-4xl font-bold text-slate-950">{value || 0}</p>
      {helper ? <p className="mt-2 text-sm text-slate-500">{helper}</p> : null}
    </div>
  );
}

export default StatCard;
