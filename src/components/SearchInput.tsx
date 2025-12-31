"use client";

type Props = {
  value: string;
  onChange: (value: string) => void;
};

export default function SearchInput({
  value,
  onChange,
}: Props) {
  return (
    <input
      type="text"
      placeholder="Cari produk..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full mb-6 px-4 py-2 border rounded"
    />
  );
}
