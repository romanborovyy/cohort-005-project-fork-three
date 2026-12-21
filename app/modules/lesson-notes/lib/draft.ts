export type NoteDraftStatus = {
  length: number;
  tooLong: boolean;
  empty: boolean;
  unchanged: boolean;
  canSave: boolean;
};

export function describeDraft(
  draft: string,
  savedBody: string | null,
  maxLength: number
): NoteDraftStatus {
  const length = draft.length;
  const tooLong = length > maxLength;
  // The server trims before it validates, so a whitespace-only draft is empty.
  const empty = draft.trim().length === 0;
  const unchanged = draft === (savedBody ?? "");
  return {
    length,
    tooLong,
    empty,
    unchanged,
    canSave: !tooLong && !empty && !unchanged,
  };
}
