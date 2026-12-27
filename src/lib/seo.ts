export function pageAlternates(path: string) {
  const canonical = path === "/" ? "/" : path;
  return {
    canonical,
    languages: {
      "en-BD": canonical,
      "bn-BD": canonical,
      "x-default": canonical,
    },
  };
}
