export default function outputExcerpt(text, limit) {
  return text.length > limit ? `${text.slice(0, limit)}\n...[output truncated]` : text;
}
