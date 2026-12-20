import { createBdd } from 'playwright-bdd';
const { Given, When, Then } = createBdd();
import { expect } from '@playwright/test';

Given('Admin navigates to Manage batch page after logged in', async ({}) => {
  // Step: Given Admin navigates to Manage batch page after logged in
  // From: features\BatchPagination.feature:6:7
});

Given('Admin is on batch page with multiple program records', async ({}) => {
  // Step: Given Admin is on batch page with multiple program records
  // From: features\BatchPagination.feature:10:13
});

When('Admin clicks the next page option \\(>) in the pagination control', async ({}) => {
  // Step: When Admin clicks the next page option (>) in the pagination control
  // From: features\BatchPagination.feature:11:13
});

Then('Admin should see the Next enabled link', async ({}) => {
  // Step: Then Admin should see the Next enabled link
  // From: features\BatchPagination.feature:12:13
});

Given('Admin is on batch page except the last page of Program table', async ({}) => {
  // Step: Given Admin is on batch page except the last page of Program table
  // From: features\BatchPagination.feature:16:13
});

When('Admin clicks the last page option \\(>>) in the pagination control', async ({}) => {
  // Step: When Admin clicks the last page option (>>) in the pagination control
  // From: features\BatchPagination.feature:17:13
});

Then('Admin should see the last page link with next page link disabled on the table', async ({}) => {
  // Step: Then Admin should see the last page link with next page link disabled on the table
  // From: features\BatchPagination.feature:18:13
});

Given('Admin is on the batch table on any page except the first page', async ({}) => {
  // Step: Given Admin is on the batch table on any page except the first page
  // From: features\BatchPagination.feature:22:13
});

When('Admin clicks the previous page option \\(<) in the pagination control', async ({}) => {
  // Step: When Admin clicks the previous page option (<) in the pagination control
  // From: features\BatchPagination.feature:23:13
});

Then('Admin should see the previous page on the table', async ({}) => {
  // Step: Then Admin should see the previous page on the table
  // From: features\BatchPagination.feature:24:13
});

Given('Admin is on any page except the first page of batch table', async ({}) => {
  // Step: Given Admin is on any page except the first page of batch table
  // From: features\BatchPagination.feature:28:13
});

When('Admin clicks the first page option \\(<<) in the pagination control', async ({}) => {
  // Step: When Admin clicks the first page option (<<) in the pagination control
  // From: features\BatchPagination.feature:29:13
});

Then('Admin should see the very first page on the data table', async ({}) => {
  // Step: Then Admin should see the very first page on the data table
  // From: features\BatchPagination.feature:30:13
});

Given('Admin is on the batch page with multiple pages of batch record', async ({}) => {
  // Step: Given Admin is on the batch page with multiple pages of batch record
  // From: features\BatchPagination.feature:34:13
});

When('Admin clicks first page link on the data table', async ({}) => {
  // Step: When Admin clicks first page link on the data table
  // From: features\BatchPagination.feature:35:13
});

Then('Admin should see the Previous arrow \\(<)  disabled', async ({}) => {
  // Step: Then Admin should see the Previous arrow (<)  disabled
  // From: features\BatchPagination.feature:36:13
});

Then('Admin should see the First page arrow \\(<<) disabled', async ({}) => {
  // Step: Then Admin should see the First page arrow (<<) disabled
  // From: features\BatchPagination.feature:42:13
});

Then('Admin should see Next arrow \\(>)  enabled', async ({}) => {
  // Step: Then Admin should see Next arrow (>)  enabled
  // From: features\BatchPagination.feature:48:13
});

Then('Admin should see Last page arrow \\(>>) enabled', async ({}) => {
  // Step: Then Admin should see Last page arrow (>>) enabled
  // From: features\BatchPagination.feature:54:13
});

Given('Admin is on the batch page', async ({}) => {
  // Step: Given Admin is on the batch page
  // From: features\BatchSearch.feature:10:13
});

When('Admin enters the batch name in the search box', async ({}) => {
  // Step: When Admin enters the batch name in the search box
  // From: features\BatchSearch.feature:11:13
});

Then('Admin should see the filtered batch details based on the  batch name in the data table', async ({}) => {
  // Step: Then Admin should see the filtered batch details based on the  batch name in the data table  // From: features\BatchSearch.feature:12:13
});

When('Admin enters the batch description in the search box', async ({}) => {
  // Step: When Admin enters the batch description in the search box
  // From: features\BatchSearch.feature:17:13
});

Then('Admin should see the filtered batch details based on the batch description in the data table', async ({}) => {
  // Step: Then Admin should see the filtered batch details based on the batch description in the data table
  // From: features\BatchSearch.feature:18:13
});

When('Admin enters the Program name in the search box', async ({}) => {
  // Step: When Admin enters the Program name in the search box
  // From: features\BatchSearch.feature:23:13
});

