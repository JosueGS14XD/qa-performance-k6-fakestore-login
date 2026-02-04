Feature: Performance - Login FakeStoreAPI

  Background:
    Given the endpoint "https://fakestoreapi.com/auth/login"
    And the credentials are provided from "k6/data/users.csv"

  Scenario: Load test at 20 TPS with quality thresholds
    When I execute a constant arrival rate load test at "20 TPS" for "60 seconds"
    Then the error rate must be lower than "3%"
    And the response time p(95) must be lower than "1500 ms"
    And each successful response must contain a non-empty "token"
