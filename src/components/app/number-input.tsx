import { Input } from "@chakra-ui/react";
import { useEffect, useState } from "react";
export function NumberInput({
  value,
  onChange,
  disabled = false
}: {
  value: number;
  onChange: (next: number) => void;
  disabled?: boolean;
}) {
  const [draftText, setDraftText] = useState(String(value));
  useEffect(() => {
    const parsed = Number(draftText);
    if (
      draftText !== "" &&
      draftText !== "-" &&
      draftText !== "." &&
      draftText !== "-." &&
      !Number.isNaN(parsed) &&
      parsed !== value
    ) {
      setDraftText(String(value));
    } else if (draftText === "" && value !== 0) {
      setDraftText(String(value));
    }
  }, [value]);

  return (
    <Input
      value={draftText}
      type="number"
      step="any"
      disabled={disabled}
      onChange={(e) => {
        const raw = e.target.value;
        setDraftText(raw);
        if (raw === "" || raw === "-" || raw === "." || raw === "-.") {
          return;
        }
        const n = Number(raw);
        if (Number.isNaN(n) || !Number.isFinite(n)) {
          return;
        }
        onChange(n);
      }}
      onBlur={() => {
        if (draftText === "" || draftText === "-" || draftText === "." || draftText === "-.") {
          setDraftText("0");
          onChange(0);
        } else {
          const n = Number(draftText);
          if (!Number.isNaN(n) && Number.isFinite(n)) {
            setDraftText(String(n));
            onChange(n);
          } else {
            setDraftText(String(value));
          }
        }
      }}
    />
  );
}
