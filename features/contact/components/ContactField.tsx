interface ContactFieldProps {
  id: string;
  name: string;
  label: string;
  placeholder: string;
  type?: "text" | "email" | "tel";
  required?: boolean;
  optionalNote?: string;
  multiline?: boolean;
  rows?: number;
}

const INPUT_CLASS =
  "w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 transition-colors focus:border-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-600/15 dark:border-dark-border dark:bg-dark-card/40 dark:text-white dark:placeholder:text-gray-500 dark:focus:border-primary-400 dark:focus:ring-primary-400/20";

export default function ContactField({
  id,
  name,
  label,
  placeholder,
  type = "text",
  required = false,
  optionalNote,
  multiline = false,
  rows = 5,
}: ContactFieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={id}
        className="flex items-center gap-1.5 text-sm font-medium text-gray-700 dark:text-gray-300"
      >
        <span>{label}</span>
        {optionalNote && (
          <span className="text-xs font-normal text-gray-400 dark:text-gray-500">
            ({optionalNote})
          </span>
        )}
      </label>

      {multiline && (
        <textarea
          id={id}
          name={name}
          placeholder={placeholder}
          rows={rows}
          required={required}
          className={`${INPUT_CLASS} resize-y min-h-[120px]`}
        />
      )}

      {!multiline && (
        <input
          id={id}
          type={type}
          name={name}
          placeholder={placeholder}
          required={required}
          className={INPUT_CLASS}
        />
      )}
    </div>
  );
}
