@authenticated
@ProgramModulePagination
Feature: Manage Program - Pagination
    As a tester I want to verify the Program module pagination feature and its functionality in LMS application for the admin user

    Background: 
      Given Admin is logged in to LMS Portal with >=5 records in program list
        @ProgramTCpgn6	
        Scenario: 	Pagination when there are less than 5 records	
            Given Admin is on home page after Login	
            When Admin clicks "Program" on the navigation bar	
            Then Admin should see pagination icons disabled