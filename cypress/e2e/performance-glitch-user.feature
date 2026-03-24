Feature: Performance Glitch User Test

  Scenario: Performance glitch user completes full purchase flow
    Given I am on the login page
    When I login with "performance_glitch_user" and "secret_sauce"
    Then I should see the products page

    When I add "Sauce Labs Fleece Jacket" to cart
    And I add "Sauce Labs Onesie" to cart
    Then the cart badge should show "2"

    When I open the shopping cart
    Then I should see 2 items in cart

    When I proceed to checkout
    And I enter checkout information "Hassan" "Daou" "12345"
    And I continue to overview
    Then I should see the checkout overview

    When I finish the order
    Then I should see "Thank you for your order!" message

    When I click the menu button
    And I click logout
    Then I should be on the login page