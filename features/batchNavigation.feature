@authenticated
Feature: Batch Page Navigation

  Background:
    Given Admin is logged in to LMS Portal for Batch test

  Scenario: Batch page Navigation
    Given Admin is on home page after Login
    When Admin clicks "Batch" on the navigation-bar
    Then Admin should be in the Manage Batch Page
