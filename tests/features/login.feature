Feature: Login Functionality

@regression @sanity @validuser
Scenario: Login with valid credentials
Given User is on login page
When User enters username
And user enter password
And user clicks on login button
Then User is logged in successfully
And User is able to navigate to product page

@regression @lockeduser
Scenario: Login with locked user credentials
Given User is on login page
When User enters locked username
And user enter password
And user clicks on login button
Then User gets an error message
And User is back on login page

@regression @invaliduser
Scenario: Login with invalid user credentials
Given User is on login page
When User enters invalid username
And user enter invalid password
And user clicks on login button
Then User gets an error message as on user found
And User is back on login page