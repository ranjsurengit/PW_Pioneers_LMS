@authenticated
@HomeModule
Feature: Home page of LMS application

    As a tester I want to verify the Home page feature and its functionality in LMS application for the admin user

    Background: 
      Given Admin gives the valid LMS portal URL

        @HomeTC1
        Scenario: Title of the LMS
            Given Admin is on login Page
            When Admin clicks login in button after entering  a valid credential	
            Then Admin should see LMS -Learning management system as title

        @HomeTC2
        Scenario: Title alignment
            Given Admin is on login Page
            When Admin clicks login in button after entering  a valid credential	
            Then LMS title should be on the top left corner of page

        @HomeTC3
        Scenario: Navigation bar text spelling
            Given Admin is on login Page
            When Admin clicks login in button after entering  a valid credential	
            Then Admin should see correct spelling in navigation bar text

        @HomeTC4
        Scenario: LMS title - spelling and space
            Given Admin is on login Page
            When Admin clicks login in button after entering  a valid credential	
            Then Admin should see correct spelling and space in LMS title
            
        @HomeTC5            
        Scenario: Navigation bar Alignment
            Given Admin is on login Page
            When Admin clicks login in button after entering  a valid credential	
            Then Admin should see the navigation bar text on the top right side

        @HomeTC6
        Scenario: Navigation bar order - 1st home
            Given Admin is on login Page
            When Admin clicks login in button after entering  a valid credential	
            Then Admin should see home in the 1st place

        @HomeTC7
        Scenario: Navigation bar order - 2nd Program
            Given Admin is on login Page
            When Admin clicks login in button after entering  a valid credential	
            Then Admin should see program in the 2nd place

        @HomeTC8
        Scenario: Navigation bar order  - 3rd  batch
            Given Admin is on login Page
            When Admin clicks login in button after entering  a valid credential	
            Then Admin should see batch in the  3rd place

        @HomeTC9
        Scenario: Navigation bar order - 4th logout
            Given Admin is on login Page
            When Admin clicks login in button after entering  a valid credential	
            Then Admin should see logout in the 5th place

        @HomeTCa1
        Scenario: Welcome Message is displayed
            Given Admin is on login Page
            When Admin clicks login in button after entering  a valid credential	
            Then Admin should see welcome message with user name and role
 
        @HomeTCa2 
        Scenario: Bar chart presence
            Given Admin is on login Page
            When Admin clicks login in button after entering  a valid credential	
            Then Admin should see bar chart for Active and inactive user

        @HomeTCa3
        Scenario: User count card presence
            Given Admin is on login Page
            When Admin clicks login in button after entering  a valid credential	
            Then Admin should see user count 
            # Note : count includes Active and inactive

        @HomeTCa4
        Scenario: Program count card presence
            Given Admin is on login Page
            When Admin clicks login in button after entering  a valid credential	
            Then Admin should see Program count
            # Note : count includes Active and inactive

        @HomeTCa5
        Scenario: Staff Count card presence
            Given Admin is on login Page
            When Admin clicks login in button after entering  a valid credential	
            Then Admin should see Staff count

        @HomeTCa6
        Scenario: Batch count card presence
            Given Admin is on login Page
            When Admin clicks login in button after entering  a valid credential	
            Then Admin should see batch  count
            # Note : count includes Active and inactive 

        @HomeTCa7
        Scenario: Staff Table Presence
            Given Admin is on login Page
            When Admin clicks login in button after entering  a valid credential	
            Then Admin should see the Staff Data table

        @HomeTCa8
        Scenario: Staff Table header Presence
            Given Admin is on login Page
            When Admin clicks login in button after entering  a valid credential	
            Then Admin should see the headers in the Staff Data table
            | Elements   |
            | #          |
            | First Name | 
            | Last Name  | 
            | Phone      | 


    


