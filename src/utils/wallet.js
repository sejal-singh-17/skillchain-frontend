import { BrowserProvider } from "ethers";

export const connectWallet = async () => {
  if (!window.ethereum) {
    alert("MetaMask not installed");
    return null;
  }

  // ethers v6 way
  const provider = new BrowserProvider(window.ethereum);

  // ask MetaMask to connect
  await provider.send("eth_requestAccounts", []);

  // get signer
  const signer = await provider.getSigner();

  // get wallet address
  const address = await signer.getAddress();

  return address;
};
