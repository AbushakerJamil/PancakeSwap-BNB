const erc20abi = [
    "function decimals() public view returns (uint8)"
]

const factoryAbi = [
    "function getPair(address tokenA, address tokenB) external view returns (address pair)"
]
const routerAbi = [
    "function getAmountsOut(uint amountIn, address[] calldata path) external view returns (uint[] memory amounts)"
]

const pairAbi = [
    "function token0() external view returns (address)",
    "function token1() external view returns (address)",
    "function getReserves() external view returns (uint112 reserve0, uint112 reserve1, uint32 blockTimestampLast)"

]

module.exports = {
    erc20abi, factoryAbi, pairAbi, routerAbi
}