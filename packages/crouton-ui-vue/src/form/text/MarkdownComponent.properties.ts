import type { Editor } from '@tiptap/vue-3';
import type { PropType } from 'vue';

import { ControlWrapperProperties } from '../core/ControlWrapper.properties';

export type ToolbarAction = {
  /** Button text (rendered as plain text — never HTML). */
  label: string;
  /** Optional classes for the label (e.g. `font-bold`). */
  class?: string;
  /** The Tiptap mark/node name used for isActive() highlighting */
  name: string;
  /** Called with the editor instance when the button is clicked */
  action: (editor: Editor | undefined) => void;
};
export const MarkdownEmits = ['change'];

export const MarkdownComponentProperties = {
  ...ControlWrapperProperties,
  width: { type: String, default: 'w-48' },
  minHeight: { type: String, default: 'min-h-[50vh]' },
  actions: {
    type: Object as PropType<ToolbarAction[]>,
    default: (): ToolbarAction[] => [
      {
        label: 'B',
        class: 'font-bold',
        name: 'bold',
        action: (editor: Editor | undefined) => {
          const chain = editor?.chain().focus() as { toggleBold(): { run(): boolean } } | undefined;
          chain?.toggleBold().run();
        },
      },
      {
        label: 'I',
        class: 'italic',
        name: 'italic',
        action: (editor: Editor | undefined) => {
          const chain = editor?.chain().focus() as { toggleItalic(): { run(): boolean } } | undefined;
          chain?.toggleItalic().run();
        },
      },
    ],
  },
};
