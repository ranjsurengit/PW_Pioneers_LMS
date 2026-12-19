@authenticated @program @functional
Feature: Edit Program - Functional validation

  Background:
    Given Admin navigates to program page after logged in

  Scenario: Edit icon functionality
    Given Admin is on Program page
    When Admin clicks on Edit option for particular program
    Then Admin should see Program Details dialog