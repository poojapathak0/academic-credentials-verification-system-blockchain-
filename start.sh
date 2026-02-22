#!/bin/bash

echo "========================================"
echo " Academic Credentials Blockchain System"
echo "========================================"
echo ""

echo "[1/3] Starting local blockchain..."
cd contracts
npx hardhat node &
BLOCKCHAIN_PID=$!
sleep 5

echo ""
echo "[2/3] Deploying smart contracts..."
npx hardhat run scripts/deploy.js --network localhost
if [ $? -ne 0 ]; then
    echo ""
    echo "ERROR: Contract deployment failed!"
    echo "Make sure the blockchain is running."
    kill $BLOCKCHAIN_PID
    exit 1
fi

echo ""
echo "[3/3] Starting web application..."
cd ../apps/web
npm run dev &
WEB_PID=$!

echo ""
echo "========================================"
echo " System Started Successfully!"
echo "========================================"
echo ""
echo " Blockchain: http://127.0.0.1:8545"
echo " Web App:    http://localhost:3000"
echo ""
echo " University Dashboard: http://localhost:3000/university"
echo " Student Wallet:       http://localhost:3000/student"
echo " Verification Portal:  http://localhost:3000/verify"
echo ""
echo "========================================"
echo ""
echo "Press Ctrl+C to stop all services..."

# Wait for Ctrl+C
trap "kill $BLOCKCHAIN_PID $WEB_PID; exit" INT
wait
