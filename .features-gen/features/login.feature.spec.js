// Generated from: features\login.feature
import { test } from "../../fixtures/fixtures.js";

test.describe('Login Page - Functional Verification', () => {

  test.beforeEach('Background', async ({ Given, loginPageFixture }, testInfo) => { if (testInfo.error) return;
    await Given('Admin enters the Valid LMS app URL', null, { loginPageFixture }); 
    await Given('Admin is on login Page', null, { loginPageFixture }); 
  });
  
  test('Successful login with valid credentials', { tag: ['@login', '@functional'] }, async ({ When, Then, homePageFixture, loginPageFixture }) => { 
    await When('Admin clicks login in button after entering a valid credential', null, { loginPageFixture }); 
    await Then('Admin should land on home page', null, { homePageFixture }); 
  });

  test('Login with spl charac in user name', { tag: ['@login', '@functional'] }, async ({ When, Then, loginPageFixture }) => { 
    await When('Admin clicks login in button after entering special character in username', null, { loginPageFixture }); 
    await Then('Admin should see Error message "Invalid username and password Please try again"', null, { loginPageFixture }); 
  });

  test('Login attempt with empty username', { tag: ['@login', '@functional'] }, async ({ When, Then, loginDataFixture, loginPageFixture }) => { 
    await When('Admin has entered only the password and selected a role', null, { loginDataFixture, loginPageFixture }); 
    await Then('Admin should see Error message "Please enter your user name"', null, { loginPageFixture }); 
  });

  test('Login attempt with empty password', { tag: ['@login', '@functional'] }, async ({ When, Then, loginPageFixture }) => { 
    await When('Admin has entered only the username and selected a role', null, { loginPageFixture }); 
    await Then('Admin should see Error message "Please enter your password"', null, { loginPageFixture }); 
  });

  test('Login attempt with wrong password', { tag: ['@login', '@functional'] }, async ({ When, Then, loginPageFixture }) => { 
    await When('Admin clicks login in button after entering valid username, role and wrong password', null, { loginPageFixture }); 
    await Then('Admin should see Error message "Invalid username and password Please try again"', null, { loginPageFixture }); 
  });

  test('Login attempt without selecting any role', { tag: ['@login', '@functional'] }, async ({ When, Then, loginPageFixture }) => { 
    await When('Admin has entered a valid username and password without selecting a role', null, { loginPageFixture }); 
    await Then('Admin should see Error message "Please select your role"', null, { loginPageFixture }); 
  });

  test('Login Attempt with invalid role', { tag: ['@login', '@functional'] }, async ({ When, Then, loginPageFixture }) => { 
    await When('Admin clicks login in button after selecting an invalid role and entering valid username, password', null, { loginPageFixture }); 
    await Then('Admin should see Error message "Please select correct role"', null, { loginPageFixture }); 
  });

  test('Login Attempt using Keyboard', { tag: ['@login', '@functional'] }, async ({ When, Then, homePageFixture, loginPageFixture }) => { 
    await When('Admin clicks login in button after entering a valid credential through keyboard', null, { loginPageFixture }); 
    await Then('Admin should land on home page', null, { homePageFixture }); 
  });

  test('Login Attempt using Mouse', { tag: ['@login', '@functional'] }, async ({ When, Then, homePageFixture, loginPageFixture }) => { 
    await When('Admin clicks login in button after entering a valid credential through mouse', null, { loginPageFixture }); 
    await Then('Admin should land on home page', null, { homePageFixture }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features\\login.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":11,"pickleLine":8,"tags":["@login","@functional"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin enters the Valid LMS app URL","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is on login Page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":12,"gherkinStepLine":9,"keywordType":"Action","textWithKeyword":"When Admin clicks login in button after entering a valid credential","stepMatchArguments":[]},{"pwStepLine":13,"gherkinStepLine":10,"keywordType":"Outcome","textWithKeyword":"Then Admin should land on home page","stepMatchArguments":[]}]},
  {"pwTestLine":16,"pickleLine":12,"tags":["@login","@functional"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin enters the Valid LMS app URL","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is on login Page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":17,"gherkinStepLine":13,"keywordType":"Action","textWithKeyword":"When Admin clicks login in button after entering special character in username","stepMatchArguments":[]},{"pwStepLine":18,"gherkinStepLine":14,"keywordType":"Outcome","textWithKeyword":"Then Admin should see Error message \"Invalid username and password Please try again\"","stepMatchArguments":[{"group":{"start":31,"value":"\"Invalid username and password Please try again\"","children":[{"start":32,"value":"Invalid username and password Please try again","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":21,"pickleLine":16,"tags":["@login","@functional"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin enters the Valid LMS app URL","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is on login Page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":22,"gherkinStepLine":17,"keywordType":"Action","textWithKeyword":"When Admin has entered only the password and selected a role","stepMatchArguments":[]},{"pwStepLine":23,"gherkinStepLine":18,"keywordType":"Outcome","textWithKeyword":"Then Admin should see Error message \"Please enter your user name\"","stepMatchArguments":[{"group":{"start":31,"value":"\"Please enter your user name\"","children":[{"start":32,"value":"Please enter your user name","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":26,"pickleLine":20,"tags":["@login","@functional"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin enters the Valid LMS app URL","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is on login Page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":27,"gherkinStepLine":21,"keywordType":"Action","textWithKeyword":"When Admin has entered only the username and selected a role","stepMatchArguments":[]},{"pwStepLine":28,"gherkinStepLine":22,"keywordType":"Outcome","textWithKeyword":"Then Admin should see Error message \"Please enter your password\"","stepMatchArguments":[{"group":{"start":31,"value":"\"Please enter your password\"","children":[{"start":32,"value":"Please enter your password","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":31,"pickleLine":24,"tags":["@login","@functional"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin enters the Valid LMS app URL","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is on login Page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":32,"gherkinStepLine":25,"keywordType":"Action","textWithKeyword":"When Admin clicks login in button after entering valid username, role and wrong password","stepMatchArguments":[]},{"pwStepLine":33,"gherkinStepLine":26,"keywordType":"Outcome","textWithKeyword":"Then Admin should see Error message \"Invalid username and password Please try again\"","stepMatchArguments":[{"group":{"start":31,"value":"\"Invalid username and password Please try again\"","children":[{"start":32,"value":"Invalid username and password Please try again","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":36,"pickleLine":28,"tags":["@login","@functional"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin enters the Valid LMS app URL","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is on login Page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":37,"gherkinStepLine":29,"keywordType":"Action","textWithKeyword":"When Admin has entered a valid username and password without selecting a role","stepMatchArguments":[]},{"pwStepLine":38,"gherkinStepLine":30,"keywordType":"Outcome","textWithKeyword":"Then Admin should see Error message \"Please select your role\"","stepMatchArguments":[{"group":{"start":31,"value":"\"Please select your role\"","children":[{"start":32,"value":"Please select your role","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":41,"pickleLine":32,"tags":["@login","@functional"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin enters the Valid LMS app URL","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is on login Page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":42,"gherkinStepLine":33,"keywordType":"Action","textWithKeyword":"When Admin clicks login in button after selecting an invalid role and entering valid username, password","stepMatchArguments":[]},{"pwStepLine":43,"gherkinStepLine":34,"keywordType":"Outcome","textWithKeyword":"Then Admin should see Error message \"Please select correct role\"","stepMatchArguments":[{"group":{"start":31,"value":"\"Please select correct role\"","children":[{"start":32,"value":"Please select correct role","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":46,"pickleLine":36,"tags":["@login","@functional"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin enters the Valid LMS app URL","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is on login Page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":47,"gherkinStepLine":37,"keywordType":"Action","textWithKeyword":"When Admin clicks login in button after entering a valid credential through keyboard","stepMatchArguments":[]},{"pwStepLine":48,"gherkinStepLine":38,"keywordType":"Outcome","textWithKeyword":"Then Admin should land on home page","stepMatchArguments":[]}]},
  {"pwTestLine":51,"pickleLine":40,"tags":["@login","@functional"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin enters the Valid LMS app URL","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":6,"keywordType":"Context","textWithKeyword":"Given Admin is on login Page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":52,"gherkinStepLine":41,"keywordType":"Action","textWithKeyword":"When Admin clicks login in button after entering a valid credential through mouse","stepMatchArguments":[]},{"pwStepLine":53,"gherkinStepLine":42,"keywordType":"Outcome","textWithKeyword":"Then Admin should land on home page","stepMatchArguments":[]}]},
]; // bdd-data-end