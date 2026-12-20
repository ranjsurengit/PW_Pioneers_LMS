import { createBdd } from 'playwright-bdd';
const { Given, When, Then } = createBdd();
import { expect } from '@playwright/test';

//Given('Admin navigates to program page after logged in', async ({}) => {
  // Step: Given Admin navigates to program page after logged in
  // From: features\ProgramPagination.feature:6:7
//});

/*Given('Admin is on Program page with multiple program records', async ({}) => {
  // Step: Given Admin is on Program page with multiple program records
  // From: features\ProgramPagination.feature:10:13
});

When('Admin clicks the next page option \\(>) in the program pagination control', async ({}) => {
  // Step: When Admin clicks the next page option (>) in the program pagination control
  // From: features\ProgramPagination.feature:11:13
});

Then('Admin should navigate to the next page and see the next set of program records', async ({}) => {  // Step: Then Admin should navigate to the next page and see the next set of program records
  // From: features\ProgramPagination.feature:12:13
});

Given('Admin is on any page except the last page of Program table', async ({}) => {
  // Step: Given Admin is on any page except the last page of Program table
  // From: features\ProgramPagination.feature:16:13
});

When('Admin clicks the last page option \\(>>) in the program pagination control', async ({}) => {
  // Step: When Admin clicks the last page option (>>) in the program pagination control
  // From: features\ProgramPagination.feature:17:13
});

Then('Admin should see the last page record on the table', async ({}) => {
  // Step: Then Admin should see the last page record on the table
  // From: features\ProgramPagination.feature:18:13
});

Given('Admin is on the Program table on any page except the first page', async ({}) => {
  // Step: Given Admin is on the Program table on any page except the first page
  // From: features\ProgramPagination.feature:22:13
});

When('Admin clicks the previous page option \\(<) in the program pagination control', async ({}) => {
  // Step: When Admin clicks the previous page option (<) in the program pagination control
  // From: features\ProgramPagination.feature:23:13
});

Then('Admin should see the previous page record on the table', async ({}) => {
  // Step: Then Admin should see the previous page record on the table
  // From: features\ProgramPagination.feature:24:13
});

Given('Admin is on any page except the first page of Program table', async ({}) => {
  // Step: Given Admin is on any page except the first page of Program table
  // From: features\ProgramPagination.feature:28:13
});

When('Admin clicks the first page option \\(<<) in the program pagination control', async ({}) => {
  // Step: When Admin clicks the first page option (<<) in the program pagination control
  // From: features\ProgramPagination.feature:29:13
});

Then('Admin should see the very first page record on the table', async ({}) => {
  // Step: Then Admin should see the very first page record on the table
  // From: features\ProgramPagination.feature:30:13
});

Given('Admin is logged in to LMS Portal with >={int} records in program list', async ({}, arg) => {
  // Step: Given Admin is logged in to LMS Portal with >=5 records in program list
  // From: features\ProgramPaginationLessThan5Records.feature:6:7
});

Given('Admin is on home page after Login', async ({}) => {
  // Step: Given Admin is on home page after Login
  // From: features\ProgramPaginationLessThan5Records.feature:9:13
});

When('Admin clicks {string} on the navigation bar', async ({}, arg) => {
  // Step: When Admin clicks "Program" on the navigation bar
  // From: features\ProgramPaginationLessThan5Records.feature:10:13
});

Then('Admin should see pagination icons disabled', async ({}) => {
  // Step: Then Admin should see pagination icons disabled
  // From: features\ProgramPaginationLessThan5Records.feature:11:13
});

Given('Admin is logged in to LMS Portal with no records in program list', async ({}) => {
  // Step: Given Admin is logged in to LMS Portal with no records in program list
  // From: features\ProgramPaginationNoRecords.feature:6:7
});

Then('{string} should be displayed', async ({}, arg) => {
  // Step: Then "Showing 0 to 0 of 0 entries" should be displayed
  // From: features\ProgramPaginationNoRecords.feature:11:13
});

//Given('Admin is on Program page', async ({}) => {
  // Step: Given Admin is on Program page
  // From: features\ProgramSearch.feature:10:13
//});

When('Admin enters the program name in search box', async ({}) => {
  // Step: When Admin enters the program name in search box
  // From: features\ProgramSearch.feature:11:13
});

Then('Admin should  see Program name, description, and status for searched program name', async ({}) => {
  // Step: Then Admin should  see Program name, description, and status for searched program name
  // From: features\ProgramSearch.feature:12:13
});

When('Admin enters the program description in search box', async ({}) => {
  // Step: When Admin enters the program description in search box
  // From: features\ProgramSearch.feature:17:13
});

Then('Admin should  see Program name, description, and status for searched program description', async ({}) => {
  // Step: Then Admin should  see Program name, description, and status for searched program description
  // From: features\ProgramSearch.feature:18:13
});

When('Admin enters the program that does not exist in search box', async ({}) => {
  // Step: When Admin enters the program that does not exist in search box
  // From: features\ProgramSearch.feature:23:13
});

Then('There should be zero results.', async ({}) => {
  // Step: Then There should be zero results.
  // From: features\ProgramSearch.feature:24:13
});

When('Admin enters the partial name of program in search box', async ({}) => {
  // Step: When Admin enters the partial name of program in search box
  // From: features\ProgramSearch.feature:29:13
});

Then('Admin should be able to see Program name, description, and status for searched program name', async ({}) => {
  // Step: Then Admin should be able to see Program name, description, and status for searched program name
  // From: features\ProgramSearch.feature:30:13
});

When('Admin clicks on Arrow next to program Name', async ({}) => {
  // Step: When Admin clicks on Arrow next to program Name
  // From: features\ProgramSorting.feature:11:13
});

Then('Admin should  See the Program Name is sorted in Ascending order', async ({}) => {
  // Step: Then Admin should  See the Program Name is sorted in Ascending order
  // From: features\ProgramSorting.feature:12:13
});

Given('Admin is in program page where Program names are sorted in ascending order', async ({}) => {
  // Step: Given Admin is in program page where Program names are sorted in ascending order
  // From: features\ProgramSorting.feature:16:13
});

Then('Admin should See the Program Name is sorted in Descending order', async ({}) => {
  // Step: Then Admin should See the Program Name is sorted in Descending order
  // From: features\ProgramSorting.feature:18:13
});

When('Admin clicks on Arrow next to Program Description', async ({}) => {
  // Step: When Admin clicks on Arrow next to Program Description
  // From: features\ProgramSorting.feature:23:13
});

Then('Admin should See the program Description is sorted in Ascending order', async ({}) => {
  // Step: Then Admin should See the program Description is sorted in Ascending order
  // From: features\ProgramSorting.feature:24:13
});

Given('Admin is in program page where Program description are sorted in ascending order', async ({}) => {
  // Step: Given Admin is in program page where Program description are sorted in ascending order
  // From: features\ProgramSorting.feature:28:13
});

Then('Admin  should See the program Description is sorted in Descending order', async ({}) => {
  // Step: Then Admin  should See the program Description is sorted in Descending order
  // From: features\ProgramSorting.feature:30:13
});

When('Admin clicks on Arrow next to Program status', async ({}) => {
  // Step: When Admin clicks on Arrow next to Program status
  // From: features\ProgramSorting.feature:35:13
});

Then('Admin should see the Program status sorted in Ascending order', async ({}) => {
  // Step: Then Admin should see the Program status sorted in Ascending order
  // From: features\ProgramSorting.feature:36:13
});

Given('Admin is in program page where Program status are sorted in ascending order', async ({}) => {
  // Step: Given Admin is in program page where Program status are sorted in ascending order
  // From: features\ProgramSorting.feature:40:13
});

Then('Admin should see the Program status sorted in Descending order', async ({}) => {
  // Step: Then Admin should see the Program status sorted in Descending order
  // From: features\ProgramSorting.feature:42:13
});*/

