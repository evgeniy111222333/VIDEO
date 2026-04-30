import type { KidalRenderApi } from '../export/renderApi';

declare global {
  interface Window {
    kidalRenderApi?: KidalRenderApi;
  }
}

export {};
