<template>
    <ul :class="bemm('list')">
        <li
            v-for="(item,index) in processedItems"
            :key="`${item.type}-${index}`"
            :class="bemm('list-item', ['', itemSize(item)])"
            @mouseenter="handleMouseEnter(index)"
        >
            <template v-if="item.type == 'menu-item'">
                <button
                    :icon="item.icon"
                    :class="bemm('item', ['', item.selected ? 'selected' : '', 'normal', item.items?.length ? 'has-submenu' : ''])"
                    :variant="'ghost'"
                    :color="Color.FOREGROUND"
                    :href="getItemLink(item)"
                    @click="handleClick($event, item)"
                >
                    {{ item.label }}
                    <Icon
                        v-if="item.items?.length"
                        :name="submenuPositions[`submenu-${index}`] === 'left' ? 'chevron-left' : 'chevron-right'"
                    />
                </button>
                <div
                    v-if="item.items?.length"
                    :class="['panel', bemm('submenu'), bemm('submenu', [submenuPositions[`submenu-${index}`] || 'right'])]"
                >
                    <ContextMenuItems
                        :items="processMenuItems(item.items)"
                        :context-menu="contextMenu"
                    />
                </div>
            </template>
            <template v-if="item.type == 'row'">
                <div :class="bemm('row')">
                    <ContextMenuItems
                        :items="processMenuItems(item.items)"
                        :context-menu="contextMenu"
                    />
                </div>
            </template>
            <template v-if="item.type == 'icon-tile'">
                <a
                    :class="bemm('item', ['', 'icon-tile'])"
                    :href="getItemLink(item)"
                    @click="handleClick($event, item)"
                >
                    <Icon
                        v-if="item.icon"
                        :class="bemm('icon')"
                        :name="mapIcons(item.icon)"
                    />
                    <span
                        v-if="item.label"
                        :class="bemm('label')"
                    >
                        {{ item.label }}
                    </span>
                </a>
            </template>
            <template v-if="item.type == 'separator' && item.active" >
                <hr :class="bemm('separator')" />
            </template>
            <template v-if="item.type == 'header'">
                <div :class="bemm('header')">
                    <h5 v-if="item.label">{{ item.label }}</h5>
                </div>
            </template>
        </li>
    </ul>
</template>

<script lang="ts" setup>
import { useBemm } from 'bemm';
import { computed, ref, onMounted, nextTick, type PropType } from 'vue';
import type ContextPanel from './ContextPanel.vue';
import { Icon } from '../Icon';
import Button from '@/components/ui/Button/Button.vue';
import { Color } from '@/types';
import { ContextDefaultItem, ContextMenuItemDefault, type ContextMenuItem } from './ContextMenu.model';
import { processMenuItems } from './ContextMenu.utils';
import { mapIcons } from '@/utils';

const bemm = useBemm('context-menu-items');

// Track submenu positions
const submenuPositions = ref<Record<string, 'left' | 'right'>>({});

const props = defineProps({
    items: {
        type: Array as PropType<Required<ContextMenuItem>[]>,
        required: true,
    },
    contextMenu: {
        type: Object as PropType<InstanceType<typeof ContextPanel>>,
        required: true,
    },
});

const getItemLink = (item: ContextMenuItem) => {
    if (item.type == 'menu-item' && item.link) {
        return item.link;
    }
    return undefined;
};

const itemSize = (item: ContextMenuItem)=>{
    if(item.type === 'menu-item'){
        return `size-${item.size}`
    } return ''
}

const handleClick = (event: Event, item: ContextMenuItem) => {
    event.preventDefault();
    event.stopPropagation()

    if(item.type !== 'menu-item') return;

    if (item.items?.length) {
        return;
    }

    if (item.action) {
        item.action();
    }
    if (item.link) {
        // For Tiko, we'll use Vue Router navigation
        // navigateTo(item.link);
        window.location.href = item.link;
    }
    setTimeout(() => {
        props.contextMenu?.close();
    }, 100);
};
const isDefined = (value: any)=>typeof value !== undefined;

const processItems = (items: Partial<ContextMenuItem>[]):ContextMenuItem[]=>{
    return items.map((item)=>{
        if(!item.type || item.type == 'menu-item'){
            const castedItem = item as ContextDefaultItem;
            const items = processItems(castedItem.items || []);
            return {
                ...ContextMenuItemDefault,
                ...castedItem,
                items
            } as Required<ContextDefaultItem>
        }
        else if(item.type == 'separator'){
            return {
                type: 'separator',
                active: isDefined(item.active) ? item.active : true
            }
        }
        else if(item.type == 'header'){
            return {
                type: 'separator',
                label: isDefined(item.label) ? item.label : ''
            }
        }
        else if(item.type == 'icon-tile'){
            return {
                type: 'separator',
                label: isDefined(item.label) ? item.label : '',
                icon: isDefined(item.icon) ? item.icon : ''
            }
        }
        else if(item.type == 'row'){
            return {
                type: 'separator',
                row: isDefined(item.items) ? item.items : []
            }
        }
        else return item as Required<ContextMenuItem>;
    })
}
const processedItems = computed(()=>{
    return processItems(props.items);
})

// Function to calculate submenu position based on screen edge
const calculateSubmenuPosition = (element: HTMLElement): 'left' | 'right' => {
    const rect = element.getBoundingClientRect();
    const submenuWidth = 200; // Estimated submenu width in pixels
    const screenWidth = window.innerWidth;
    const spaceOnRight = screenWidth - rect.right;

    // If not enough space on the right for submenu, position on left
    return spaceOnRight < submenuWidth ? 'left' : 'right';
};

