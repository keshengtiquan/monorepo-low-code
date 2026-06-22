/**
 * kebab-case → PascalCase
 * @example 'a-button' → 'AButton', 'a-auto-complete' → 'AAutoComplete'
 */
export function kebabToPascalCase(str: string): string {
  return str
    .charAt(0)
    .toUpperCase()
    .concat(
      str
        .slice(1)
        .replace(/-([a-z])/g, (_: string, letter: string) =>
          letter.toUpperCase(),
        ),
    );
}

/**
 * 纯数字字符串 → number，否则原样返回
 * @example "100" → 100, "100%" → "100%", "calc(...)" → "calc(...)"
 */
export function tryParseNumber(val: string): string | number {
  if (/^\d+(\.\d+)?$/.test(val)) return Number(val);
  return val;
}

/**
 * 将事件名转为 Vue props 中的事件监听器名
 * @example 'click' → 'onClick', 'update:value' → 'onUpdate:value'
 */
export function eventToPropName(event: string): string {
  const colonIdx = event.indexOf(":");
  if (colonIdx !== -1) {
    const prefix = event.slice(0, colonIdx);
    const suffix = event.slice(colonIdx + 1);
    return "on" + prefix[0].toUpperCase() + prefix.slice(1) + ":" + suffix;
  }
  return "on" + event[0].toUpperCase() + event.slice(1);
}
