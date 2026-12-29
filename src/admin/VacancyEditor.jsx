import { deleteRow, insertRow, updateRow } from "./api";
import { nextOrder } from "./helpers";
import { Check, EditorShell, Field } from "./ui";
import { useEditor } from "./useEditor";

const blank = { position: "", location: "", type: "Full time", description: "", eligibility: [], status: "open" };

export default function VacancyEditor({ vacancy, vacancies, onClose, onSaved }) {
  const start = { ...blank, ...vacancy };
  const { form, set, bind, busy, error, run, cancel } = useEditor(
    { ...start, eligibility: start.eligibility.join("\n") },
    onClose
  );

  const save = () =>
    run(async () => {
      const row = {
        position: form.position.trim(),
        location: form.location.trim(),
        type: form.type.trim(),
        description: form.description.trim(),
        eligibility: form.eligibility.split("\n").map((l) => l.trim()).filter(Boolean),
        status: form.status,
      };
      if (vacancy) await updateRow("vacancies", vacancy.id, row);
      else await insertRow("vacancies", { ...row, sort_order: nextOrder(vacancies) });
      onSaved(`${row.position} saved.`);
    });

  const remove = () => {
    if (!window.confirm(`Delete ${vacancy.position}? This cannot be undone.`)) return;
    run(async () => {
      await deleteRow("vacancies", vacancy.id);
      onSaved(`${vacancy.position} deleted.`);
    });
  };

  return (
    <EditorShell
      title={vacancy ? `Edit ${vacancy.position}` : "New vacancy"}
      busy={busy}
      error={error}
      onSubmit={save}
      onCancel={cancel}
      onDelete={vacancy && remove}
    >
      <Field label="Position" required maxLength={120} {...bind("position")} />
      <div className="grid sm:grid-cols-2 gap-6">
        <Field label="Location" required maxLength={80} list="locations" {...bind("location")} />
        <datalist id="locations">
          <option value="Trichy" />
          <option value="Chennai" />
        </datalist>
        <Field label="Job type" maxLength={60} {...bind("type")} />
      </div>
      <Field label="Description" as="textarea" rows={4} maxLength={2000} {...bind("description")} />
      <Field label="Eligibility" hint="Put each requirement on its own line." as="textarea" rows={5} maxLength={2000} {...bind("eligibility")} />
      <Check
        label="Open for applications"
        checked={form.status === "open"}
        onChange={(e) => set("status", e.target.checked ? "open" : "closed")}
      />
    </EditorShell>
  );
}
