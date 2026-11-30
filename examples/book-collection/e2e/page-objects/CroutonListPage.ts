import type { Locator, Page } from '@playwright/test';
import { expect } from '@playwright/test';

export class CroutonListPage {
  constructor(private readonly page: Page) {}

  navigateTo = async (resourceId: string) => {
    await this.page.getByTestId(`nav-${resourceId}`).click();
    await this.page.waitForURL(`**/crouton/${resourceId}`);
    await this.page.waitForLoadState('networkidle');
  };

  getRows = (): Locator =>
    this.page
      .getByRole('table')
      .getByRole('row')
      .filter({ hasNot: this.page.getByRole('columnheader') });

  getRowCount = async (): Promise<number> => this.getRows().count();

  search = async (query: string) => {
    await this.page.getByPlaceholder('Search...').fill(query);
    await this.page.waitForTimeout(400);
    await this.page.waitForLoadState('networkidle');
  };

  clearSearch = async () => {
    await this.page.getByPlaceholder('Search...').clear();
    await this.page.waitForTimeout(400);
    await this.page.waitForLoadState('networkidle');
  };

  clickCreate = async () => {
    await this.page.getByTestId('btn-create').first().click();
    await this.page.getByTestId('form-modal').waitFor({ state: 'visible' });
  };

  clickEdit = async (rowIndex: number) => {
    const row = this.getRows().nth(rowIndex);
    await row.hover();
    await row.getByTestId('btn-action-edit').click();
    await this.page.getByTestId('form-modal').waitFor({ state: 'visible' });
  };

  clickView = async (rowIndex: number) => {
    const row = this.getRows().nth(rowIndex);
    await row.hover();
    await row.getByTestId('btn-action-view').click();
    await this.page.getByTestId('form-modal').waitFor({ state: 'visible' });
  };

  clickDelete = async (rowIndex: number) => {
    const row = this.getRows().nth(rowIndex);
    await row.hover();
    await row.getByTestId('btn-action-delete').click();
  };

  waitForCreatedStatus = async () => {
    await this.page.getByTestId('crud-status').filter({ hasText: /created/i }).waitFor({ state: 'visible', timeout: 5000 });
  };

  waitForUpdatedStatus = async () => {
    await this.page.getByTestId('crud-status').filter({ hasText: /updated/i }).waitFor({ state: 'visible', timeout: 5000 });
  };

  confirmDelete = async () => {
    await this.page.getByRole('button', { name: 'Ok', exact: true }).click();
    await this.page
      .getByTestId('crud-status')
      .filter({ hasText: /deleted/i })
      .waitFor({ state: 'visible', timeout: 5000 });
    await this.page.waitForLoadState('networkidle');
  };

  waitForRows = async () => {
    await expect(this.getRows().first()).toBeVisible({ timeout: 10_000 });
  };

  waitForNoRow = async () => {
    await expect(this.page.locator('tbody td').filter({ hasText: /no records found/i })).toBeVisible({ timeout: 10_000 });
  };

  openFilterPanel = async () => {
    await this.page.getByRole('button', { name: /Filters/i }).click();
  };

  setFirstFilterField = async (fieldLabel: string) => {
    await this.page.getByTestId('filter-panel').getByRole('combobox').first().click();
    await this.page.getByRole('option', { name: fieldLabel }).click();
  };

  setFirstFilterValue = async (value: string) => {
    await this.page.getByPlaceholder('Enter a value').fill(value);
  };

  applyFilter = async () => {
    await this.page.getByRole('button', { name: 'Apply' }).click();
    await this.page.waitForLoadState('networkidle');
  };

  resetFilter = async () => {
    await this.page.getByRole('button', { name: 'Reset' }).click();
    await this.page.waitForLoadState('networkidle');
  };

  clickColumnHeader = async (label: string) => {
    // first(): the sort button; the header also holds the "Column options" menu button
    await this.page.getByRole('columnheader', { name: label }).getByRole('button').first().click();
    await this.page.waitForLoadState('networkidle');
    await this.page.waitForTimeout(300);
  };

  getFirstCellInColumn = async (columnIndex: number): Promise<string> => {
    const cell = this.getRows().first().locator('td').nth(columnIndex);
    return cell.innerText();
  };

  getFirstRowText = async (): Promise<string> => {
    return this.getRows().first().innerText();
  };

  setFirstFilterValueEnum = async (value: string) => {
    await this.page.getByTestId('filter-panel').getByRole('combobox').nth(2).click();
    await this.page.getByRole('option', { name: new RegExp(value, 'i') }).click();
  };

  goToNextPage = async () => {
    await this.page.getByRole('button', { name: /next/i }).click();
    await this.page.waitForLoadState('networkidle');
    await this.page.waitForTimeout(300);
  };

  goToPrevPage = async () => {
    await this.page.getByRole('button', { name: /prev/i }).click();
    await this.page.waitForLoadState('networkidle');
    await this.page.waitForTimeout(300);
  };
}
