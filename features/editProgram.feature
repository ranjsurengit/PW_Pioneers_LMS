@authenticated @program @functional
Feature: Edit Program - Functional validation

  Background:
    Given Admin navigates to program page after logged in

  Scenario: Edit icon functionality
    Given Admin is on Program page
    When Admin clicks on Edit option for particular program
    Then Admin should see Program Details dialog

  Scenario: Edit Program Name
    Given Admin is on Program details dialog box
    When Admin clicks save button after editing the program name
    Then Admin should see "Successful Program Updated" message

  Scenario: Edit Description
    Given Admin is on Program details dialog box
    When Admin clicks save button after editing the description
    Then Admin should see "Successful Program Updated" message

  Scenario: Edit Status
    Given Admin is on Program details dialog box
    When Admin clicks save button after changing the status of the program
    Then Admin should see "Successful Program Updated" message

  Scenario: Verify edited Program details
    Given Admin is on Program page
    When Admin searches with newly updated "Program Name"
    Then Admin verifies that the details are correctly updated