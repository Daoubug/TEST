Feature: Locked Out User Test

  Scenario: Locked out user cannot login
    Given I am on the login page
    When I login with "locked_out_user" and "secret_sauce"
    Then I should see error "Epic sadface: Sorry, this user has been locked out."