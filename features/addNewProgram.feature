@programAdd @functional
Feature: Add New Program - Functional Validation

  Background:
    Given Admin navigates to add New program after logged in

  Scenario: Add new program with valid details
    Given Admin is on Program details dialog-box
    When Admin enter valid details for mandatory fields and Click on save button
    Then Admin gets message 'Successful Program created'
