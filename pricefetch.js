import { ethers } from "ethers";
import { factoryAddress, routerAddress, fromAddress, toAddress } from "./address.js";
import { erc20abi, factoryAbi, pairAbi, routerAbi } from "./abi.js";

const provider = new ethers.JsonRpcProvider("https://bsc-dataseed.bnbchain.org");

const factoryInstance = new ethers.Contract(factoryAddress, factoryAbi, provider);
const routerInstance = new ethers.Contract(routerAddress, routerAbi, provider);

const fetchInstance = async (humanFormat) => {
    try {
        const token1 = new ethers.Contract(fromAddress, erc20abi, provider);
        const token2 = new ethers.Contract(toAddress, erc20abi, provider);

        const decimals1 = await token1.decimals();
        const decimals2 = await token2.decimals();

        const amountIn = ethers.parseUnits(humanFormat, decimals1);

        const amountsOut = await routerInstance.getAmountsOut(amountIn, [
            fromAddress,
            toAddress,
        ]);

        const humanOutput = ethers.formatUnits(amountsOut[1], decimals2);

        console.log(`Input: ${humanFormat}`);
        console.log(`Estimated Output: ${humanOutput}`);
    } catch (err) {
        console.error("Error fetching data:", err);
    }
};

let humanFormat = "100";
fetchInstance(humanFormat);
