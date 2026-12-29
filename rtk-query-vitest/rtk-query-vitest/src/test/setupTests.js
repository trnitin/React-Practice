// Runs before every test file (configured in vite.config.js -> test.setupFiles).
// 1) adds jest-dom matchers like toBeInTheDocument() (works with Vitest too)
import "@testing-library/jest-dom";
// 2) jsdom has no fetch/Headers/Request/Response — this polyfill provides them,
//    so RTK Query's fetchBaseQuery can run. Tests still mock the actual response.
import "whatwg-fetch";
