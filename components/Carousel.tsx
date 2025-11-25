import React from "react";

type Props = { items?: string[] };

export default function Carousel({ items = [] }: Props) {
  return (
    <div className="flex gap-4 overflow-x-auto py-4">
      {items.map((it) => (
        <div key={it} className="min-w-[200px] bg-white rounded-lg p-4 shadow-sm">
          <div className="font-semibold text-green-700">{it}</div>
          <div className="text-sm text-gray-600">Try our fresh batch</div>
        </div>
      ))}
    </div>
  );
}