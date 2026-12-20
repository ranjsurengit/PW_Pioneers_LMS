@authenticated
@BatchModulePagination
Feature: Batch Page - Pagination
    As a tester I want to verify the Batch module Pagination feature and its functionality in LMS application for the admin user

    Background: 
      Given Admin navigates to Manage batch page after logged in

        @BatchTCpg1
        Scenario:	Next Page Navigation	
            Given Admin is on batch page with multiple program records	
            When Admin clicks the next page option (>) in the pagination control	
            Then Admin should see the Next enabled link

        @BatchTCpg2
        Scenario:	Last Page Navigation	
            Given Admin is on batch page except the last page of Program table	
            When Admin clicks the last page option (>>) in the pagination control	
            Then Admin should see the last page link with next page link disabled on the table 
            
        @BatchTCpg3
        Scenario:	Previous Page Navigation	
            Given Admin is on the batch table on any page except the first page	
            When Admin clicks the previous page option (<) in the pagination control	
            Then Admin should see the previous page on the table

        @BatchTCpg4
        Scenario:	First Page Navigation	
            Given Admin is on any page except the first page of batch table	
            When Admin clicks the first page option (<<) in the pagination control	
            Then Admin should see the very first page on the data table
            
        @BatchTCpg5
        Scenario:	Previous page arrow disabled on first page	
            Given Admin is on the batch page with multiple pages of batch record	
            When Admin clicks first page link on the data table	
            Then Admin should see the Previous arrow (<)  disabled

        @BatchTCpg6
        Scenario:	First page arrow disabled on first page	
            Given Admin is on the batch page with multiple pages of batch record	
            When Admin clicks first page link on the data table	
            Then Admin should see the First page arrow (<<) disabled

        @BatchTCpg7
        Scenario:	Next page arrow enabled on first page	
            Given Admin is on the batch page with multiple pages of batch record	
            When Admin clicks first page link on the data table	
            Then Admin should see Next arrow (>)  enabled

        @BatchTCpg8
        Scenario:	Last page arrow enabled on first page	
            Given Admin is on the batch page with multiple pages of batch record	
            When Admin clicks first page link on the data table	
            Then Admin should see Last page arrow (>>) enabled
