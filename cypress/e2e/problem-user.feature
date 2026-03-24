Feature: Problem User Test

  Scenario: Problem user can login and add items to cart
    Given I am on the login page
    When I login with "problem_user" and "secret_sauce"
    Then I should see the products page

    When I add "Sauce Labs Backpack" to cart
    And I add "Sauce Labs Bike Light" to cart
    Then the cart badge should show "2"

    When I open the shopping cart
    Then I should see 2 items in cart

    When I click the menu button
    And I click logout
    Then I should be on the login page