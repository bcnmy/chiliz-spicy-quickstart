import { createPublicClient, http } from "viem";
import { spicy } from "viem/chains";

async function main() {
    const publicClient = createPublicClient({
        chain: spicy,
        transport: http("https://spicy-rpc.chiliz.com"),
    });

    console.log("Fetching fee history for Chiliz Spicy chain...");
    
    const feeHistory = await publicClient.getFeeHistory({
        blockCount: 4,
        rewardPercentiles: [25, 50, 75],
        blockTag: "pending"
    });

    console.log("\nFee History Result:");
    console.log(JSON.stringify(feeHistory, (key, value) =>
        typeof value === 'bigint' ? value.toString() : value
    , 2));
}

main().catch(console.error);
