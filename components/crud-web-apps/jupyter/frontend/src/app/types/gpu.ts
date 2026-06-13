import { AffinityConfig } from "./affinity";

export interface GPUFlavor {
  limitsKey: string;
  uiName: string;
  nodeSelector?: Record<string, string>[];
  affinity?: AffinityConfig;
}

export interface GPU {
  flavor?: string;
  num?: string;
  flavors?: GPUFlavor[];
}
