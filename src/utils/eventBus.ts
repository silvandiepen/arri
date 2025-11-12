// Very small event bus used by Popup
type Handler = (payload?: any) => void

class EventBus {
  private listeners = new Map<string, Set<Handler>>()
  on(event: string, handler: Handler){
    if(!this.listeners.has(event)) this.listeners.set(event, new Set())
    this.listeners.get(event)!.add(handler)
  }
  off(event: string, handler: Handler){
    this.listeners.get(event)?.delete(handler)
  }
  emit(event: string, payload?: any){
    this.listeners.get(event)?.forEach(fn=>fn(payload))
  }
}

const bus = new EventBus()
export const useEventBus = () => bus

