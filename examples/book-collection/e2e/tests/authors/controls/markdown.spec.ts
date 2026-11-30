import { expect, test } from '@playwright/test';

import { CroutonFormPage } from '../../../page-objects/CroutonFormPage';
import { CroutonListPage } from '../../../page-objects/CroutonListPage';

test.describe('Markdown control — notes field', () => {
  test.describe.configure({ mode: 'serial' });

  test('notes markdown editor is present in author form', async ({ page }) => {
    await page.goto('/');
    const list = new CroutonListPage(page);
    const form = new CroutonFormPage(page);

    await list.navigateTo('author');
    await list.waitForRows();
    await list.clickEdit(0);
    await form.waitForModal();

    const modal = page.getByTestId('form-modal');
    // TipTap renders the field as role="textbox" with aria-label matching the field id/label
    const editor = modal.getByRole('textbox', { name: /notes/i }).first();
    await expect(editor).toBeVisible({ timeout: 5000 });

    await form.cancel();
  });

  test('toolbar shows bold and italic buttons as text (no raw HTML)', async ({ page }) => {
    await page.goto('/');
    const list = new CroutonListPage(page);
    const form = new CroutonFormPage(page);

    await list.navigateTo('author');
    await list.waitForRows();
    await list.clickEdit(0);
    await form.waitForModal();

    const modal = page.getByTestId('form-modal');
    const editor = modal.getByRole('textbox', { name: /notes/i }).first();
    await expect(editor).toBeVisible({ timeout: 5000 });

    // Labels are plain text styled via a class — they used to be injected with v-html.
    const bold = modal.getByRole('button', { name: 'B', exact: true });
    const italic = modal.getByRole('button', { name: 'I', exact: true });
    await expect(bold).toBeVisible();
    await expect(italic).toBeVisible();
    await expect(bold.locator('span')).toHaveClass(/font-bold/);
    await expect(italic.locator('span')).toHaveClass(/italic/);
    await expect(modal.getByText('<strong>', { exact: false })).toHaveCount(0);

    // The button still drives the editor: toggling bold marks it active.
    await editor.click();
    await bold.click();
    await expect(bold).toHaveClass(/btn-active/);
    await bold.click();
    await expect(bold).not.toHaveClass(/btn-active/);

    await form.cancel();
  });

  test('notes content can be saved', async ({ page }) => {
    await page.goto('/');
    const list = new CroutonListPage(page);
    const form = new CroutonFormPage(page);

    await list.navigateTo('author');
    await list.search('Vandersteen');
    await list.waitForRows();
    await list.clickEdit(0);
    await form.waitForModal();

    const modal = page.getByTestId('form-modal');
    // The TipTap editing surface itself is the textbox named by the label.
    const inner = modal.getByRole('textbox', { name: /notes/i }).first();
    await inner.click();
    await inner.fill('Author notes content');
    await form.waitForAutoSave();

    // Re-open and verify content persisted
    await list.search('Vandersteen');
    await list.waitForRows();
    await list.clickEdit(0);
    await form.waitForModal();

    const editorContent = await modal.getByRole('textbox', { name: /notes/i }).first().textContent();
    expect(editorContent?.trim()).toBeTruthy();
    await form.cancel();
  });
});
