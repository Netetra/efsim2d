import { Input, InputGroup } from "@chakra-ui/react";
import { useState } from "react";

export interface Props {
  value: number;
  onChange: (next: number) => void;
  disabled?: boolean;
  field_name: string;
  unit?: string;
}

export function NumericField({
  value,
  onChange,
  disabled = false,
  field_name,
  unit,
}: Props) {
  const [focused, setFocused] = useState(false);
  const [draftText, setDraftText] = useState("");
  const isIncomplete = (s: string) =>
    s === "" || s === "-" || s === "." || s === "-.";
  const displayText = focused ? draftText : String(value);
  return (
    <InputGroup startAddon={field_name} endAddon={unit}>
      <Input
        value={displayText}
        type="number"
        disabled={disabled}
        onFocus={() => {
          setDraftText(String(value));
          setFocused(true);
        }}
        onChange={(e) => {
          const raw = e.target.value;
          setDraftText(raw);
          if (isIncomplete(raw)) return;
          const n = Number(raw);
          if (!Number.isFinite(n)) return;
          onChange(n);
        }}
        onBlur={() => {
          const n = isIncomplete(draftText) ? 0 : Number(draftText);
          setFocused(false); // これ以降の表示は value から導出される
          if (Number.isFinite(n)) {
            onChange(n);
          }
        }}
        css={{
          "&::-webkit-outer-spin-button, &::-webkit-inner-spin-button": {
            WebkitAppearance: "none",
            margin: 0,
          },
          MozAppearance: "textfield",
        }}
        onWheel={(e) => e.currentTarget.blur()}
        onKeyDown={(e) => {
          if (e.key === "ArrowUp" || e.key === "ArrowDown") {
            e.preventDefault();
          }
        }}
      />
    </InputGroup>
  );
}
