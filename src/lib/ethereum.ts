import { mnemonicToSeedSync } from "bip39";
import { HDNodeWallet } from "ethers";

export function deriveETHWallet(mnemonic: string, index: number) {
    const seed = mnemonicToSeedSync(mnemonic);
    const hdNode = HDNodeWallet.fromSeed(seed);
    const child = hdNode.derivePath(`m/44'/60'/${index}'/0'`);
    return { address: child.address, privateKey: child.privateKey };
}
