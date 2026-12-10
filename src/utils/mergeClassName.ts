/* ======================================================================== *
 * Copyright 2026 HCL America Inc.                                          *
 * Licensed under the Apache License, Version 2.0 (the "License");          *
 * you may not use this file except in compliance with the License.         *
 * You may obtain a copy of the License at                                  *
 *                                                                          *
 * http://www.apache.org/licenses/LICENSE-2.0                               *
 *                                                                          *
 * Unless required by applicable law or agreed to in writing, software      *
 * distributed under the License is distributed on an "AS IS" BASIS,        *
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied. *
 * See the License for the specific language governing permissions and      *
 * limitations under the License.                                           *
 * ======================================================================== */

import { cn } from './cn';

/**
 * Adds a component's own class to a Base UI `className`, which is either a string or a function of
 * the component state.
 *
 * @param base - The component's own class name.
 * @param className - The `className` the consumer passed, in either form.
 * @returns A string when `className` is a string or missing, otherwise a function that merges
 * `base` into the string the consumer's function returns.
 */
export const mergeClassName = <State>(
  base: string,
  className: string | ((state: State) => string | undefined) | undefined,
): string | ((state: State) => string) =>
  typeof className === 'function'
    ? (state: State) => cn(base, className(state))
    : cn(base, className);
