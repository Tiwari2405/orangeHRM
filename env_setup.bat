@echo off
echo ==========================================
echo   Environment Setup - Playwright
echo ==========================================
echo.

echo [1/4] Installing test data and date/time packages...
call npm install dotenv @faker-js/faker luxon
if errorlevel 1 goto :error

echo.
echo [2/4] Installing API and data validation packages...
call npm install ajv csv-parse xlsx mysql2
if errorlevel 1 goto :error

echo.
echo [3/4] Installing accessibility and Allure reporting packages...
call npm install @axe-core/playwright allure-playwright
if errorlevel 1 goto :error

echo.
echo [4/4] Installing Node.js types and Playwright browsers...
call npm install -D @types/node
if errorlevel 1 goto :error

call npx playwright install
if errorlevel 1 goto :error

echo.
echo ==========================================
echo   Environment setup completed successfully!
echo ==========================================
pause
exit /b 0

:error
echo.
echo ERROR: Installation failed. Check the error above.
pause
exit /b 1