// Update submenu position for a specific item
const updateSubmenuPosition = (index: number) => {
    nextTick(() => {
        const listItems = document.querySelectorAll('.context-menu-items__list-item');
        const item = listItems[index] as HTMLElement;
        if (item) {
            const submenu = item.querySelector('.context-menu-items__submenu') as HTMLElement;
            if (submenu) {
                const position = calculateSubmenuPosition(item);
                submenuPositions.value[`submenu-${index}`] = position;
            }
        }
    });
};

// Handle mouse enter to calculate position
const handleMouseEnter = (index: number) => {
    updateSubmenuPosition(index);
};

</script>

<style lang="scss">
.context-menu-items {
    $b: &;
    &__list {
        list-style: none;
        margin: 0;
        padding: 0;
        position: relative;

        // Create the hover background using CSS anchor positioning
        &::before {
            content: '';
            position: absolute;
            background: color-mix(in srgb, var(--color-primary), transparent 95%);
            border-radius: var(--border-radius-s);
            transition: opacity 0.3s, top 0.3s, left 0.3s, width 0.3s, height 0.3s;
            transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
            opacity: 0;
            z-index: 0;
            pointer-events: none;

            // CSS Anchor Positioning
            position-anchor: --menu-item;
            top: anchor(top);
            left: anchor(left);
            right: anchor(right);
            bottom: anchor(bottom);
        }

        &:has(.button:hover)::before {
            opacity: 1;
        }
    }

    &__list-item {
        --button-width: 100%;
        --button-container-justify: flex-start;
        --button-border-radius: 4px;

        position: relative;
        z-index: 2;

        &:hover,
        &:has(>.context-menu-item__submenu:hover) {
            > .context-menu-items__submenu {
                transform: scale(1);
                pointer-events: all;
                opacity: 1;
            }
        }

        .button:hover {
            anchor-name: --menu-item;
        }
        &--size-small {
            font-size: 0.75em;
        }

        &--size-medium {
            font-size: 1em;
        }

        &--size-large {
            font-size: 1.25em;
        }
    }

    &--new-panel {
        .context-menu-items__submenu {
            display: block;
            opacity: 0;
            pointer-events: none;
            transform: scale(0.75);
            position: absolute;
            left: 100%;
            top: 0;
            transform-origin: left top;
            transition: all 0.1s;
        }
    }

    &__submenu {
        display: block;
        opacity: 0;
        pointer-events: none;
        transform: scale(0.75);
        position: absolute;
        left: calc(100% - var(--space));
        top: var(--space-s);
        transform-origin: left top;
        transition: all 0.1s;

        &--left {
            left: auto;
            right: calc(100% - var(--space));
            transform-origin: right top;
        }
    }

    &__separator {
        height: 1px;
        background-color:color-mix(in srgb, var(--color-foreground), transparent 90%);
        border: none;
        margin: 0.5em 0;
    }

    &__header {
        margin: var(--space-s);
        font-size: 0.75em;
        text-transform: uppercase;
        color: var(--color-primary);

        h5 {
            margin: 0;
            font-weight: 600;
        }
    }

    &__row {
        display: flex;
        gap: var(--space-s, 0.5rem);
        flex-direction: row;
        .context-menu-items__list {
            gap: var(--space-s, 0.5rem);
            display: flex;
            flex-direction: row;
        }
    }

    &__item {
        border-radius: var(--border-radius-s);
        position: relative;
        width: 100%;
        text-align: left;
        border:none;
        background-color: transparent;
        color: var(--color-foreground);
        padding: var(--space-xs) var(--space-s);
        min-width: 120px;
        font-size: 1em;
        background-color: color-mix(in srgb, var(--color-background), transparent 100%);
        width: 100%; display: flex; align-items: center; justify-content: space-between;

        &:hover {
            color: var(--color-primary);
            background-color: color-mix(in srgb, var(--color-background), transparent 50%);

            .icon{
                color: var(--color-primary);
            }
            --icon-fill: color-mix(in srgb, var(--color-primary), transparent 50%);
        }


        &--icon-tile {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            padding: var(--space-s, 0.5rem);
            gap: var(--space-s, 0.5rem);
            opacity: 0.66;
            text-decoration: none;

            &::before {
                content: '';
                width: 100%;
                height: 100%;
                border-radius: inherit;
                background-color: var(--color-accent, #e0e0e0);
                display: block;
                position: absolute;
                left: 50%;
                top: 50%;
                opacity: 0;
                transform: translate(-50%, -50%) scale(0.75);
                transition: all 0.3s ease;
            }

            &:hover {
                opacity: 1;
                &::before {
                    opacity: 1;
                    transform: translate(-50%, -50%) scale(1);
                }
            }

            .context-menu-items__label,
            .context-menu-items__icon {
                z-index: 2;
                position: relative;
            }

            .context-menu-items__label {
                font-size: 0.66em;
                text-align: center;
                width: 4em;
            }
            .context-menu-items__icon {
                font-size: 2em;
            }
        }

        // &--normal {
        //     &::before {
        //         content: '';
        //         width: 100%;
        //         height: 100%;
        //         border-radius: inherit;
        //         background-color: var(--color-accent, #e0e0e0);
        //         display: block;
        //         position: absolute;
        //         left: 50%;
        //         top: 50%;
        //         opacity: 0;
        //         transform: translate(-50%, -50%) scale(0.75);
        //         transition: all 0.3s ease;
        //     }

        //     &:hover {
        //         opacity: 1;
        //         &::before {
        //             opacity: 1;
        //             transform: translate(-50%, -50%) scale(1);
        //         }
        //     }
        // }
    }
}
</style>
