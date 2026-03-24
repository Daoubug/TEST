Feature: Error User Test

  Scenario: Error user can login and view products
    Given I am on the login page
    When I login with "error_user" and "secret_sauce"
    Then I should see the products page

    When I click the menu button
    And I click logout
    Then I should be on the login page