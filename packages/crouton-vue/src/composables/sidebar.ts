import { type SidebarLeaf, type SidebarNode, isSidebarGroup } from '@crouton/frontend-core';

import type { ShellMenu } from '@ghentcdh/crouton-ui-vue';

import { CROUTON_FORM } from '../router';

const leafToMenuItem = (leaf: SidebarLeaf) => ({
  name: 'admin',
  label: leaf.label,
  routerLink: CROUTON_FORM,
  params: { formId: leaf.id },
});

/**
 * Flatten SidebarNode[] into a ShellMenu.
 * Groups are inlined (children become top-level entries).
 * Kept for consumers that rely on ShellMenu; AdminView uses SidebarNode[] directly.
 */
export const menu = (nodes: SidebarNode[]): ShellMenu =>
  (nodes ?? []).flatMap((node) =>
    isSidebarGroup(node)
      ? node.children.map(leafToMenuItem)
      : [leafToMenuItem(node)],
  ) as ShellMenu;
