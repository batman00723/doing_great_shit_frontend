/**
 * Find and replace in the text of a report. Only text is touched, never tags or
 * attributes, so a search for "table" or "a(b" cannot damage the document.
 */
const MARK = "mark[data-find]";

export function clearMarks(root: HTMLElement) {
  root.querySelectorAll(MARK).forEach((mark) => mark.replaceWith(...mark.childNodes));
  root.normalize();
}

function matches(text: string, word: string) {
  const at: number[] = [];
  const lower = text.toLowerCase();
  const find = word.toLowerCase();
  // Lower case can change the length of a few letters; then the positions would not fit.
  if (lower.length !== text.length) return at;
  for (let i = lower.indexOf(find); i !== -1; i = lower.indexOf(find, i + find.length)) at.push(i);
  return at;
}

function textNodes(root: HTMLElement) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const nodes: Text[] = [];
  while (walker.nextNode()) nodes.push(walker.currentNode as Text);
  return nodes;
}

/** Marks every match and returns how many there are. */
export function markAll(root: HTMLElement, word: string) {
  clearMarks(root);
  let count = 0;
  for (const node of textNodes(root)) {
    for (const start of matches(node.data, word).reverse()) {
      const hit = node.splitText(start);
      hit.splitText(word.length);
      const mark = document.createElement("mark");
      mark.dataset.find = "";
      hit.replaceWith(mark);
      mark.append(hit);
      count++;
    }
  }
  root.querySelector(MARK)?.scrollIntoView({ block: "center", behavior: "smooth" });
  return count;
}

/** Replaces every match and returns how many there were. */
export function replaceAll(root: HTMLElement, word: string, by: string) {
  clearMarks(root);
  let count = 0;
  for (const node of textNodes(root)) {
    for (const start of matches(node.data, word).reverse()) {
      node.replaceData(start, word.length, by);
      count++;
    }
  }
  return count;
}

/** The report as it is saved, without the marks of a search. */
export function cleanHtml(root: HTMLElement) {
  clearMarks(root);
  return root.innerHTML;
}
