const consoleAdapter = {
  log: () => {},
  recordError: (error, context) => {
    if (__DEV__) {
      console.error('[CrashReporting]', error, context);
    }
  },
  setAttribute: () => {},
  setUserId: () => {},
};

let adapter = consoleAdapter;

export const crashReportingService = {
  configure(nextAdapter) {
    adapter = { ...consoleAdapter, ...nextAdapter };
  },
  log(message) {
    adapter.log(message);
  },
  recordError(error, context = {}) {
    const normalized = error instanceof Error ? error : new Error(String(error));
    adapter.recordError(normalized, context);
  },
  setAttribute(key, value) {
    adapter.setAttribute(key, String(value));
  },
  setUserId(userId) {
    adapter.setUserId(userId || 'anonymous');
  },
};
