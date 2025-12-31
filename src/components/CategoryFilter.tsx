"use client";

type Props = {
  selected: string;
  onChange: (category: string) => void;
};

const categories = ["all", "Electronics", "Furniture"];

export default function CategoryFilter({
  selected,
  onChange,
}: Props) {
  return (
    <div className="flex gap-2 mb-6">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onChange(category)}
          className={`px-4 py-2 rounded border ${
            selected === category
              ? "bg-black text-white"
              : "bg-white"
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
