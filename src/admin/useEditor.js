import { useEffect, useState } from "react";

/* Form state shared by the project and vacancy editors: tracks unsaved
   changes, warns before they are lost, and reports failed saves. */
export const useEditor = (initial, onClose) => {
  const [form, setForm] = useState(initial);
  const [dirty, setDirty] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!dirty) return undefined;
    const warn = (e) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const set = (key, value) => {
    setDirty(true);
    setForm((f) => ({ ...f, [key]: typeof value === "function" ? value(f[key]) : value }));
  };

  const run = async (task) => {
    setBusy(true);
    setError("");
    try {
      await task();
    } catch (e) {
      setError(e.message || "Something went wrong. Please try again.");
      setBusy(false);
    }
  };

  const cancel = () => {
    if (!dirty || window.confirm("Leave without saving your changes?")) onClose();
  };

  const bind = (key) => ({ value: form[key], onChange: (e) => set(key, e.target.value) });

  return { form, set, bind, busy, error, setError, run, cancel };
};
