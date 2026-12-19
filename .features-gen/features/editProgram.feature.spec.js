// Generated from: features\editProgram.feature
import { test } from "../../fixtures/fixtures.js";

test.describe('Edit Program - Functional validation', () => {

  test.beforeEach('Background', async ({ Given, homePageFixture, loginPageFixture }, testInfo) => { if (testInfo.error) return;
    await Given('Admin navigates to program page after logged in', null, { homePageFixture, loginPageFixture }); 
  });
  
  test('Edit icon functionality', { tag: ['@authenticated', '@program', '@functional'] }, async ({ Given, When, Then, programPageFixture }) => { 
    await Given('Admin is on Program page', null, { programPageFixture }); 
    await When('Admin clicks on Edit option for particular program', null, { programPageFixture }); 
    await Then('Admin should see Program Details dialog', null, { programPageFixture }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features\\editProgram.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":10,"pickleLine":7,"tags":["@authenticated","@program","@functional"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given Admin navigates to program page after logged in","isBg":true,"stepMatchArguments":[]},{"pwStepLine":11,"gherkinStepLine":8,"keywordType":"Context","textWithKeyword":"Given Admin is on Program page","stepMatchArguments":[]},{"pwStepLine":12,"gherkinStepLine":9,"keywordType":"Action","textWithKeyword":"When Admin clicks on Edit option for particular program","stepMatchArguments":[]},{"pwStepLine":13,"gherkinStepLine":10,"keywordType":"Outcome","textWithKeyword":"Then Admin should see Program Details dialog","stepMatchArguments":[]}]},
]; // bdd-data-end