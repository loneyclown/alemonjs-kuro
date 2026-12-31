import { type RenderOptions } from 'jsxp';
import type { ComponentType } from 'react';
export declare function renderComponentIsHtmlToBuffer<P extends Record<string, unknown>>(component: ComponentType<P>, props: P, options?: RenderOptions): Promise<Buffer | false>;
