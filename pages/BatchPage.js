import { expect } from "@playwright/test";

export class BatchPage {
  constructor(page) {
    this.page = page;

    this.manageBatchHeading = page.getByText("Manage Batch", { exact: true });

    this.deleteAllButton = page.locator("mat-card-title").getByRole("button");
    this.paginator = page.locator(".p-paginator");
    this.tableRows = page.locator("tbody.p-datatable-tbody > tr");
    this.rowEditIcons = this.tableRows.locator('button[icon="pi pi-pencil"]');
    this.rowDeleteIcons = this.tableRows.locator('button[icon="pi pi-trash"]');
    this.rowCheckboxes = this.tableRows.locator(".p-checkbox");
    this.tableHeaders = page.locator("thead th");
    this.headerCheckbox = page.locator("thead p-tableheadercheckbox");
  }

  sortIconFor(headerName) {
    return this.page
      .locator("thead th", { hasText: headerName })
      .locator(".p-sortable-column-icon");
  }

  async expectOnePerRow(locator) {
    await expect(this.tableRows.first()).toBeVisible();
    const rowCount = await this.tableRows.count();
    await expect(locator).toHaveCount(rowCount);
  }
}
