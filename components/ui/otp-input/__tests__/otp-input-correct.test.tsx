import * as React from "react"
import { render, screen, fireEvent } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, it, expect, vi } from "vitest"
import { OTPInput } from "../otp-input"

const boxes = () => screen.getAllByRole<HTMLInputElement>("textbox")
const shown = () => boxes().map((b) => b.value || "_").join("")

// user-event refuses to type over a selected digit in a maxLength box; browsers replace it.
const allowTypingOver = () => boxes().forEach((b) => b.removeAttribute("maxlength"))

function Controlled({
  initial = "",
  onChange,
}: {
  initial?: string
  onChange?: (v: string) => void
}) {
  const [value, setValue] = React.useState(initial)
  return (
    <>
      <OTPInput
        value={value}
        onChange={(v) => {
          setValue(v)
          onChange?.(v)
        }}
      />
      <button onClick={() => setValue("")}>reset</button>
      <button onClick={() => setValue("706152")}>new code</button>
    </>
  )
}

/** Each case runs on a full 482931, with the parent holding the value and without one. */
const modes = [
  {
    mode: "controlled",
    renderFull: async (onChange: (v: string) => void) => {
      render(<Controlled initial="482931" onChange={onChange} />)
    },
  },
  {
    mode: "uncontrolled",
    renderFull: async (onChange: (v: string) => void) => {
      render(<OTPInput onChange={onChange} />)
      fireEvent.change(boxes()[0], { target: { value: "482931" } })
    },
  },
]

describe.each(modes)("correcting a full code ($mode)", ({ renderFull }) => {
  const setup = async () => {
    const user = userEvent.setup()
    const onChange = vi.fn<(v: string) => void>()
    await renderFull(onChange)
    allowTypingOver()
    onChange.mockClear()
    expect(shown()).toBe("482931")
    return { user, onChange }
  }

  it("moves on without onChange when a digit is retyped in its own box", async () => {
    const { user, onChange } = await setup()
    for (let i = 0; i < 6; i++) {
      await user.click(boxes()[i])
      await user.keyboard("482931"[i])
      expect(boxes()[Math.min(i + 1, 5)]).toHaveFocus()
    }
    expect(onChange).not.toHaveBeenCalled()
    expect(shown()).toBe("482931")
  })

  it("moves on when a keyboard sends only an input event, with no key", async () => {
    const { onChange } = await setup()
    boxes()[2].focus()
    fireEvent.input(boxes()[2])
    expect(boxes()[3]).toHaveFocus()
    expect(onChange).not.toHaveBeenCalled()
  })

  it("ends with the typed code, one key at a time from box 1", async () => {
    const { user, onChange } = await setup()
    await user.click(boxes()[0])
    await user.keyboard("482930")
    expect(shown()).toBe("482930")
    expect(onChange.mock.calls).toEqual([["482930"]])
  })

  it("ends with the typed code, emptying each box before typing in it", async () => {
    const { user, onChange } = await setup()
    for (let i = 0; i < 6; i++) {
      fireEvent.change(boxes()[i], { target: { value: "" } })
      expect(shown()[i]).toBe("_")
      await user.click(boxes()[i])
      await user.keyboard("482930"[i])
    }
    expect(shown()).toBe("482930")
    expect(onChange).toHaveBeenLastCalledWith("482930")
  })

  it("replaces the digit in the last box it has just filled", async () => {
    const { user } = await setup()
    await user.click(boxes()[5])
    await user.keyboard("578")
    expect(shown()).toBe("482938")
  })

  it("replaces the digit wherever the caret sits in box 1", async () => {
    const { user } = await setup()
    boxes()[0].focus()
    boxes()[0].setSelectionRange(0, 0)
    await user.keyboard("7")
    expect(shown()).toBe("782931")
  })

  it.each(["8", "Unidentified"])("selects the digit before the key %s is typed", async (key) => {
    await setup()
    boxes()[5].focus()
    boxes()[5].setSelectionRange(1, 1)
    fireEvent.keyDown(boxes()[5], { key })
    expect(boxes()[5].selectionStart).toBe(0)
    expect(boxes()[5].selectionEnd).toBe(1)
  })

  it("keeps the digit when a letter is typed over it", async () => {
    const { user, onChange } = await setup()
    await user.click(boxes()[2])
    await user.keyboard("x")
    expect(shown()).toBe("482931")
    expect(onChange).not.toHaveBeenCalled()
  })

  it.each(["{Backspace}", "{Delete}"])("%s empties only its own box", async (key) => {
    const { user, onChange } = await setup()
    await user.click(boxes()[2])
    boxes()[2].select()
    await user.keyboard(key)
    expect(shown()).toBe("48_931")
    expect(onChange.mock.calls).toEqual([["48931"]])
    expect(boxes()[2]).toHaveFocus()
    await user.keyboard("5")
    expect(shown()).toBe("485931")
    expect(onChange).toHaveBeenLastCalledWith("485931")
  })

  it("keeps two gaps", async () => {
    const { user, onChange } = await setup()
    await user.click(boxes()[1])
    await user.keyboard("{Backspace}")
    await user.click(boxes()[4])
    await user.keyboard("{Backspace}")
    expect(shown()).toBe("4_29_1")
    expect(onChange).toHaveBeenLastCalledWith("4291")
  })

  it("Backspace from the end empties every box in turn, then stops", async () => {
    const { user, onChange } = await setup()
    await user.click(boxes()[5])
    await user.keyboard("{Backspace>6/}")
    expect(shown()).toBe("______")
    expect(onChange.mock.calls.flat()).toEqual(["48293", "4829", "482", "48", "4", ""])
    expect(boxes()[0]).toHaveFocus()
    await user.keyboard("{Backspace}")
    expect(onChange).toHaveBeenCalledTimes(6)
  })

  it("Backspace from the middle leaves the digits after it", async () => {
    const { user } = await setup()
    await user.click(boxes()[3])
    await user.keyboard("{Backspace}{Backspace}")
    expect(shown()).toBe("48__31")
    expect(boxes()[2]).toHaveFocus()
    await user.keyboard("56")
    expect(shown()).toBe("485631")
  })

  it.each([false, true])("paste replaces the whole code (over a gap: %s)", async (gap) => {
    const { user, onChange } = await setup()
    await user.click(boxes()[2])
    if (gap) await user.keyboard("{Backspace}")
    await user.paste("482 930")
    expect(shown()).toBe("482930")
    expect(onChange).toHaveBeenLastCalledWith("482930")
  })

  it.each([false, true])("autofill into box 1 replaces the whole code (over a gap: %s)", async (gap) => {
    const { user, onChange } = await setup()
    if (gap) {
      await user.click(boxes()[2])
      await user.keyboard("{Backspace}")
    }
    fireEvent.change(boxes()[0], { target: { value: "482930" } })
    expect(shown()).toBe("482930")
    expect(onChange).toHaveBeenLastCalledWith("482930")
  })
})

