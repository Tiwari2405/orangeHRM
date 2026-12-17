import {test, expect} from "../fixtures/pageFixture";
import { DataProvider } from "../utils/DataReader";
import path from 'path';

interface loginDataRow{

  testCaseName: string;
  userName: string;
  passWord: string;
  status: string;
}

//capturing the login Data from the json file
const loginData: loginDataRow[] = DataProvider.readJson(path.resolve(__dirname,"../test-Data/loginData.json"));

loginData.forEach((data, index)=>{

  test(`Verify login ${data.testCaseName} [row ${index+1}] @datadriven @master @web @e2e`, async({loginPage, dashBoard})=>{

    await loginPage.getUserName(data.userName.trim());
    await loginPage.getPasword(data.passWord.trim());
    await loginPage.onClickLoginBtn();

    if(data.status === "valid"){
      expect(await dashBoard.isDashboardVisible()).toEqual("Admin");
    }

    else if(data.status === "invalid Required field"){
      expect(await loginPage.getEmptyFiledValidationMsg()).toBe("Required");
    }

    else{
      expect(await loginPage.getInvalidCredErrorMsg()).toBeTruthy();
    }
  })
})

