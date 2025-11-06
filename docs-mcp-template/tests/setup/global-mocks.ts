// tests/setup/global-mocks.ts
// Keep test duplication low with global mocks and helpers.
import { vi } from "vitest";

// Example: stub out expensive operations (fs, child_process) when needed.
// You can extend this with per-project mocks.
vi.stubGlobal("console", {
  ...console,
  // Silence noisy logs in tests; keep warnings/errors.
  log: vi.fn(),
  info: vi.fn(),
});
