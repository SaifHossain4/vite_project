import TableHeader from "./TableHeader";
import TableBody from "./TableBody";

export default function Table({ linkData, removeLink }) {
  return (
    <div className="overflow-x-auto border border-slate-200 rounded-lg">
      <table className="min-w-full border-collapse">
        <TableHeader />
        <TableBody linkData={linkData} removeLink={removeLink} />
      </table>
    </div>
  );
}
