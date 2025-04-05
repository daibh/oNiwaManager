import { IOption } from "./control.model";

export function enumToOptions<T extends Record<string, string | number>>(enumObj: T): IOption<T[keyof T] extends number ? number : string>[] {
  return Object.entries(enumObj)
    .filter(([key]) => isNaN(Number(key))) // Ignore reverse-mapped numeric keys
    .map(([label, value]) => ({ label, value: value as T[keyof T] extends number ? number : string })); // Explicitly cast value
}