import { renderHook, act } from "@testing-library/react";
import useForm from "../hooks/useForm";

const INITIAL = { name: "", email: "" };
const RULES = {
  name: { required: "Name is required", minLength: 2 },
  email: {
    required: "Email is required",
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    patternMessage: "Enter a valid email",
  },
};

describe("useForm", () => {
  it("initializes with provided values", () => {
    const { result } = renderHook(() => useForm(INITIAL, RULES));
    expect(result.current.values).toEqual(INITIAL);
    expect(result.current.errors).toEqual({});
    expect(result.current.touched).toEqual({});
  });

  it("updates value on handleChange", () => {
    const { result } = renderHook(() => useForm(INITIAL, RULES));
    act(() => {
      result.current.handleChange({ target: { name: "name", value: "Alice" } });
    });
    expect(result.current.values.name).toBe("Alice");
  });

  it("sets error on handleBlur for empty required field", () => {
    const { result } = renderHook(() => useForm(INITIAL, RULES));
    act(() => {
      result.current.handleBlur({ target: { name: "name", value: "" } });
    });
    expect(result.current.errors.name).toBe("Name is required");
    expect(result.current.touched.name).toBe(true);
  });

  it("validates all fields and returns false when invalid", () => {
    const { result } = renderHook(() => useForm(INITIAL, RULES));
    let valid;
    act(() => {
      valid = result.current.validateAll();
    });
    expect(valid).toBe(false);
    expect(result.current.errors.name).toBeTruthy();
    expect(result.current.errors.email).toBeTruthy();
  });

  it("returns true when all fields are valid", () => {
    const { result } = renderHook(() =>
      useForm({ name: "Alice", email: "alice@example.com" }, RULES)
    );
    let valid;
    act(() => {
      valid = result.current.validateAll();
    });
    expect(valid).toBe(true);
    expect(result.current.errors.name).toBeFalsy();
    expect(result.current.errors.email).toBeFalsy();
  });

  it("resets form to initial values", () => {
    const { result } = renderHook(() => useForm(INITIAL, RULES));
    act(() => {
      result.current.handleChange({ target: { name: "name", value: "Alice" } });
      result.current.reset();
    });
    expect(result.current.values).toEqual(INITIAL);
    expect(result.current.errors).toEqual({});
  });
});