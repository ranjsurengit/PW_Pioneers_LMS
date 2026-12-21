@authenticated
@BatchModuleSorting
Feature: Manage Batch - Sorting	
    As a tester I want to verify the Batch module sorting feature and its functionality in LMS application for the admin user

    Background: 
      Given Admin navigates to Manage batch page after logged in

        @BatchTCsrt1	
        Scenario: 	Sorting of batch name in Ascending order	
            Given Admin is on Batch page	
            When Admin clicks on Arrow next to batch name	
            Then Admin should See the batch details sorted by batch Name in Ascending order
        
        @BatchTCsrt2	
        Scenario: 	Sorting of batch  name in Descending order	
            Given Admin is in Batch page where Batch names are sorted in ascending order	
            When Admin clicks on Arrow next to batch name	
            Then Admin should See the batch Name is sorted in Descending order

        @BatchTCsrt3	
        Scenario: 	Sorting of  batch Description in Ascending order	
            Given Admin is on Batch page	
            When Admin clicks on Arrow next to batch description	
            Then Admin should See the batch Description is sorted in Ascending order
        
        @BatchTCsrt4	
        Scenario: 	Sorting of batch Description in Descending order	
            Given Admin is in batch page where batch description are sorted in ascending order	
            When Admin clicks on Arrow next to batch description	
            Then Admin  should See the batch Description is sorted in Descending order

        @BatchTCsrt5	
        Scenario: 	Sorting of Number of classes in Ascending Order	
            Given Admin is on Batch page	
            When Admin clicks on arrow next to number of classes	
            Then Admin should see the batch details sorted by number of classes in ascending order

        @BatchTCsrt6	
        Scenario: 	Sorting of Number of classes in Descending Order	
            Given Admin is in batch page where number of classes are sorted in ascending order	
            When Admin clicks on arrow next to number of classes	
            Then Admin should see the batch details sorted by number of classes in descending order

        @BatchTCsrt7	
        Scenario: 	Sorting of batch status in Ascending order	
            Given Admin is on batch page	
            When Admin clicks on Arrow next to batch status
            Then Admin should see the batch status sorted in Ascending order

        @BatchTCsrt8	
        Scenario: 	Sorting of batch status in Descending order	
            Given Admin is on batch where batch status are sorted in ascending order	
            When Admin clicks on Arrow next to batch status
            Then Admin should see the batch status sorted in Descending order