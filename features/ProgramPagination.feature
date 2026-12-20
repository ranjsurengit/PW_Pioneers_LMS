@authenticated
@ProgramModulePagination
Feature: Manage Program - Pagination
    As a tester I want to verify the Program module pagination feature and its functionality in LMS application for the admin user

    Background: 
      Given Admin navigates to program page after logged in
    
        @ProgramTCpgn1	
        Scenario: 	Next Page Navigation	
            Given Admin is on Program page with multiple program records	
            When Admin clicks the next page option (>) in the program pagination control	
            Then Admin should navigate to the next page and see the next set of program records
        
        @ProgramTCpgn2	
        Scenario: 	Last Page Navigation	
            Given Admin is on any page except the last page of Program table	
            When Admin clicks the last page option (>>) in the program pagination control	
            Then Admin should see the last page record on the table 
        
        @ProgramTCpgn3	
        Scenario: 	Previous Page Navigation	
            Given Admin is on the Program table on any page except the first page	
            When Admin clicks the previous page option (<) in the program pagination control	
            Then Admin should see the previous page record on the table 
        
        @ProgramTCpgn4	
        Scenario: 	First Page Navigation	
            Given Admin is on any page except the first page of Program table	
            When Admin clicks the first page option (<<) in the program pagination control	
            Then Admin should see the very first page record on the table 
