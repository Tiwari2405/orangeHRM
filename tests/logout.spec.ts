import {test, expect} from "../fixtures/pageFixture";
import dotenv from 'dotenv';
dotenv.config();

test(`Verify logout @web @e2e`, async({loginPage, dashBoard})=>{

    //First login with existing credentials
    await loginPage.getUserName(process.env.USER!);
    await loginPage.getPasword(process.env.PASS!);
    await loginPage.onClickLoginBtn();

    //after login click on logout button
    await dashBoard.onClickLogOut();

    //verify it redirects to login page
    expect(await loginPage.isLoginHeadingPresent()).toBe("Login");
});