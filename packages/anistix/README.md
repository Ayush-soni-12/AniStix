# anistix

Animated Y2K anime stickers for React UI.

## Install

```bash
npm install anistix
# or
pnpm add anistix
```

## Usage

```tsx
import { NekoWave, NekoCoding } from "anistix";

export function Example() {
  return (
    <div style={{ display: "flex", gap: 16 }}>
      <NekoWave size={120} trigger="loop" />
      <NekoCoding size={120} trigger="hover" />
    </div>
  );
}
```
