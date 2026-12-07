import { clone } from '../index';
import type { Refs } from '../ref';
import type { BunshinCloneOptions as Options } from '../types';
import { isObject } from '../utils';

type Array_ = unknown[];
type ReadonlyArray_ = ReadonlyArray<unknown>;

export function cloneArray(array: ReadonlyArray_, settings: Options, refs: Refs): Array_ {
  const result = isPrimitiveArray(array)
    ? array.slice() // Fast path: primitive array
    : array.map((v) => clone(v, settings, refs));
  refs.set(array, result); // [Refs]
  return result;
}

export function isPrimitiveArray(array: ReadonlyArray_): boolean {
  return array.every((v) => !isObject(v));
}
