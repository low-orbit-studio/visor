---
"@loworbitstudio/visor": patch
---

VI-869: `OTPInput` lets a full code be corrected. Retyping the digit a box already holds moves to the next box without calling `onChange`, and clearing a box leaves the other digits where they are. While a box is empty, `onChange` still emits the digits present, joined.
