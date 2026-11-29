// Public-folder files live under Vite's base path ("/" locally, "/gymward/" on GitHub Pages).
export const asset = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`;
