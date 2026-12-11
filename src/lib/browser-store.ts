export function createBrowserStore(key: string) {
  let memory: string | null = null;
  let memoryOnly = false;
  const eventName = `${key}:change`;
  return {
    getSnapshot() {
      if (memoryOnly) return memory;
      try {
        memory = window.localStorage.getItem(key);
        return memory;
      } catch {
        memoryOnly = true;
        return memory;
      }
    },
    isPersistent: () => !memoryOnly,
    write(value: string) {
      memory = value;
      try {
        window.localStorage.setItem(key, value);
        memoryOnly = false;
      } catch {
        memoryOnly = true;
      }
      window.dispatchEvent(new Event(eventName));
    },
    subscribe(onChange: () => void) {
      const onStorage = (event: StorageEvent) => {
        if (event.key === key || event.key === null) onChange();
      };
      window.addEventListener("storage", onStorage);
      window.addEventListener(eventName, onChange);
      return () => {
        window.removeEventListener("storage", onStorage);
        window.removeEventListener(eventName, onChange);
      };
    },
  };
}
