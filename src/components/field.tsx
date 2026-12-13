type FieldProps = {
  label: string;
  name: string;
  defaultValue?: string;
  error?: string;
  type?: string;
};

export function Field({
  label,
  name,
  defaultValue,
  error,
  type = "text",
}: FieldProps) {
  return (
    <label className="flex flex-col gap-1 text-sm font-medium">
      {label}
      <input
        name={name}
        defaultValue={defaultValue}
        type={type}
        className="rounded-md border px-3 py-2 font-normal"
      />
      {error && <span className="text-red-600">{error}</span>}
    </label>
  );
}
