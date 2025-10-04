import { TezosToolkit } from "@taquito/taquito";
import { InMemorySigner } from "@taquito/signer";

async function activateAccount() {
  try {
    // RPC cho Ghostnet (testnet hiện tại của Tezos)
    const rpc = "https://rpc.ghostnet.teztnets.com";
    const Tezos = new TezosToolkit(rpc);

    // ⚠️ Đặt private key testnet ở đây (bắt đầu bằng edsk...)
    const secretKey = "edskReDvo8FCku8eskFixeDfkgKXBTcNJ1QciNyQQLXLjzcVKW4vLuFBfPc6Hmg5ofoQUpVJHwgKEiU4YdA5fxFxD3sPrdwgZQ"; 

    // Gắn signer vào Tezos toolkit
    Tezos.setProvider({ signer: await InMemorySigner.fromSecretKey(secretKey) });

    // Kiểm tra địa chỉ ví từ private key
    const pkh = await Tezos.signer.publicKeyHash();
    console.log("🔑 Account:", pkh);

    // Kiểm tra balance
    const balance = await Tezos.tz.getBalance(pkh);
    console.log(`💰 Balance: ${balance.toNumber() / 1_000_000} XTZ`);

    console.log("✅ Account is ready to use on Ghostnet!");
  } catch (error) {
    console.error("❌ Error activating account:", error);
  }
}

activateAccount();
