// t("key", { n: 3 }) -> text from the dictionary with {n} replaced. Falls back to English, then to the key.
export function makeT(dict, fallback = dict) {
  return (key, params = {}) => {
    const text = dict[key] ?? fallback[key] ?? key;
    return text.replace(/\{(\w+)\}/g, (_, name) => (params[name] !== undefined ? params[name] : `{${name}}`));
  };
}