describe("a parent that owns the value", () => {
  it.each([
    ["reset", "______"],
    ["new code", "706152"],
  ])("%s replaces a code with a gap", async (button, expected) => {
    const user = userEvent.setup()
    render(<Controlled initial="482931" />)
    await user.click(boxes()[2])
    await user.keyboard("{Backspace}")
    await user.click(screen.getByRole("button", { name: button }))
    expect(shown()).toBe(expected)
  })

  it("starts a typed code clean after a reset", async () => {
    const user = userEvent.setup()
    render(<Controlled initial="482931" />)
    await user.click(boxes()[2])
    await user.keyboard("{Backspace}")
    await user.click(screen.getByRole("button", { name: "reset" }))
    await user.click(boxes()[0])
    await user.keyboard("48931")
    expect(shown()).toBe("48931_")
  })

  it("that rejects a change keeps its code, and no old gap comes back later", async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    const { rerender } = render(<OTPInput value="482931" onChange={onChange} />)
    allowTypingOver()
    await user.click(boxes()[2])
    await user.keyboard("{Backspace}")
    expect(onChange).toHaveBeenLastCalledWith("48931")
    expect(shown()).toBe("482931")
    await user.keyboard("5")
    expect(onChange).toHaveBeenLastCalledWith("485931")
    expect(shown()).toBe("482931")

    await user.click(boxes()[2])
    await user.keyboard("{Backspace}")
    rerender(<OTPInput value="48931" onChange={onChange} />)
    expect(shown()).toBe("48931_")
  })
})
