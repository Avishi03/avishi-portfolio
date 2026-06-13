export function renderInline(text: string): string {
  return text
    .replace(/\*\*(.+?)\*\*/g, '<strong class="text-text font-semibold">$1</strong>')
    .replace(/\*(.+?)\*/g, '<em class="text-text-dim italic">$1</em>')
    .replace(/\n/g, "<br/>");
}
