import {
    ContextPanelPosition,
    type ContextPanelConfig,
    ContextPanelConfigDefault,
} from './ContextPanel.model';
import { type Size, Size as Sizes } from '../../../types';


export interface ContextDefaultItem {
    id: string;
    disabled: boolean;
    active: boolean;
    icon: string;
    label: string;
    link: string;
    selected: boolean,
    action: (() => void) | undefined;
    items: Partial<ContextMenuItem>[];
    size: Size;
    type: 'menu-item';
}

export type ContextMenuItem = {
    type: 'row'
    items: ContextMenuItem[]
} | {
    type: 'icon-tile'
    icon: string
    label: string
} | {
    type: 'separator'
    active?: boolean
} | {
    type: 'header'
    label: string
} | Partial<ContextDefaultItem>;

export const ContextMenuItemDefault: Required<ContextDefaultItem> = {
    id: '',
    disabled: false,
    active: true,
    icon: '',
    label: '',
    link: '',
    action: undefined,
    selected: false,
    items: [],
    size: Sizes.MEDIUM,
    type: 'menu-item',
} as Required<ContextDefaultItem>;

export const ContextMenuPosition = ContextPanelPosition;
export type ContextMenuPosition = (typeof ContextMenuPosition)[keyof typeof ContextMenuPosition];
export type ContextMenuConfig = ContextPanelConfig;
export const ContextMenuConfigDefault = ContextPanelConfigDefault;
