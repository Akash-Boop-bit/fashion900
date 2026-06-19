"use client";

interface Color {
  name: string;
  hex: string;
}

interface ColorSwatchesProps {
  colors: Color[];
  selectedColor: Color;
  onChange: (color: Color) => void;
}

export default function ColorSwatches({ colors, selectedColor, onChange }: ColorSwatchesProps) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-[10px] uppercase tracking-widest2 font-body text-charcoal/60">
        Color: <span className="text-ink font-semibold">{selectedColor.name}</span>
      </span>
      <div className="flex gap-3 mt-1">
        {colors.map((color) => {
          const isActive = color.name === selectedColor.name;
          return (
            <button
              key={color.name}
              onClick={() => onChange(color)}
              className={`w-6 h-6 rounded-full border flex items-center justify-center focus:outline-none transition-all ${
                isActive ? "border-ink scale-110" : "border-line hover:border-charcoal"
              }`}
              title={color.name}
            >
              <span
                className="w-4.5 h-4.5 rounded-full"
                style={{ backgroundColor: color.hex }}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
