/// <reference types="vite/client" />

type PulseRunResponse = {
  ok?: boolean;
  status?: number;
  body?: unknown;
  headers?: Record<string, string>;
};

interface VibecodrBridge {
  runPulse: (pulseId: string, payload: unknown) => Promise<PulseRunResponse>;
  ready?: (meta?: unknown) => void;
  log?: (level: string, message: string, extra?: unknown) => void;
  stats?: (data: unknown) => void;
}

declare global {
  interface Window {
    vibecodrBridge?: VibecodrBridge;
  }
}
