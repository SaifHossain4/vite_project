export default function TableHeader() {
    return (
      <thead className="bg-slate-100 border-b border-slate-200">
        <tr>
          <th className="text-left text-xs font-semibold text-slate-600 px-4 py-2">
            Name
          </th>
          <th className="text-left text-xs font-semibold text-slate-600 px-4 py-2">
            URL
          </th>
          <th className="text-right text-xs font-semibold text-slate-600 px-4 py-2">
            Remove
          </th>
        </tr>
      </thead>
    );
  }
  