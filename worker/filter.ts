/** Best-effort contact masking, not a guarantee against deliberate evasion. */
export function maskContacts(text: string): string {
  return text
    .replace(/[\u200B-\u200D\uFEFF]/g, '')
    .replace(/\b(?:https?|hxxps?):\s*\/\s*\/[^\s<>]+|\bwww\s*\.\s*[^\s<>]+/giu, '[hidden]')
    .replace(/\b[a-z0-9._%+-]+\s*(?:@|\[at\]|\(at\))\s*[a-z0-9.-]+(?:\s*(?:\.|\[dot\]|\(dot\)|\bdot\b)\s*[a-z]{2,24})*/giu, '[hidden]')
    .replace(/(^|[^\p{L}\p{N}_])@[\p{L}\p{N}_.-]+/gu, '$1[hidden]')
    .replace(/\b(?:[a-z0-9](?:[a-z0-9-]{0,62}[a-z0-9])?\s*(?:\.|\[dot\]|\(dot\)|\bdot\b)\s*)+(?:com|in|net|org|co|io|me|app|dev|info|biz|xyz|online|site|tech|store|shop|live|link|ly|gl|be|gg|tv|ai|edu|gov|uk|us|au|ca|de|ru|top|cc|club|social|world)(?![a-z])(?:\/[^\s<>]*)?/giu, '[hidden]')
    .replace(/(?:\+?\d[\s().-]*){9,15}\d/gu, '[hidden]')
    .replace(/\b(instagram|insta|ig|snapchat|snap|telegram|tg|discord|twitter|facebook|fb|whatsapp|wa|signal|upi)\s*(?:(?:user(?:name)?|handle|id|number)\s*)?(?:is\s+|[:=]\s*)(?!\[hidden\])@?[a-z0-9_.+-]{2,64}/giu, '$1: [hidden]');
}
