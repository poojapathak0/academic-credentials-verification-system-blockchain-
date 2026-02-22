@echo off
echo ========================================
echo  Academic Credentials Blockchain System
echo ========================================
echo.

echo [1/3] Starting local blockchain...
echo.
cd contracts
start "Hardhat Node" cmd /k "npx hardhat node"
timeout /t 5 /nobreak > nul

echo [2/3] Deploying smart contracts...
echo.
npx hardhat run scripts/deploy.js --network localhost
if %errorlevel% neq 0 (
    echo.
    echo ERROR: Contract deployment failed!
    echo Make sure the blockchain is running.
    pause
    exit /b 1
)

echo.
echo [3/3] Starting web application...
echo.
cd ..\apps\web
start "Web App" cmd /k "npm run dev"

echo.
echo ========================================
echo  System Started Successfully!
echo ========================================
echo.
echo  Blockchain: http://127.0.0.1:8545
echo  Web App:    http://localhost:3000
echo.
echo  University Dashboard: http://localhost:3000/university
echo  Student Wallet:       http://localhost:3000/student
echo  Verification Portal:  http://localhost:3000/verify
echo.
echo ========================================
echo.
echo Press any key to stop all services...
pause > nul

echo Stopping services...
taskkill /FI "WindowTitle eq Hardhat Node*" /T /F
taskkill /FI "WindowTitle eq Web App*" /T /F
echo Done!
