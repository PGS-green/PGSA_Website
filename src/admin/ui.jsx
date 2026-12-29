export const Button = ({ kind = "primary", className = "", ...props }) => (
  <button
    type="button"
    className={
      "inline-flex items-center justify-center gap-2 min-h-[44px] px-5 text-sm rounded-[3px] transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed " +
      {
        primary: "bg-black text-white hover:bg-[#2b2b2b]",
        plain: "border border-black/30 bg-white hover:border-black",
        danger: "border border-[#a3271f] text-[#a3271f] bg-white hover:bg-[#a3271f] hover:text-white",
      }[kind] +
      ` ${className}`
    }
    {...props}
  />
);

export const IconButton = ({ label, className = "", ...props }) => (
  <button
    type="button"
    aria-label={label}
    title={label}
    className={`w-11 h-11 shrink-0 grid place-items-center rounded-[3px] border border-black/20 bg-white hover:border-black transition-colors disabled:opacity-30 disabled:cursor-not-allowed ${className}`}
    {...props}
  />
);

export const inputClass =
  "block w-full min-h-[44px] mt-1 px-3 py-2 text-base bg-white border border-black/30 rounded-[3px] focus:outline-none focus:border-black focus:ring-1 focus:ring-black";

export const Field = ({ label, hint, as: Tag = "input", ...props }) => (
  <label className="block text-sm">
    {label}
    {hint && <span className="block text-[var(--muted)]">{hint}</span>}
    <Tag className={inputClass} {...props} />
  </label>
);

export const Check = ({ label, ...props }) => (
  <label className="flex items-center gap-3 min-h-[44px] text-sm cursor-pointer w-fit">
    <input type="checkbox" className="w-5 h-5 accent-black" {...props} />
    {label}
  </label>
);

export const Badge = ({ on, children }) => (
  <span className={`text-xs px-2 py-1 rounded-[3px] ${on ? "bg-[#e3efe5] text-[#1f5130]" : "bg-[#ececec] text-[#444]"}`}>
    {children}
  </span>
);

export const EditorShell = ({ title, busy, error, onSubmit, onCancel, onDelete, children }) => (
  <form
    data-testid="editor"
    onSubmit={(e) => {
      e.preventDefault();
      onSubmit();
    }}
  >
    <h2 className="f-bodoni text-4xl">{title}</h2>
    <fieldset disabled={busy} className="mt-6 space-y-6 max-w-3xl min-w-0">
      {children}
      {error && (
        <p role="alert" className="text-sm text-[#a3271f]">
          {error}
        </p>
      )}
      <div className="flex flex-wrap gap-3 pt-5 border-t border-black/15">
        <Button type="submit">{busy ? "Saving…" : "Save"}</Button>
        <Button kind="plain" onClick={onCancel}>
          Cancel
        </Button>
        {onDelete && (
          <Button kind="danger" className="sm:ml-auto" onClick={onDelete}>
            Delete
          </Button>
        )}
      </div>
    </fieldset>
  </form>
);
