import { BrowserProvider, Contract } from "ethers";

// TODO: replace after blockchain member gives ABI
import abi from "../abi/SkillChainExchange.json";

// TODO: replace after deployment
const CONTRACT_ADDRESS = "0x0000000000000000000000000000000000000000";

export const getContract = async () => {
  if (!window.ethereum) return null;

  const provider = new BrowserProvider(window.ethereum);
  const signer = await provider.getSigner();

  return new Contract(CONTRACT_ADDRESS, abi, signer);
};
