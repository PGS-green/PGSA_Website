import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Plus, X } from "lucide-react";
import { deleteRow, insertRow, removePhotos, updateRow, uploadPhoto } from "./api";
import { move, nextOrder, uniqueId } from "./helpers";
import { preparePhoto } from "./photo";
import { Button, Check, EditorShell, Field, IconButton, inputClass } from "./ui";
import { useEditor } from "./useEditor";

const NEW_FACTS = ["Location", "Type", "Floors", "Built-up area", "Status"];

const blank = {
  name: "",
  city: "",
  category: "",
  description: "",
  facts: NEW_FACTS.map((label) => [label, ""]),
  images: [],
  is_render: false,
  visible: true,
};

export default function ProjectEditor({ project, projects, onClose, onSaved }) {
  const { form, set, bind, busy, error, setError, run, cancel } = useEditor(
    {
      ...blank,
      ...project,
      // A photo is { src } once online, and { src, blob } until it is uploaded.
      images: (project?.images ?? []).map((src) => ({ src })),
    },
    onClose
  );
  const [preparing, setPreparing] = useState(false);
  const picker = useRef(null);
  const previews = useRef([]);
  useEffect(() => () => previews.current.forEach((src) => URL.revokeObjectURL(src)), []);

  const addPhotos = async (files) => {
    setPreparing(true);
    setError("");
    const failed = [];
    for (const file of files) {
      try {
        const photo = await preparePhoto(file);
        previews.current.push(photo.src);
        set("images", (list) => [...list, photo]);
      } catch (e) {
        failed.push(e.message);
      }
    }
    setError(failed.join(" "));
    setPreparing(false);
  };

  const save = () =>
    run(async () => {
      if (form.visible && !form.images.length)
        throw new Error("Add at least one photo, or untick Show on the website.");
      const id = project?.id ?? uniqueId(form.name, projects.map((p) => p.id));
      const uploaded = [];
      try {
        const images = [];
        for (const { src, blob } of form.images) {
          const url = blob ? await uploadPhoto(id, blob) : src;
          if (blob) uploaded.push(url);
          images.push(url);
        }
        const row = {
          name: form.name.trim(),
          city: form.city.trim(),
          category: form.category.trim(),
          description: form.description.trim(),
          facts: form.facts.map(([k, v]) => [k.trim(), v.trim()]).filter(([k, v]) => k && v),
          images,
          is_render: form.is_render,
          visible: form.visible,
        };
        if (project) await updateRow("projects", id, row);
        else await insertRow("projects", { ...row, id, sort_order: nextOrder(projects) });
        await removePhotos((project?.images ?? []).filter((src) => !images.includes(src)));
      } catch (e) {
        await removePhotos(uploaded);
        throw e;
      }
      onSaved(`${form.name.trim()} saved.`);
    });

  const remove = () => {
    if (!window.confirm(`Delete ${project.name} and its photos? This cannot be undone.`)) return;
    run(async () => {
      await deleteRow("projects", project.id);
      await removePhotos(project.images);
      onSaved(`${project.name} deleted.`);
    });
  };

  const setFact = (i, column, value) =>
    set("facts", (list) => list.map((f, n) => (n === i ? (column ? [f[0], value] : [value, f[1]]) : f)));

  return (
    <EditorShell
      title={project ? `Edit ${project.name}` : "New project"}
      busy={busy || preparing}
      error={error}
      onSubmit={save}
      onCancel={cancel}
      onDelete={project && remove}
    >
      <Field label="Project name" required maxLength={150} {...bind("name")} />
      <div className="grid sm:grid-cols-2 gap-6">
        <Field label="City" maxLength={80} {...bind("city")} />
        <Field label="Category" maxLength={80} list="categories" {...bind("category")} />
        <datalist id="categories">
          {[...new Set(projects.map((p) => p.category).filter(Boolean))].map((c) => (
            <option key={c} value={c} />
          ))}
        </datalist>
      </div>
      <Field label="Description" as="textarea" rows={3} maxLength={1000} {...bind("description")} />

      <div>
        <h3 className="text-sm">Photos</h3>
        <p className="text-sm text-[var(--muted)]">
          The first photo is the cover. Photos are made smaller and watermarked on this computer
          before they upload, so the originals stay private.
        </p>
        {form.images.length > 0 && (
          <ul data-testid="photos" className="mt-3 grid grid-cols-2 sm:grid-cols-3 gap-4">
            {form.images.map((photo, i) => (
              <li key={photo.src}>
                <img src={photo.src} alt={`Photo ${i + 1}`} className="w-full aspect-[3/2] object-cover bg-[#eee]" />
                <p className="mt-1 text-xs text-[var(--muted)]">{i === 0 ? "Cover" : `Photo ${i + 1}`}</p>
                <div className="mt-1 flex gap-1">
                  <IconButton label={`Move photo ${i + 1} earlier`} disabled={i === 0} onClick={() => set("images", (l) => move(l, i, -1))}>
                    <ArrowLeft size={16} />
                  </IconButton>
                  <IconButton label={`Move photo ${i + 1} later`} disabled={i === form.images.length - 1} onClick={() => set("images", (l) => move(l, i, 1))}>
                    <ArrowRight size={16} />
                  </IconButton>
                  <IconButton label={`Remove photo ${i + 1}`} onClick={() => set("images", (l) => l.filter((_, n) => n !== i))}>
                    <X size={16} />
                  </IconButton>
                </div>
              </li>
            ))}
          </ul>
        )}
        <input
          ref={picker}
          type="file"
          multiple
          accept="image/jpeg,image/png,image/webp"
          aria-label="Choose photos"
          className="hidden"
          onChange={(e) => {
            addPhotos([...e.target.files]);
            e.target.value = "";
          }}
        />
        <Button kind="plain" className="mt-4" onClick={() => picker.current.click()}>
          <Plus size={16} /> {preparing ? "Preparing photos…" : "Add photos"}
        </Button>
        <div className="mt-2">
          <Check
            label="These images are design renders"
            checked={form.is_render}
            onChange={(e) => set("is_render", e.target.checked)}
          />
        </div>
      </div>

      <div>
        <h3 className="text-sm">Project details</h3>
        <p className="text-sm text-[var(--muted)]">Rows left empty are not shown.</p>
        {form.facts.map(([label, value], i) => (
          <div key={i} className="mt-2 grid grid-cols-[1fr_auto] sm:grid-cols-[180px_1fr_auto] gap-2 items-end">
            <input aria-label={`Detail ${i + 1} label`} value={label} maxLength={60} onChange={(e) => setFact(i, 0, e.target.value)} className={`${inputClass} col-span-2 sm:col-span-1`} />
            <input aria-label={label || `Detail ${i + 1}`} value={value} maxLength={200} onChange={(e) => setFact(i, 1, e.target.value)} className={inputClass} />
            <IconButton label={`Remove ${label || "detail"}`} onClick={() => set("facts", (l) => l.filter((_, n) => n !== i))}>
              <X size={16} />
            </IconButton>
          </div>
        ))}
        <Button kind="plain" className="mt-3" onClick={() => set("facts", (l) => [...l, ["", ""]])}>
          <Plus size={16} /> Add detail
        </Button>
      </div>

      <Check label="Show on the website" checked={form.visible} onChange={(e) => set("visible", e.target.checked)} />
    </EditorShell>
  );
}
