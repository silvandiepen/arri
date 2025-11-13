declare module 'markdown-it';
declare module 'turndown';
declare module '@vue/test-utils';
declare module 'vitest';

// TipTap + editor deps (allow typecheck without installing heavy deps)
declare module '@tiptap/vue-3' {
  export const useEditor: any;
  export const EditorContent: any;
  const anyExport: any; export default anyExport;
}
declare module '@tiptap/starter-kit' { const anyExport: any; export default anyExport }
declare module '@tiptap/extension-placeholder' { const anyExport: any; export default anyExport }
declare module '@tiptap/extension-link' { const anyExport: any; export default anyExport }
declare module '@tiptap/extension-underline' { const anyExport: any; export default anyExport }
declare module '../../../composables/useI18n' { export const useI18n: any }
declare module '../../composables/useI18n' { export const useI18n: any }
