
Feature: Sat2Farm Green Application Login

  Scenario: Login with valid credentials
    Given the Sat2Farm Green application is launched
    When the user clicks the Login button
    Then the Consumer screen should be displayed
    When the user clicks the Consumer button
    And the user selects country Guyana
    And the user enters mobile number ""
    And the user enters password ""
    And the user clicks the Sign In button
    Then the Sat2Farm Green Home Page should be displayed
