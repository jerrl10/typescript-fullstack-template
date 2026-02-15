const cache: Record<string, any> = {};

export async function get<T>(key: string, fn?: () => Promise<T>, time = 1000) {
  if (cache[key]) {
    return cache[key] as T;
  }
  if (!fn) {
    return null;
  }

  const promise = fn();

  // Add the promise to cache, which should be executing by now.
  set(key, promise);

  const result = await promise;

  if (!result) {
    clear(key);
  } else {
    setTimeout(() => {
      clear(key);
    }, time);
  }

  return result;
}

export function set<T>(key: string, value: T) {
  if (value) {
    cache[key] = value;
  }
  return value;
}

export function clear(key: string) {
  delete cache[key];
}
