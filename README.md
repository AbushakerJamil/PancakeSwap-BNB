# 🥞 PancakeSwap Price Fetch Script (BNB Chain)

A simple Node.js script that fetches token prices from **PancakeSwap** using **Ethers.js v6** and the **BSC (BNB Chain)** RPC provider.

---

## 📸 Project Preview

![Project Overview](./public/panck.PNG)
![Project Overview](./public/pancek2.PNG)

##  Overview

This project interacts with the PancakeSwap Router and Factory smart contracts to:
- Fetch real-time token swap prices.
- Convert between human-readable and on-chain values.
- Understand how `getAmountsOut()` works in DeFi swaps.

---

## 🧩 Tech Stack

- **Node.js**
- **Ethers.js v6**
- **BNB Chain (BSC)**
- **PancakeSwap Smart Contracts**

---

## 📁 Project Structure


- **`abi.js`** → Contains ABIs for ERC20, Factory, Pair, and Router contracts.  
- **`address.js`** → Stores contract addresses (`factoryAddress`, `routerAddress`, `fromAddress`, `toAddress`).  
- **`pricefetch.js`** → Main script to fetch and display token prices.  
- **`package.json`** → Project dependencies and module type configuration.

---

## ⚙️ Setup Instructions

### 1. Clone the Repository
```bash
git clone https://github.com/AbushakerJamil/PancakeSwap-BNB.git
cd pancakeswap-bnb

npm init -y

npm install ethers
