export function isDefined<T>(obj?: T): obj is NonNullable<T> {
  return obj !== undefined && obj !== null;
}

export function isNullOrEmpty<T>(obj?: T): boolean {
  return !isDefined(obj) || (obj as string).trim() === '';
}

export function valueOfObject<T extends object>(enumType: T): string[] {
  return Object.values(enumType);
}