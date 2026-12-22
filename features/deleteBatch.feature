@batchDelete @functional
Feature: Delete batch validation

  Background:
    Given Admin navigates to Manage batch page after logged in

  Scenario: Delete batch Successfully
    Given Admin is on the batch confirm popup page
    When Admin clicks yes button after clicking delete icon
    Then Admin should see the successful message and the batch should be deleted
