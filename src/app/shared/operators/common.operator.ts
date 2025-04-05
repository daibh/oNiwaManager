export function isDefined<T>(obj?: T): obj is NonNullable<T> {
  return obj !== undefined && obj !== null;
}

export function isNullOrEmpty<T>(obj?: T): boolean {
  return !isDefined(obj) || `${obj}`.trim() === '';
}

export function valueOfObject<T extends object>(enumType: T): string[] {
  return Object.values(enumType);
}

export function toNumber(obj: string | number, defaultValue?: number): number {
  if(isNullOrEmpty(obj))
    return defaultValue ?? 0;

  var number = Number(obj);

  if (Number.isNaN(number))
    return defaultValue ?? 0;

  return number;
}

function normalizeLineEndings(str: string): string {
  if (!str) {
    return str;
  }
  return str.replace(/\r\n|\r/g, '\n');
}