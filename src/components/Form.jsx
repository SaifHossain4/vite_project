import { useState } from "react";

export default function Form({ onNewLink }) {
  const [name, setName] = useState("");
  const [url, setUrl] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim() || !url.trim()) return;

    onNewLink({
      name: name.trim(),
      url: url.trim(),
    });

    setName("");
    setUrl("");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-1">
        <label
          htmlFor="linkName"
          className="block text-xs font-semibold text-slate-600 uppercase tracking-wide"
        >
          Link Name
        </label>
        <input
          id="linkName"
          name="linkName"
          type="text"
          placeholder="e.g. React Docs"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        />
      </div>

      <div className="space-y-1">
        <label
          htmlFor="linkUrl"
          className="block text-xs font-semibold text-slate-600 uppercase tracking-wide"
        >
          Link URL
        </label>
        <input
          id="linkUrl"
          name="linkUrl"
          type="url"
          placeholder="https://example.com"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        />
      </div>

      <button
        type="submit"
        className="inline-flex items-center justify-center rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 active:scale-95 transition"
      >
        Add Link
      </button>
    </form>
  );
}
