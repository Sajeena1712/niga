import React from "react";

type Props = { title: string; icon?: string };

export default function BubbleCard({ title, icon }: Props) {
  return (
    <div className="glass-card flex items-center gap-3 px-4 py-3 rounded-lg shadow-sm">
      <div className="text-2xl">{icon ?? "🍽️"}</div>
      <div>
        <div className="font-semibold text-gray-900">{title}</div>
        <div className="text-sm text-gray-600">Fresh • Healthy • Home-style</div>
      </div>
    </div>
  );
}