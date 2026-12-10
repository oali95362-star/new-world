export type ProviderAuthMode = "anonymous" | "anonymous-token";

export interface ProviderDefinition {
  id: string;
  name: string;
  baseUrl: string;
  modelsUrl: string;
  authMode: ProviderAuthMode;
  freeAccess: true;
  protocol: "openai-compatible";
  limits: string[];
  notes: string[];
  docsUrl: string;
}

export const providerRegistry: ProviderDefinition[] = [
  {
    id: "ovhcloud-anonymous",
    name: "OVHcloud AI Endpoints (anonymous)",
    baseUrl: "https://oai.endpoints.kepler.ai.cloud.ovh.net/v1",
    modelsUrl: "https://catalog.endpoints.ai.ovh.net/rest/v1/models_v2",
    authMode: "anonymous",
    freeAccess: true,
    protocol: "openai-compatible",
    limits: [
      "Documented anonymous limit: 2 requests per minute, per IP and per model.",
      "Availability and model pricing vary; only use models explicitly marked free."
    ],
    notes: [
      "Official documentation describes anonymous inference without an API access key.",
      "Do not assume every catalog model is free.",
      "The provider may change its catalog, limits, or anonymous access policy."
    ],
    docsUrl: "https://docs.ovhcloud.com/en/guides/public-cloud/ai-machine-learning/ai-endpoints-getting-started"
  },
  {
    id: "ai-horde-anonymous",
    name: "AI Horde (anonymous)",
    baseUrl: "https://oai.aihorde.net/v1",
    modelsUrl: "https://oai.aihorde.net/v1/models",
    authMode: "anonymous-token",
    freeAccess: true,
    protocol: "openai-compatible",
    limits: [
      "Anonymous requests receive the lowest queue priority.",
      "Anonymous use may be restricted during high load.",
      "Completion time is variable because inference runs on volunteer workers."
    ],
    notes: [
      "No registration is required; the official service documents the public anonymous token.",
      "A registered account has better queue priority.",
      "Do not send private source code, credentials, or confidential prompts to this public community service."
    ],
    docsUrl: "https://github.com/Haidra-Org/AI-Horde#anonymous-usage"
  }
];

export function getPublicProviderRegistry(): ProviderDefinition[] {
  return providerRegistry.map((provider) => ({ ...provider }));
}
