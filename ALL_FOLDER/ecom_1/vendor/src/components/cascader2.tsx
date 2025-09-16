"use client";
import { useMemo, useState } from "react";

type Category = {
  id: string;
  name: string;
  children?: Category[];
};

export default function CategorySelector({
  data,
  onChange,
}: {
  data: Category[];
  onChange: (categoryId: string, fullPath: Category[]) => void;
}) {
  const [path, setPath] = useState<Category[]>([]);
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");

  const allPaths = useMemo(() => flattenCategories(data), [data]);

  const filteredPaths = useMemo(() => {
    if (!search) return [];
    return allPaths.filter((path) =>
      path.some((cat) => cat.name.toLowerCase().includes(search.toLowerCase()))
    );
  }, [search, allPaths]);

  const handleSelect = (category: Category, level: number) => {
    const newPath = [...path.slice(0, level), category];
    setPath(newPath);
    if (!category.children) {
      setOpen(false);
      onChange(category.id, newPath); // 🔁 last ID + full path
    }
  };

  const reset = () => {
    setPath([]);
    setSearch("");
    onChange("", []);
  };

  const handleSelectPath = (selected: Category[]) => {
    setPath(selected);
    setOpen(false);
    const last = selected[selected.length - 1];
    onChange(last.id, selected); // 🔁 last ID + full path
  };

  return (
    <div className="relative w-full max-w-sm">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full border px-4 py-2 rounded text-left bg-white"
      >
        {path.length > 0
          ? path.map((p) => p.name).join(" > ")
          : "Select category"}
      </button>

      {open && (
        <div className="absolute z-50 mt-1 w-full border bg-white rounded shadow max-h-80 overflow-auto">
          <input
            type="text"
            placeholder="Search category..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full px-3 py-2 border-b outline-none"
          />

          {/* 🔍 Search results */}
          {search ? (
            <div className="max-h-64 overflow-y-auto">
              {filteredPaths.length === 0 && (
                <p className="p-3 text-sm text-gray-500">No results found</p>
              )}
              {filteredPaths.map((p, idx) => (
                <div
                  key={idx}
                  className="px-4 py-2 cursor-pointer hover:bg-gray-100 text-sm"
                  onClick={() => handleSelectPath(p)}
                >
                  {p.map((c) => c.name).join(" > ")}
                </div>
              ))}
            </div>
          ) : (
            <div className="flex">
              {Array.from({ length: path.length + 1 }).map((_, level) => {
                const items =
                  level === 0 ? data : path[level - 1]?.children ?? [];
                return (
                  <div
                    key={level}
                    className="min-w-[160px] border-r max-h-64 overflow-y-auto"
                  >
                    {items.map((cat) => (
                      <div
                        key={cat.id}
                        className={`px-4 py-2 cursor-pointer hover:bg-gray-100 ${
                          path[level]?.id === cat.id
                            ? "bg-gray-100 font-semibold"
                            : ""
                        }`}
                        onClick={() => handleSelect(cat, level)}
                      >
                        {cat.name}
                      </div>
                    ))}
                  </div>
                );
              })}
            </div>
          )}

          <div className="flex justify-between px-3 py-2 border-t text-sm text-gray-600">
            <button onClick={reset} type="button" className="hover:underline">
              Clear
            </button>
            <button
              onClick={() => setOpen(false)}
              type="button"
              className="hover:underline"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// 🔁 Helper
function flattenCategories(
  data: Category[],
  parentPath: Category[] = []
): Category[][] {
  return data.flatMap((cat) => {
    const currentPath = [...parentPath, cat];
    if (cat.children && cat.children.length > 0) {
      return flattenCategories(cat.children, currentPath);
    }
    return [currentPath];
  });
}
