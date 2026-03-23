export const NumberInput = ({
  label,
  value,
  onChange,
}: {
  label?: string;
  value: number | null;
  onChange: (value: number | null) => void;
}) => (
  <div className="flex flex-col gap-1">
    {label && (
      <label className="text-sm font-medium text-gray-800">{label}</label>
    )}

    <div className="flex items-center w-full rounded-md border border-gray-300 bg-white focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500 transition">
      <input
        type="number"
        value={value ?? ""}
        onChange={(e) =>
          onChange(e.target.value === "" ? null : Number(e.target.value))
        }
        className="flex-1 px-3 py-2 text-sm text-gray-800 bg-transparent outline-none placeholder:text-gray-400"
        placeholder="0"
      />
    </div>
  </div>
);
