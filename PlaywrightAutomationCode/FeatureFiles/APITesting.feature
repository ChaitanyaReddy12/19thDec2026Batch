Feature: API Testing

@smoke
Scenario: Perform delete operation
Given I send a delete request
Then The response status code of delete should be 204

@smoke
Scenario: Perform get operation
Given I send a get request
Then The response status code of get should be 200

@smoke
Scenario: Perform post operation
Given I send a post request with body
"""
{
  "name": "Sreevani",
  "job": "Test Engineer",
  "id":"101"
}
"""
Then The response status code of post should be 201

@smoke
Scenario: Perform put operation
Given I send a put request with body
"""
{
  "name": "Sreevani",
  "job": "Senior Test Engineer",
  "id":"101",
  "course":"Playwright"
}
"""
Then The response status code of put should be 200

@smoke
Scenario: Perform patch operation
Given I send a patch request with body
"""
{
  "name": "Sai",
  "job": "Senior Test Lead",
  "id":"5678",
  "course":"Playwright with typescript"
}
"""
Then The response status code of patch should be 200


