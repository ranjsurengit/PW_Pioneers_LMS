@authenticated
@BatchModuleSearching
Feature: Manage Batch - search bar	
    As a tester I want to verify the Batch module search bar feature and its functionality in LMS application for the admin user

    Background: 
      Given Admin navigates to Manage batch page after logged in

        @BatchTCsrc1	
        Scenario: 	Search by Batch name	
            Given Admin is on the batch page	
            When Admin enters the batch name in the search box	
            Then Admin should see the filtered batch details based on the  batch name in the data table
        
        @BatchTCsrc2	
        Scenario: 	Search by Batch description	
            Given Admin is on the batch page	
            When Admin enters the batch description in the search box	
            Then Admin should see the filtered batch details based on the batch description in the data table
        
        @BatchTCsrc3	
        Scenario: 	Search by program name	
            Given Admin is on the batch page	
            When Admin enters the Program name in the search box	
            Then Admin should see the filtered batch details based on the program name in the data table
        
        @BatchTCsrc4	
        Scenario: 	Search by number of classes	
            Given Admin is on the batch page	
            When Admin enters the number of classes in search box	
            Then Admin should see the filtered batch details based on the number of classes in the data table
        
        @BatchTCsrc5	
        Scenario: 	Search by Non-existing batch name	
            Given Admin is on the batch page	
            When Admin enters the non existing batch name	
            Then Admin should see no results displayed
        
        @BatchTCsrc6	
        Scenario: 	Search by batch status	
            Given Admin is on the batch page	
            When Admin enters the batch status in the search text box	
            Then Admin should see the filtered batches by batch status in the data table