Given('Admin is on Program page with multiple program records', async ({}) => {
  // Step: Given Admin is on Program page with multiple program records
  // From: features\ProgramPagination.feature:11:13
});

When('Admin clicks the next page option \\(>) in the program pagination control', async ({}) => {
  // Step: When Admin clicks the next page option (>) in the program pagination control
  // From: features\ProgramPagination.feature:12:13
});

Then('Admin should navigate to the next page and see the next set of program records', async ({}) => {
  // Step: Then Admin should navigate to the next page and see the next set of program records
  // From: features\ProgramPagination.feature:13:13
});

Given('Admin is on any page except the last page of Program table', async ({}) => {
  // Step: Given Admin is on any page except the last page of Program table
  // From: features\ProgramPagination.feature:17:13
});

When('Admin clicks the last page option \\(>>) in the program pagination control', async ({}) => {
  // Step: When Admin clicks the last page option (>>) in the program pagination control
  // From: features\ProgramPagination.feature:18:13
});

Then('Admin should see the last page record on the table', async ({}) => {
  // Step: Then Admin should see the last page record on the table
  // From: features\ProgramPagination.feature:19:13
});

Given('Admin is on the Program table on any page except the first page', async ({}) => {
  // Step: Given Admin is on the Program table on any page except the first page
  // From: features\ProgramPagination.feature:23:13
});

When('Admin clicks the previous page option \\(<) in the program pagination control', async ({}) => {
  // Step: When Admin clicks the previous page option (<) in the program pagination control
  // From: features\ProgramPagination.feature:24:13
});

Then('Admin should see the previous page record on the table', async ({}) => {
  // Step: Then Admin should see the previous page record on the table
  // From: features\ProgramPagination.feature:25:13
});

Given('Admin is on any page except the first page of Program table', async ({}) => {
  // Step: Given Admin is on any page except the first page of Program table
  // From: features\ProgramPagination.feature:29:13
});

When('Admin clicks the first page option \\(<<) in the program pagination control', async ({}) => {
  // Step: When Admin clicks the first page option (<<) in the program pagination control
  // From: features\ProgramPagination.feature:30:13
});

