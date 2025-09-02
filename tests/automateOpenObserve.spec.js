// @ts-check
const { test, expect } = require('@playwright/test');

test('has title ', { tag: '@hastitle' }, async ({ page }) => {

  // Navigate to the login page
  await page.goto('http://localhost:5080/web/login');

  // Fill login credentials
  await page.locator('[placeholder="Email"]').fill('root@example.com');
  await page.locator('[placeholder="Password"]').fill('Complexpass#123');

  // Click the login button
  await page.locator('[type="submit"]').click();

  // Navigate to the dashboards menu
  await page.locator('[data-test="menu-link-/dashboards-item"]').click();

  // ----------------- Task 1 -----------------
  // Create a new dashboard
  await page.locator('text="New Dashboard"').click();
  await page.locator('[data-test="add-dashboard-name"]').fill(`New Dashboard - ${Date.now()}`);
  await page.locator('[data-test="dashboard-add-submit"]').click();

  // Add a new panel
  await page.locator('[data-test="dashboard-panel-add"]').click();
  await page.locator('[src*="/line-chart"]').click();

  // Configure date/time for the chart
  await page.locator('[data-cy="date-time-button"]').click();
  await page.locator('[data-test*="6-w-btn"]').click();
  await page.locator('[data-test="date-time-apply-btn"]').click();

  // Select "code" metric
  await page.locator('[title="code"]').locator('text="+Y"').click();

  // Select kubernetes metrics (loop through first 6 items)
  for (let i = 0; i <= 5; i++) {
    await page.locator('[title*="kubernetes"]').nth(i).locator('text="+Y"').click();
  }

  // Search and select "message" metric
  await page.locator('[placeholder="Search for a field"]').fill('message');
  await page.locator('[title="message"]').first().locator('text="+B"').click();

  // Search and select "kubernetes_pod_name" metric
  await page.locator('[placeholder="Search for a field"]').fill('kubernetes_pod_name');
  await page.locator('[title="kubernetes_pod_name"]').locator('text="+F"').last().click();

  // Open dashboard filter layout
  await page.locator('[data-test="dashboard-filter-layout"] button').first().click();

  // Wait for filter field to appear and click to open options
  await page.locator('.q-gutter-xs .q-field__control').waitFor();
  await page.locator('.q-gutter-xs .q-field__control').click();

  // Wait for dropdown options and select all
  await page.locator('.q-menu--square > div > div').first().waitFor()
  const allOptioninFilter = await page.locator('.q-menu--square > div > div').all();
  for (let i = 0; i < allOptioninFilter.length; i++) {
    await allOptioninFilter[i].click();
  }

  // Apply dashboard filter
  await page.locator('[data-test="dashboard-apply"]').click();

  // ----------------- Connect null values -----------------
  // Open sidebar
  await page.locator('[class="sidebar"]').click();

  // Enable "Connect null values"
  await page.locator('[aria-label="Connect null values"] [class*="q-toggle__inner"]').click();

  // Fill replacement value for nulls
  await page.locator('[aria-label="No Value Replacement"]').fill('5');

  // ----------------- Top Results & Others -----------------
  // Set number of top results
  await page.locator('[aria-label="Top Results"]').fill("3");

  // Enable "Others" option
  await page.locator('[aria-label*="others"]').click();

  // Apply dashboard settings
  await page.locator('[data-test="dashboard-apply"]').click();

  // Pause the script for manual inspection/debug
  await page.pause();

});

