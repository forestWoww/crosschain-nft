const { task } = require("hardhat/config")

task("check-wnft")
    .addParam("tokenid", "tokenid to check")
    .setAction(async(taskArgs, hre) => {
    const tokenId = taskArgs.tokenid
    const {firstAccount} = await getNamedAccounts()
    const nft = await ethers.getContract("WrappedNFT", firstAccount)

    console.log("checking status of ERC-721")
    const totalSupply = await nft.totalSupply()
    console.log(`there are ${totalSupply} tokens under the collection`)
    for(let tokenId = 0; tokenId < totalSupply; tokenId++) {
        const owner = await nft.ownerOf(tokenId)
        console.log(`TokenId: ${tokenId}, Owner is ${owner}`)
    }

})

module.exports = {}