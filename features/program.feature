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
  