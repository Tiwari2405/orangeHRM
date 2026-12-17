# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: loginDataDriven.spec.ts >> Verify login with valid credentials [row 1] @datadriven @master @web
- Location: tests\loginDataDriven.spec.ts:18:3

# Error details

```
Error: expect(received).toBeTruthy()

Received: false
```

# Test source

```ts
  1  | import {test, expect} from "../fixtures/pageFixture";
  2  | import { DataProvider } from "../utils/DataReader";
  3  | import path from 'path';
  4  | 
  5  | interface loginDataRow{
  6  | 
  7  |   testCaseName: string;
  8  |   userName: string;
  9  |   passWord: string;
  10 |   status: string;
  11 | }
  12 | 
  13 | //capturing the login Data from the json file
  14 | const loginData: loginDataRow[] = DataProvider.readJson(path.resolve(__dirname,"../test-Data/loginData.json"));
  15 | 
  16 | loginData.forEach((data, index)=>{
  17 | 
  18 |   test(`Verify login ${data.testCaseName} [row ${index+1}] @datadriven @master @web`, async({loginPage, dashBoard})=>{
  19 | 
  20 |     await loginPage.getUserName(data.userName.trim());
  21 |     await loginPage.getPasword(data.passWord.trim());
  22 |     await loginPage.onClickLoginBtn();
  23 | 
  24 |     if(data.status === "valid"){
> 25 |       expect(await dashBoard.isDashboardVisible()).toBeTruthy();
     |                                                    ^ Error: expect(received).toBeTruthy()
  26 |     }
  27 | 
  28 |     else if(data.status === "invalid Required field"){
  29 |       expect(await loginPage.getEmptyFiledValidationMsg()).toBe("Required");
  30 |     }
  31 | 
  32 |     else{
  33 |       expect(await loginPage.getInvalidCredErrorMsg()).toBeTruthy();
  34 |     }
  35 |   })
  36 | })
  37 | 
  38 | 
```