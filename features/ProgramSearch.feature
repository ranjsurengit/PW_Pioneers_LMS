@authenticated
@ProgramModuleSearching
Feature: Manage Program - Search bar	
    As a tester I want to verify the Program module search bar feature and its functionality in LMS application for the admin user

    Background: 
      Given Admin navigates to program page after logged in
    
        @ProgramTCsrc1	
        Scenario: 	Search by program name	
            Given Admin is on Program page	
            When Admin enters the program name in search box	
            Then Admin should  see Program name, description, and status for searched program name

        @ProgramTCsrc2	
        Scenario: 	Search by  program description	
            Given Admin is on Program page	
            When Admin enters the program description in search box	
            Then Admin should  see Program name, description, and status for searched program description

        @ProgramTCsrc3	
        Scenario: 	Search by Non-Existent Program Name	
            Given Admin is on Program page	
            When Admin enters the program that does not exist in search box	
            Then There should be zero results.

        @ProgramTCsrc4	
        Scenario: 	Search by partial program name	
            Given Admin is on Program page	
            When Admin enters the partial name of program in search box	
            Then Admin should be able to see Program name, description, and status for searched program name
