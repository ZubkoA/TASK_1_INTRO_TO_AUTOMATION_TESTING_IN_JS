Feature: Campus page
 Background:
    Given I open "Campus" page

 Scenario: Campus page should have "Industry-focused free IT courses for beginners | EPAM Campus" title
    Then Page title should "be equal to" "Industry-focused free IT courses for beginners | EPAM Campus"

  Scenario Outline: Should navigate to "<itemName>" in the header
    When I move mouse over "<itemName>" item in the header
    Then Background color of header item should change

    Examples:

      | itemName      |
      | programs      |
      | careerJourney |
      | events        |
      | skills        |
      | blog          |
      | aboutUs       |

Scenario: Should have correct URLs for all Training skills in FOOTER
    Then All training skills in footer should have expected URLs

Scenario Outline: Should navigate to Training skill "<itemName>" in FOOTER
    When I click "<itemName>" training skill link in footer
    Then Page title should match expected title for "<itemName>" training skill

    Examples:

      | itemName                 |
      | java                     |
      | net                      |
      | softwearTesting          |
      | cloudDevOps              |
      | busnissAnalysis          |
      | dataScience              |
      | javaScript               |
      | python                   |
      | automatedTesting         |
      | aws                      |
      | dataAnalyticsEn          |
      | sap                      |   

