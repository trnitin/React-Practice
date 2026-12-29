// Runs before every test file.
// 1) adds jest-dom matchers like toBeInTheDocument()
import "@testing-library/jest-dom";
// 2) jsdom has no fetch/Headers/Request/Response — this polyfill provides them,
//    so RTK Query's fetchBaseQuery can run. (Individual tests still mock the
//    actual network response via global.fetch.)
import "whatwg-fetch";
