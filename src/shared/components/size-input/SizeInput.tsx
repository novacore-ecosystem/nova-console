"use client";

import { Button, Input, Select } from "@novacore-ecosystem/frontend-next-shadcn";

import { formatBytes, SIZE_UNITS, type SizeUnit } from "./size-input.utils";
import { useSizeInput } from "./useSizeInput";

interface SizeInputProps {
  id: string;
  value: number | null;
  onChange: (bytes: number | null) => void;
  /** Common sizes offered as one-click choices, in bytes */
  presets?: number[];
  disabled?: boolean;
}

const UNIT_OPTIONS = Object.keys(SIZE_UNITS).map(unit => ({
  value: unit,
  label: unit,
}));

/** A size typed in the unit that suits it, reported in bytes */
export function SizeInput({ id, value, onChange, presets, disabled }: SizeInputProps) {
  const { text, unit, onTextChange, onUnitChange } = useSizeInput(value, onChange);

  return (
    <div className="grid gap-2">
      <div className="flex gap-2">
        <Input
          id={id}
          type="number"
          min={0}
          step="any"
          className="flex-1"
          value={text}
          disabled={disabled}
          onChange={event => onTextChange(event.target.value)}
        />
        <div className="w-24 shrink-0">
          <Select
            value={unit}
            disabled={disabled}
            onValueChange={next => onUnitChange(next as SizeUnit)}
            options={UNIT_OPTIONS}
          />
        </div>
      </div>
      {presets && !disabled ? (
        <div className="flex flex-wrap gap-2">
          {presets.map(bytes => (
            <Button
              key={bytes}
              type="button"
              size="sm"
              variant={bytes === value ? "primary" : "outline"}
              onClick={() => onChange(bytes)}
            >
              {formatBytes(bytes).replace(".0 ", " ")}
            </Button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
