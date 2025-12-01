import { useState } from "react";
import Table from "./Table";
import Form from "./Form";

export default function LinkContainer() {
  const [favLinks, setFavLinks] = useState([]);

  const handleAddLink = (newLink) => {
    if (!newLink.name.trim() || !newLink.url.trim()) return;
    setFavLinks((prev) => [...prev, newLink]);
  };

  const handleRemoveLink = (indexToRemove) => {
    setFavLinks((prev) => prev.filter((_, i) => i !== indexToRemove));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100">
      <div className="w-full max-w-3xl bg-white shadow-md rounded-xl p-6 space-y-6">
        <header className="space-y-2">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            FavLinks
          </h1>
          <p className="text-slate-600 text-sm">
            Add your favorite websites below. You can click them to open or
            remove them from the list.
          </p>
        </header>

        <section className="space-y-3">
          <h2 className="font-semibold text-slate-800">Saved Links</h2>
          <Table linkData={favLinks} removeLink={handleRemoveLink} />
        </section>

        <section className="space-y-3">
          <h2 className="font-semibold text-slate-800">Add a New Link</h2>
          <Form onNewLink={handleAddLink} />
        </section>
      </div>
    </div>
  );
}
