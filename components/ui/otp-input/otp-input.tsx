"use client"

import * as React from "react"
import { cn } from "../../../lib/utils"
import styles from "./otp-input.module.css"

export interface OTPInputProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  length?: number
  value?: string
  /** The digits present, joined: with an empty box in the middle, the string is shorter than `length`. */
  onChange?: (value: string) => void
  disabled?: boolean
  autoFocus?: boolean
  /** Marks every cell invalid (`aria-invalid`) and draws the invalid edge. The digits are kept so they can be fixed. */
  invalid?: boolean
  /** Shown under the cells while `invalid`, in the error text colour, as a `role="alert"` live region (4.1.3). The component draws the message, so do not render a second error line. */
  errorMessage?: React.ReactNode
  /** Trailing content beside the cells: a working indicator (Spinner) or a resend action. */
  trailing?: React.ReactNode
}

const OTPInput = React.forwardRef<HTMLDivElement, OTPInputProps>(
  (
    {
      className,
      length = 6,
      value,
      onChange,
      disabled = false,
      autoFocus = false,
      invalid = false,
      errorMessage,
      trailing,
      ...props
    },
    ref
  ) => {
    const inputRefs = React.useRef<(HTMLInputElement | null)[]>([])
    const [internalValue, setInternalValue] = React.useState("")
    const isControlled = value !== undefined
    const currentValue = isControlled ? value : internalValue

    // Which box each digit sits in, "" for an empty one: a digit string cannot say where a gap is.
    // Dropped as soon as the value is no longer these digits (a reset, a new code, a rejected change).
    const [cells, setCells] = React.useState<string[]>([])
    const cellsMatch = cells.join("") === currentValue
    if (!cellsMatch && cells.length > 0) setCells([])

    const digits = (cellsMatch ? cells : currentValue.split("")).slice(0, length)

    const updateValue = (newCells: string[]) => {
      const cleaned = newCells.join("").replace(/\D/g, "").slice(0, length)
      setCells(newCells)
      if (!isControlled) {
        setInternalValue(cleaned)
      }
      onChange?.(cleaned)
    }

    const focusInput = (index: number) => {
      const clamped = Math.max(0, Math.min(index, length - 1))
      inputRefs.current[clamped]?.focus()
    }

    const handleInput = (index: number, char: string) => {
      const newDigits = [...digits]
      while (newDigits.length < length) newDigits.push("")
      if (newDigits[index] !== char) {
        newDigits[index] = char
        updateValue(newDigits)
      }
      if (char && index < length - 1) {
        focusInput(index + 1)
      }
    }

    const handleKeyDown = (
      index: number,
      e: React.KeyboardEvent<HTMLInputElement>
    ) => {
      if (e.key === "Backspace") {
        e.preventDefault()
        if (digits[index]) {
          handleInput(index, "")
        } else if (index > 0) {
          handleInput(index - 1, "")
          focusInput(index - 1)
        }
      } else if (e.key === "ArrowLeft" && index > 0) {
        e.preventDefault()
        focusInput(index - 1)
      } else if (e.key === "ArrowRight" && index < length - 1) {
        e.preventDefault()
        focusInput(index + 1)
      } else if (/^(\d|Unidentified)$/.test(e.key)) {
        // A digit always replaces the one in the box; Android keyboards send "Unidentified".
        e.currentTarget.select()
      }
    }

    const errorId = React.useId()
    const hasError = invalid && errorMessage != null && errorMessage !== ""

    const handleChange = (
      index: number,
      e: React.ChangeEvent<HTMLInputElement>
    ) => {
      // One-time-code autofill writes the whole code into the first cell.
      const all = e.target.value.replace(/\D/g, "")
      if (index === 0 && all.length > 1 && all.length >= length) {
        updateValue(all.slice(0, length).split(""))
        focusInput(Math.min(all.length, length - 1))
        return
      }
      const char = e.target.value.replace(/\D/g, "").slice(-1)
      if (char || e.target.value === "") {
        handleInput(index, char)
      }
    }

    // React fires no onChange when the typed digit equals the one it replaced.
    const handleNativeInput = (
      index: number,
      e: React.FormEvent<HTMLInputElement>
    ) => {
      if (digits[index] && e.currentTarget.value === digits[index]) {
        focusInput(index + 1)
      }
    }

    const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
      e.preventDefault()
      const pastedDigits = e.clipboardData
        .getData("text")
        .replace(/\D/g, "")
        .slice(0, length)
      if (pastedDigits) {
        updateValue(pastedDigits.split(""))
        focusInput(Math.min(pastedDigits.length, length - 1))
      }
    }

    const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
      e.target.select()
    }

    return (
      <div
        ref={ref}
        data-slot="otp-input"
        role="group"
        aria-label="Verification code"
        className={cn(styles.wrapper, className)}
        {...props}
      >
        <div className={styles.row}>
        {Array.from({ length }, (_, i) => (
          <input
            key={i}
            ref={(el) => {
              inputRefs.current[i] = el
            }}
            type="text"
            inputMode="numeric"
            pattern="[0-9]"
            maxLength={i === 0 ? length : 1}
            autoComplete={i === 0 ? "one-time-code" : "off"}
            aria-invalid={invalid || undefined}
            aria-describedby={hasError ? errorId : undefined}
            value={digits[i] ?? ""}
            onChange={(e) => handleChange(i, e)}
            onInput={(e) => handleNativeInput(i, e)}
            onKeyDown={(e) => handleKeyDown(i, e)}
            onPaste={handlePaste}
            onFocus={handleFocus}
            disabled={disabled}
            autoFocus={autoFocus && i === 0}
            aria-label={`Digit ${i + 1} of ${length}`}
            className={cn(
              styles.cell,
              digits[i] && styles.cellFilled
            )}
          />
        ))}
        {trailing != null && (
          <span data-slot="otp-input-trailing" className={styles.trailing}>
            {trailing}
          </span>
        )}
        </div>
        {hasError && (
          <span id={errorId} role="alert" className={styles.error}>
            {errorMessage}
          </span>
        )}
      </div>
    )
  }
)
OTPInput.displayName = "OTPInput"

export { OTPInput }
