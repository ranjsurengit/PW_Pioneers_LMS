@authenticated @batch @ui
Feature: Menu bar

  Background:
    Given Admin is logged in to LMS Portal for Batch test

  Scenario: Batch-sub menu displayed
    Given Admin is on home page after Login
    When Admin clicks "Batch" on the navigation-bar
    Then Admin should see sub-menu in menu bar as "Add New Batch"
