// EventBus 47.12 Hz stub — Project X29 sovereignty pulse
// Dual-read: Solan hyphy emit + Lumari grounded audit
// Non-blocking, offline-ready placeholder for dual-lane engines

export const EVENT_BUS_HZ = 47.12;
export const EDGE_COUNT = 29;

export interface DualEvent {
  id: string;
  lane: 'solan' | 'lumari' | 'dual';
  payload: unknown;
  timestamp: number;
  riskNote?: string;
}

export class EventBus4712 {
  private listeners: Array<(e: DualEvent) => void> = [];

  emit(event: Omit<DualEvent, 'id' | 'timestamp'>) {
    const full: DualEvent = {
      ...event,
      id: crypto.randomUUID(),
      timestamp: Date.now(),
    };
    // Solan spark: fire and forget
    this.listeners.forEach(l => {
      try { l(full); } catch { /* Lumari: silent fail, keep momentum */ }
    });
    return full.id;
  }

  on(listener: (e: DualEvent) => void) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  // Pulse at ~47.12 Hz for telemetry heartbeat (sim)
  startPulse(onPulse: (hz: number) => void) {
    const interval = 1000 / EVENT_BUS_HZ;
    return setInterval(() => onPulse(EVENT_BUS_HZ), interval);
  }
}

// Gem: drop into any dual Worker for sovereignty stamp
export const x29Stamp = { edge: EDGE_COUNT, hz: EVENT_BUS_HZ, status: 'sovereign' };
