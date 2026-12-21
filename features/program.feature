@authenticated
@ProgramModule 
Feature: Program Management 

  Background:
    Given Admin is logged in to LMS Portal

  # ==================================================
  # 1: PROGRAM NAVIGATION AND MENU BAR 
  # ==================================================

@navigation
  Scenario: Program page navigation
    Given Admin is on home page after Login
    When Admin clicks "Program" on the navigation bar
    Then Admin should be navigated to Program page

@menubar
  Scenario: Program-Sub menu displayed
    Given Admin is on home page after Login
    When Admin clicks "Program" on the navigation bar
    Then Admin should see sub menu in menu bar as "Add New Program"

  # ==================================================
  # 2: MANAGE PROGRAM - UI VALIDATION
  # ==================================================
  
@ManageProgramTC1 @manage-ui
  Scenario: Manage program heading presence
    Given Admin is on home page after Login
    When Admin clicks "Program" on the navigation bar
    Then Admin should see the heading "Manage Program"

@ManageProgramTC2 @manage-ui
  Scenario: Manage program heading alignment
    Given Admin is on home page after Login
    When Admin clicks "Program" on the navigation bar
    Then Admin should see manage program heading aligned on the left side

@ManageProgramTC3 @manage-ui
  Scenario: Multiple Delete button state
    Given Admin is on home page after Login
    When Admin clicks "Program" on the navigation bar
    Then Admin should see a Delete button in left top is disabled

@ManageProgramTC4 @manage-ui
  Scenario: Search box is displayed
    Given Admin is on home page after Login
    When Admin clicks "Program" on the navigation bar
    Then Admin should see Search bar
    
@ManageProgramTC5 @manage-ui
  Scenario: Search placeholder presence
    Given Admin is on home page after Login
    When Admin clicks "Program" on the navigation bar
    Then Admin should see search... placeholder text

@ManageProgramTC6 @manage-ui
  Scenario: column header name of data table
    Given Admin is on home page after Login
    When Admin clicks "Program" on the navigation bar
    Then Admin should see data table with column header on the Manage Program Page as Program Name, Program Description, Program Status, Edit/Delete
  
@ManageProgramTC7 @manage-ui
  Scenario: Checkbox default state - header
    Given Admin is on home page after Login
    When Admin clicks "Program" on the navigation bar
    Then Admin should see checkbox default state as unchecked beside Program Name column header

@ManageProgramTC8 @manage-ui
  Scenario: Checkbox default state - datatable each rows
    Given Admin is on home page after Login
    When Admin clicks "Program" on the navigation bar
    Then Admin should see check box default state as unchecked on the left side in all rows against program name

    