export interface AppUiFont {
  id: string;
  label: string;
  sans: string;
  display: string;
}

export const APP_UI_FONTS: AppUiFont[] = [
  {
    id: 'modern',
    label: 'Modern Sans + Serif',
    sans: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    display: 'Georgia, "Charter", "Palatino Linotype", "Book Antiqua", Palatino, serif',
  },
  {
    id: 'system',
    label: 'Clean System Sans',
    sans: 'system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    display: 'system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
  },
  {
    id: 'georgia',
    label: 'Editorial Georgia',
    sans: 'Georgia, "Charter", "Times New Roman", serif',
    display: 'Georgia, "Charter", "Times New Roman", serif',
  },
  {
    id: 'palatino',
    label: 'Classic Palatino',
    sans: '"Palatino Linotype", "Book Antiqua", Palatino, Georgia, serif',
    display: '"Palatino Linotype", "Book Antiqua", Palatino, Georgia, serif',
  },
  {
    id: 'humanist',
    label: 'Humanist Sans',
    sans: '"Trebuchet MS", "Segoe UI", Verdana, sans-serif',
    display: '"Trebuchet MS", "Segoe UI", Verdana, sans-serif',
  },
  {
    id: 'mono',
    label: 'Technical Mono',
    sans: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace',
    display: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace',
  },
];

export function getAppUiFont(id: string | null | undefined): AppUiFont {
  return APP_UI_FONTS.find((f) => f.id === id) || APP_UI_FONTS[0];
}
