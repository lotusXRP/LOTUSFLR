name: Deploy Smart Contract

on:
  push:
    branches:
      - main
  workflow_dispatch:
    inputs:
      network:
        description: "Network to deploy (Coston2, Coston, Mainnet)"
        required: true
        default: "Coston2"

jobs:
  deploy:
    runs-on: ubuntu-latest

    steps:
      - name: Checkout Repository
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 18

      - name: Install Dependencies
        run: npm install ethers dotenv

      - name: Setup Environment Variables
        run: |
          echo "NETWORK=${{ github.event.inputs.network || 'Coston2' }}" >> $GITHUB_ENV
          echo "PRIVATE_KEY=${{ secrets.PRIVATE_KEY }}" >> $GITHUB_ENV
          echo "RPC_URL_Coston2=${{ secrets.RPC_URL_Coston2 }}" >> $GITHUB_ENV
          echo "RPC_URL_Coston=${{ secrets.RPC_URL_Coston }}" >> $GITHUB_ENV
          echo "RPC_URL_Mainnet=${{ secrets.RPC_URL_Mainnet }}" >> $GITHUB_ENV

      - name: Deploy Contract
        run: npx ts-node deploy.ts

      - name: Upload Deployment Details
        uses: actions/upload-artifact@v4
        with:
          name: deployment-details
          path: deployment-details.json