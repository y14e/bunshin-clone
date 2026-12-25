import { clone } from '../index';
import type { Refs } from '../ref';
import type { BunshinCloneOptions as Options } from '../types';
import { isObject } from '../utils';

type Array_ = unknown[];
type ReadonlyArray_ = ReadonlyArray<unknown>;

export function cloneArray(array: ReadonlyArray_, settings: Options, refs: Refs): Array_ {
  // Fast path: primitive array
  if (isPrimitiveArray(array)) {
    const result = array.slice();
    refs.set(array, result); // [Refs]
    return result;
  }

  let result: Array_ = new Array(array.length);
  refs.set(array, result); // [Refs]
  result = array.map((v) => clone(v, settings, refs));
  return result;
}

export function isPrimitiveArray(array: ReadonlyArray_): boolean {
  return array.every((v) => !isObject(v));
}
