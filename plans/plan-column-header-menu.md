# Plan: Excel-style column header menu

Click the caret on a column header → menu with sort, filter, hide. A column filter writes into the same
`filter: string[]` state as the toolbar popover (`field:value:operator`), so both stay in sync, the URL
sync keeps working and `assertFiltersAllowed` still guards the backend. No new wire format, no backend change.

## Phase 1 — header menu ✅
- Caret button per `<th>` (`header-menu` slot in crouton-ui-vue `table.component.vue`), visible on hover;
  funnel icon when the column has an active filter. Label click still sorts.
- `ColumnMenu.vue` (crouton-forms-vue `table/header/`): sort asc / desc / clear (clear restores the table
  `defaultSort`, else `id asc`), hide column, show all columns, filter.
- Filter section only for columns in the filter allowlist (`operations.findAll.filter`, exact id match).
  Enum fields: checkbox list → `in` filter. Others: `FilterRowInput` with the field fixed.
- Hidden columns per resource in `localStorage` (`crouton:hidden-columns:<id>`); CSV export skips them.
- Only resource tables (`useResources` sets `columnMenu: true`); plain `TableComponent` is unchanged.

## Phase 2 — column chooser + pin ⏳
- Column chooser in `TableToolbar.vue`: checklist of all columns, incl. `visible:false` ones.
- Runtime pin left / right / unpin (override map over `options.pin`).

## Phase 3 — optional ⏳
- Column resize (drag handle + width override map).
- Distinct-values checklist for string/number columns: new `register-distinct.ts` operation, must respect
  `filterAllowlist` and cap the number of values.
- "Filter by this value" from a cell context menu.

Skipped: group-by and aggregates. They need backend query changes and nobody has asked for them.

## Known limits (phase 1)
- A column with several filters (e.g. `gt` + `lt`) shows only the first in the menu; Apply replaces all of
  that column's filters. The toolbar popover still edits them individually.
- Relation columns whose id differs from the filter key get no Filter section.
