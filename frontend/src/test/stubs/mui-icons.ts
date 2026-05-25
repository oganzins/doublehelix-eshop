// Lightweight stub for @mui/icons-material used during tests.
// Avoids importing the 736KB barrel file that slows Vitest down.
const handler: ProxyHandler<object> = {
  get: (_target, prop) => {
    if (typeof prop === 'string' && prop !== '__esModule' && prop !== 'default') {
      const Stub = () => null;
      Stub.displayName = prop;
      return Stub;
    }
    if (prop === '__esModule') return true;
    return undefined;
  },
};

const icons = new Proxy({}, handler);
export default icons;
export const Delete = () => null;
