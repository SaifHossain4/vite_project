export default function TableBody({ linkData, removeLink }) {
    if (!linkData.length) {
      return (
        <tbody>
          <tr>
            <td
              colSpan={3}
              className="text-center text-sm text-slate-500 px-4 py-6"
            >
              No links yet. Add one below!
            </td>
          </tr>
        </tbody>
      );
    }
  
    const rows = linkData.map((row, index) => (
      <tr
        key={index}
        className="border-t border-slate-200 hover:bg-slate-50 transition-colors"
      >
        <td className="px-4 py-2 text-sm text-slate-800">{row.name}</td>
        <td className="px-4 py-2 text-sm">
          <a
            href={row.url}
            target="_blank"
            rel="noreferrer"
            className="text-blue-600 hover:underline break-all"
          >
            {row.url}
          </a>
        </td>
        <td className="px-4 py-2 text-right">
          <button
            type="button"
            onClick={() => removeLink(index)}
            className="text-xs px-3 py-1 rounded-full border border-red-200 text-red-600 hover:bg-red-50 active:scale-95"
          >
            Delete
          </button>
        </td>
      </tr>
    ));
  
    return <tbody>{rows}</tbody>;
  }
  