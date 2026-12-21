import { describe, expect, it } from "vitest";
import { noteDraftStatus } from "../index";

describe("noteDraftStatus", () => {
  it("lets a new note with text be saved", () => {
    expect(noteDraftStatus("Generics are neat", null, 2000)).toEqual({
      length: 17,
      tooLong: false,
      empty: false,
      unchanged: false,
      canSave: true,
    });
  });

  it("does not save an empty box when there is no note yet", () => {
    const status = noteDraftStatus("", null, 2000);
    expect(status.empty).toBe(true);
    expect(status.unchanged).toBe(true);
    expect(status.canSave).toBe(false);
  });

  it("treats whitespace only as empty", () => {
    const status = noteDraftStatus("   \n ", null, 2000);
    expect(status.empty).toBe(true);
    expect(status.unchanged).toBe(false);
    expect(status.canSave).toBe(false);
  });

  it("does not save text identical to the saved note", () => {
    const status = noteDraftStatus("same", "same", 2000);
    expect(status.unchanged).toBe(true);
    expect(status.canSave).toBe(false);
  });

  it("saves an edit to an existing note", () => {
    const status = noteDraftStatus("same, but more", "same", 2000);
    expect(status.unchanged).toBe(false);
    expect(status.canSave).toBe(true);
  });

  it("allows exactly the limit", () => {
    const status = noteDraftStatus("a".repeat(10), null, 10);
    expect(status.length).toBe(10);
    expect(status.tooLong).toBe(false);
    expect(status.canSave).toBe(true);
  });

  it("refuses one character over the limit", () => {
    const status = noteDraftStatus("a".repeat(11), null, 10);
    expect(status.length).toBe(11);
    expect(status.tooLong).toBe(true);
    expect(status.canSave).toBe(false);
  });
});
