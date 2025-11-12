import { ContextMenuItemDefault, type ContextMenuItem } from './ContextMenu.model';

export const processMenuItems = (items: Partial<ContextMenuItem>[]): Required<ContextMenuItem>[] => {
    return items
        .map((item) => {
            const newItem = { ...ContextMenuItemDefault, ...item } as Required<ContextMenuItem>;
            if ('items' in newItem && newItem.items && newItem.items.length > 0) {
                (newItem as any).items = processMenuItems(newItem.items);
            }
            return newItem;
         })
        .filter((item) => {
            // Only check disabled and active if these properties exist
            if ('disabled' in item && 'active' in item) {
                return !item.disabled && item.active;
            }
            if ('active' in item) {
                return item.active;
            }
            return true;
        });
};
