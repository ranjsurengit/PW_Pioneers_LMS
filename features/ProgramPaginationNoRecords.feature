@authenticated
@ProgramModulePagination
Feature: Manage Program - Pagination
    As a tester I want to verify the Program module pagination feature and its functionality in LMS application for the admin user

    Background: 
      Given Admin is logged in to LMS Portal with no records in program list
        @ProgramTCpgn5	
        Scenario: 	Pagination when there are no records	
            Given Admin is on home page after Login	
            When Admin clicks "Program" on the navigation bar	
            Then "Showing 0 to 0 of 0 entries" should be displayed