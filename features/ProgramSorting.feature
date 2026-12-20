@authenticated
@ProgramModuleSorting
Feature: Manage Program - Sorting	
    As a tester I want to verify the Program module sorting feature and its functionality in LMS application for the admin user

    Background: 
      Given Admin navigates to program page after logged in
    
        @ProgramTCsrt1	
        Scenario: 	Sorting of  Program name in Ascending order	
            Given Admin is on Program page	
            When Admin clicks on Arrow next to program Name	
            Then Admin should  See the Program Name is sorted in Ascending order

        @ProgramTCsrt2	
        Scenario: 	Sorting of  Program name in Descending order	
            Given Admin is in program page where Program names are sorted in ascending order	
            When Admin clicks on Arrow next to program Name	
            Then Admin should See the Program Name is sorted in Descending order

        @ProgramTCsrt3	
        Scenario: 	Sorting of  Program Description in Ascending order	
            Given Admin is on Program page	
            When Admin clicks on Arrow next to Program Description	
            Then Admin should See the program Description is sorted in Ascending order

        @ProgramTCsrt4	
        Scenario: 	Sorting of  Program Description in Descending order
            Given Admin is in program page where Program description are sorted in ascending order	
            When Admin clicks on Arrow next to Program Description	
            Then Admin  should See the program Description is sorted in Descending order

        @ProgramTCsrt5	
        Scenario: 	Sorting of program status in Ascending order	
            Given Admin is on Program page	
            When Admin clicks on Arrow next to Program status
            Then Admin should see the Program status sorted in Ascending order

        @ProgramTCsrt6	
        Scenario: 	Sorting of Program status in Descending order	
            Given Admin is in program page where Program status are sorted in ascending order	
            When Admin clicks on Arrow next to Program status
            Then Admin should see the Program status sorted in Descending order
