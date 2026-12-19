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

import { useEffect } from 'react';
import type { ComponentType, ReactNode } from 'react';
import type { Decorator } from '@storybook/react-vite';
import { action } from 'storybook/actions';
import { fn } from 'storybook/test';

// This file is imported by each component's stories, not by `.storybook/preview.tsx`: a change to the
// preview file makes Chromatic snapshot every story, while a change here only affects the stories that
// import it.

/**
 * Built-in DOM events the Actions panel logs for a component. They are listened for on the document in the
 * capture phase, so non-bubbling events (focus, blur, toggle) and events inside a shadow root are included.
 *
 * Events that fire continuously while the pointer moves are left out because they would bury every other
 * entry: `mousemove`, `mouseover`, `mouseout`, `pointermove`, `pointerover`, `pointerout`, `touchmove`,
 * `wheel`, `scroll`, `drag`, `dragover`, and the `transition*` and `animation*` events.
 */
export const LOGGED_DOM_EVENTS = [
  'click',
  'dblclick',
  'contextmenu',
  'mousedown',
  'mouseup',
  'pointerdown',
  'pointerup',
  'pointercancel',
  'touchstart',
  'touchend',
  'touchcancel',
  'keydown',
  'keyup',
  'focus',
  'blur',
  'beforeinput',
  'input',
  'change',
  'select',
  'submit',
  'reset',
  'invalid',
  'copy',
  'cut',
  'paste',
  'compositionstart',
  'compositionupdate',
  'compositionend',
  'dragstart',
  'dragenter',
  'dragleave',
  'dragend',
  'drop',
  'toggle',
  'load',
  'error',
] as const;

/** A short description of an element for the Actions panel, such as `button.buttonRoot`. */
const describeTarget = (target: EventTarget | undefined): string => {
  if (!(target instanceof Element)) return String(target);
  const id = target.id ? `#${target.id}` : '';
  const [firstClass] = target.classList;
  return `${target.tagName.toLowerCase()}${id}${firstClass ? `.${firstClass}` : ''}`;
};

/** What is logged for an event. The event object itself is large and cannot be serialized. */
const summarize = (event: Event) => {
  // The first entry of the composed path is the real target even inside a shadow root, where `target` is the host.
  const [origin] = event.composedPath();
  return {
    type: event.type,
    target: describeTarget(origin),
    ...(event instanceof KeyboardEvent && { key: event.key, code: event.code }),
    ...(event instanceof MouseEvent && { button: event.button, clientX: event.clientX, clientY: event.clientY }),
  };
};

const EventLogger = ({ children }: { children: ReactNode }) => {
  useEffect(() => {
    const removers = LOGGED_DOM_EVENTS.map((type) => {
      const log = action(type);
      const listener = (event: Event) => log(summarize(event));
      document.addEventListener(type, listener, true);
      return () => document.removeEventListener(type, listener, true);
    });
    return () => removers.forEach((remove) => remove());
  }, []);
  return <>{children}</>;
};

/**
 * Story decorator that logs the built-in DOM events of everything the story renders (keyboard, pointer,
 * focus, drag, clipboard, form events and so on) to the Actions panel. It adds no props and no markup, so it
 * cannot change how a component renders. Add it to a component's `meta.decorators`.
 */
export const withEventLogging: Decorator = (Story) => (
  <EventLogger>
    <Story />
  </EventLogger>
);

/**
 * Returns a logging `fn()` spy for each callback prop named, so a component's own events (`onCheckedChange`,
 * `onOpenChange`, `onValueChange`, and so on) show in the Actions panel. Spread it into `meta.args`.
 *
 * Name every callback the component declares or inherits from its Base UI primitive, except the React DOM
 * handlers (`onClick`, `onKeyDown`, ...): `withEventLogging` already logs those as DOM events. The names are
 * checked against the component's props, so a typo or a removed prop fails the typecheck.
 *
 * Leave out a callback whose presence changes what the component renders (a close button that only shows when
 * `onClose` is set); pass `fn()` for it in the story's own `args` instead.
 */
export const eventArgs = <P extends object>(
  _component: ComponentType<P>,
  ...names: Extract<keyof P, `on${string}`>[]
): Partial<P> => {
  const args: Record<string, unknown> = {};
  for (const name of names) args[name] = fn().mockName(name);
  return args as Partial<P>;
};
