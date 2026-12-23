# Karwińska Olimpiada (KKOL) - App Design Guidelines

Project-specific UI rules and Tailwind/CSS conventions for this repository. Pair with [DESIGN_PRINCIPLES.md](./DESIGN_PRINCIPLES.md) for general design rules.

## 1. Shared UI Components (Mandatory)
**Do not create raw HTML elements** (`<button>`, `<input>`, native `alert()` or `confirm()`) when a shared component exists. Always check `components/ui/` first to maintain DRY code and visual consistency:
- **Buttons:** `Button.tsx` (do not use raw `<button>`)
- **Confirmation Dialogs:** `ConfirmationPopup.tsx` (do not use native `confirm()`)
- **Modals / Popups:** `Modal.tsx`
- **Inputs:** `Input.tsx`
- **Selects:** `Select.tsx`
- **Cards:** `Card.tsx`

## 2. Popup / Modal Closing Rules
Every new or refactored popup/modal must support all three closing methods:
1. Close via a visible button (e.g. an "X" icon in the corner or a "Close" button).
2. Close by clicking outside the modal (on the backdrop).
3. Close by pressing the `Escape` key.

*(Using `Modal.tsx` handles these automatically.)*

## 3. Flat Design, Shadows & Borders
KKOL uses **flat design** — aim for visual minimalism without spatial depth or heavy outlines:
- Avoid deep shadows (`shadow-md`, `shadow-lg`, `shadow-xl`, etc.). Separate elements and containers with subtle background shade differences (`bg-bg-100` vs `bg-bg-200`).
- Use borders (`border`, `border-bg-300`, `border-bg-400`, `border-stroke`) only as a last resort when background separation is not enough or for form inputs.
- **CRITICAL — No opacity slashes on hex CSS variable colors:**
  - The default border color is globally configured to `var(--color-bg-300)` (`#222932` / `border-stroke`).
  - **Never** write opacity slash syntax on hex CSS variables (e.g. `border-bg-300/60`, `bg-bg-300/40`). Because CSS variables store hex strings, Tailwind's `rgb(var(--color) / opacity)` produces invalid CSS and browsers fall back `border-color` to white (`currentColor`).
  - Always use solid color tokens: `border-bg-300`, `border-bg-400`, or `border-stroke`.

## 4. Maximum Border Radius
- Do not use large radii (`rounded-lg`, `rounded-xl`, `rounded-2xl`, `rounded-3xl`) for general containers, cards, popups, or buttons.
- Maximum radius for interface blocks is **`rounded-md`**.
- `rounded-full` is allowed only where logically justified (e.g. player profile pictures).

## 5. Typography Override: No Monospace in General UI
Building on the general monospace rule in [DESIGN_PRINCIPLES.md](./DESIGN_PRINCIPLES.md), KKOL applies a stricter policy:
- **Do not use `font-mono`** for general UI elements — including scores, points, rankings, positions, usernames, **buttons**, **badges**, and status labels (e.g. `pkt`, `W trakcie`, `#1`, `@username`).
- Always use the default sans-serif font family across all UI components and dashboard cards.
- Monospace is reserved strictly for code blocks, CLI commands, or technical hashes/IDs when explicitly needed.