Then('Admin should see the filtered batch details based on the program name in the data table', async ({}) => {
  // Step: Then Admin should see the filtered batch details based on the program name in the data table
  // From: features\BatchSearch.feature:24:13
});

When('Admin enters the number of classes in search box', async ({}) => {
  // Step: When Admin enters the number of classes in search box
  // From: features\BatchSearch.feature:29:13
});

Then('Admin should see the filtered batch details based on the number of classes in the data table', async ({}) => {
  // Step: Then Admin should see the filtered batch details based on the number of classes in the data table
  // From: features\BatchSearch.feature:30:13
});

When('Admin enters the non existing batch name', async ({}) => {
  // Step: When Admin enters the non existing batch name
  // From: features\BatchSearch.feature:35:13
});

Then('Admin should see no results displayed', async ({}) => {
  // Step: Then Admin should see no results displayed
  // From: features\BatchSearch.feature:36:13
});

When('Admin enters the batch status in the search text box', async ({}) => {
  // Step: When Admin enters the batch status in the search text box
  // From: features\BatchSearch.feature:41:13
});

Then('Admin should see the filtered batches by batch status in the data table', async ({}) => {
  // Step: Then Admin should see the filtered batches by batch status in the data table
  // From: features\BatchSearch.feature:42:13
});

Given('Admin is on Batch page', async ({}) => {
  // Step: Given Admin is on Batch page
  // From: features\BatchSorting.feature:10:13
});

When('Admin clicks on Arrow next to batch name', async ({}) => {
  // Step: When Admin clicks on Arrow next to batch name
  // From: features\BatchSorting.feature:11:13
});

Then('Admin should See the batch details sorted by batch Name in Ascending order', async ({}) => {
  // Step: Then Admin should See the batch details sorted by batch Name in Ascending order
  // From: features\BatchSorting.feature:12:13
});

Given('Admin is in Batch page where Batch names are sorted in ascending order', async ({}) => {
  // Step: Given Admin is in Batch page where Batch names are sorted in ascending order
  // From: features\BatchSorting.feature:16:13
});

Then('Admin should See the batch Name is sorted in Descending order', async ({}) => {
  // Step: Then Admin should See the batch Name is sorted in Descending order
  // From: features\BatchSorting.feature:18:13
});

When('Admin clicks on Arrow next to batch description', async ({}) => {
  // Step: When Admin clicks on Arrow next to batch description
  // From: features\BatchSorting.feature:23:13
});

Then('Admin should See the batch Description is sorted in Ascending order', async ({}) => {
  // Step: Then Admin should See the batch Description is sorted in Ascending order
  // From: features\BatchSorting.feature:24:13
});

Given('Admin is in batch page where batch description are sorted in ascending order', async ({}) => {
  // Step: Given Admin is in batch page where batch description are sorted in ascending order
  // From: features\BatchSorting.feature:28:13
});

Then('Admin  should See the batch Description is sorted in Descending order', async ({}) => {
  // Step: Then Admin  should See the batch Description is sorted in Descending order
  // From: features\BatchSorting.feature:30:13
});

When('Admin clicks on arrow next to number of classes', async ({}) => {
  // Step: When Admin clicks on arrow next to number of classes
  // From: features\BatchSorting.feature:35:13
});

Then('Admin should see the batch details sorted by number of classes in ascending order', async ({}) => {
  // Step: Then Admin should see the batch details sorted by number of classes in ascending order
  // From: features\BatchSorting.feature:36:13
});

Given('Admin is in batch page where number of classes are sorted in ascending order', async ({}) => {
  // Step: Given Admin is in batch page where number of classes are sorted in ascending order
  // From: features\BatchSorting.feature:40:13
});

Then('Admin should see the batch details sorted by number of classes in descending order', async ({}) => {
  // Step: Then Admin should see the batch details sorted by number of classes in descending order
  // From: features\BatchSorting.feature:42:13
});

Given('Admin is on batch page', async ({}) => {
  // Step: Given Admin is on batch page
  // From: features\BatchSorting.feature:46:13
});

When('Admin clicks on Arrow next to batch status', async ({}) => {
  // Step: When Admin clicks on Arrow next to batch status
  // From: features\BatchSorting.feature:47:13
});

Then('Admin should see the batch status sorted in Ascending order', async ({}) => {
  // Step: Then Admin should see the batch status sorted in Ascending order
  // From: features\BatchSorting.feature:48:13
});

Given('Admin is on batch where batch status are sorted in ascending order', async ({}) => {
  // Step: Given Admin is on batch where batch status are sorted in ascending order
  // From: features\BatchSorting.feature:52:13
});

Then('Admin should see the batch status sorted in Descending order', async ({}) => {
  // Step: Then Admin should see the batch status sorted in Descending order
  // From: features\BatchSorting.feature:54:13
});