Then('Admin should see the very first page record on the table', async ({}) => {
  // Step: Then Admin should see the very first page record on the table
  // From: features\ProgramPagination.feature:31:13
});

Given('Admin is logged in to LMS Portal with >={int} records in program list', async ({}, arg) => {
  // Step: Given Admin is logged in to LMS Portal with >=5 records in program list
  // From: features\ProgramPaginationLessThan5Records.feature:7:7
});

Then('Admin should see pagination icons disabled', async ({}) => {
  // Step: Then Admin should see pagination icons disabled
  // From: features\ProgramPaginationLessThan5Records.feature:12:13
});

Given('Admin is logged in to LMS Portal with no records in program list', async ({}) => {
  // Step: Given Admin is logged in to LMS Portal with no records in program list
  // From: features\ProgramPaginationNoRecords.feature:7:7
});

Then('{string} should be displayed', async ({}, arg) => {
  // Step: Then "Showing 0 to 0 of 0 entries" should be displayed
  // From: features\ProgramPaginationNoRecords.feature:12:13
});

When('Admin enters the program name in search box', async ({}) => {
  // Step: When Admin enters the program name in search box
  // From: features\ProgramSearch.feature:12:13
});

Then('Admin should  see Program name, description, and status for searched program name', async ({}) => {
  // Step: Then Admin should  see Program name, description, and status for searched program name
  // From: features\ProgramSearch.feature:13:13
});

When('Admin enters the program description in search box', async ({}) => {
  // Step: When Admin enters the program description in search box
  // From: features\ProgramSearch.feature:18:13
});

Then('Admin should  see Program name, description, and status for searched program description', async ({}) => {
  // Step: Then Admin should  see Program name, description, and status for searched program description
  // From: features\ProgramSearch.feature:19:13
});

When('Admin enters the program that does not exist in search box', async ({}) => {
  // Step: When Admin enters the program that does not exist in search box
  // From: features\ProgramSearch.feature:24:13
});

Then('There should be zero results.', async ({}) => {
  // Step: Then There should be zero results.
  // From: features\ProgramSearch.feature:25:13
});

When('Admin enters the partial name of program in search box', async ({}) => {
  // Step: When Admin enters the partial name of program in search box
  // From: features\ProgramSearch.feature:30:13
});

Then('Admin should be able to see Program name, description, and status for searched program name', async ({}) => {
  // Step: Then Admin should be able to see Program name, description, and status for searched program name
  // From: features\ProgramSearch.feature:31:13
});

When('Admin clicks on Arrow next to program Name', async ({}) => {
  // Step: When Admin clicks on Arrow next to program Name
  // From: features\ProgramSorting.feature:12:13
});

Then('Admin should  See the Program Name is sorted in Ascending order', async ({}) => {
  // Step: Then Admin should  See the Program Name is sorted in Ascending order
  // From: features\ProgramSorting.feature:13:13
});

Given('Admin is in program page where Program names are sorted in ascending order', async ({}) => {
  // Step: Given Admin is in program page where Program names are sorted in ascending order
  // From: features\ProgramSorting.feature:17:13
});

Then('Admin should See the Program Name is sorted in Descending order', async ({}) => {
  // Step: Then Admin should See the Program Name is sorted in Descending order
  // From: features\ProgramSorting.feature:19:13
});

When('Admin clicks on Arrow next to Program Description', async ({}) => {
  // Step: When Admin clicks on Arrow next to Program Description
  // From: features\ProgramSorting.feature:24:13
});

Then('Admin should See the program Description is sorted in Ascending order', async ({}) => {
  // Step: Then Admin should See the program Description is sorted in Ascending order
  // From: features\ProgramSorting.feature:25:13
});

Given('Admin is in program page where Program description are sorted in ascending order', async ({}) => {
  // Step: Given Admin is in program page where Program description are sorted in ascending order
  // From: features\ProgramSorting.feature:29:13
});

Then('Admin  should See the program Description is sorted in Descending order', async ({}) => {
  // Step: Then Admin  should See the program Description is sorted in Descending order
  // From: features\ProgramSorting.feature:31:13
});

When('Admin clicks on Arrow next to Program status', async ({}) => {
  // Step: When Admin clicks on Arrow next to Program status
  // From: features\ProgramSorting.feature:36:13
});

Then('Admin should see the Program status sorted in Ascending order', async ({}) => {
  // Step: Then Admin should see the Program status sorted in Ascending order
  // From: features\ProgramSorting.feature:37:13
});

Given('Admin is in program page where Program status are sorted in ascending order', async ({}) => {
  // Step: Given Admin is in program page where Program status are sorted in ascending order
  // From: features\ProgramSorting.feature:41:13
});

Then('Admin should see the Program status sorted in Descending order', async ({}) => {
  // Step: Then Admin should see the Program status sorted in Descending order
  // From: features\ProgramSorting.feature:43:13
});
