import { describe, it, expect } from 'vitest';
import { useEventBus } from '@/utils/eventBus';

describe('eventBus', () => {
  it('subscribes, emits, unsubscribes', () => {
    const bus = useEventBus();
    const payloads: any[] = [];
    const handler = (p?: any) => payloads.push(p);
    bus.on('ping', handler);
    bus.emit('ping', 1);
    bus.emit('ping', 2);
    expect(payloads).toEqual([1, 2]);
    bus.off('ping', handler);
    bus.emit('ping', 3);
    expect(payloads).toEqual([1, 2]);
  });
});

