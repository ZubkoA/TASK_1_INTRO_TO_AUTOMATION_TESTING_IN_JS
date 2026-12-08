Feature: Home page
 Background:
    Given I open "Home" page

  Scenario: Home page should have "Learn" title
    Then Page title should "be equal to" "Learn"

  Scenario: It should be possible to open a burger menu
    When I click "Global menu" button from the app header menu
    Then Burger menu should be displayed

  Scenario Outline: Should navigate to "<itemName>" in the same tab
    When I click "<itemName>" item in the sidebar menu
    Then Page title should match expected sidebar title for "<itemName>"

    Examples:

      | itemName |
      | home     |
      | catalog  |

  Scenario Outline: Should navigate to "<itemName>" in a new tab
    When I click "<itemName>" item in the sidebar menu
    Then New tab title should match expected sidebar title for "<itemName>"

    Examples:

      | itemName |
      | campus   |

  Scenario Outline: Should navigate to "<itemName>" in the learning section
    When I click "<itemName>" item in the learning section in footer
    Then New tab title should match expected title for "<itemName>"

    Examples:

      | itemName            |
      | itpu                |
      | campus              |
      | learnOnRealProjects |
