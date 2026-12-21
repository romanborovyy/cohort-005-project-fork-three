import { describeDraft, type NoteDraftStatus } from "./lib/draft";

export type { NoteDraftStatus };

/**
 * What the note editor should show for the text in its box: how long it is
 * against the limit, and whether Save can do anything useful.
 */
export function noteDraftStatus(
  draft: string,
  savedBody: string | null,
  maxLength: number
): NoteDraftStatus {
  return describeDraft(draft, savedBody, maxLength);
}
