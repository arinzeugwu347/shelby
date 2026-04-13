import { useWallet } from "@aptos-labs/wallet-adapter-react";

export function WalletConnection() {
    const { connect, disconnect, connected, account } = useWallet();

    if (connected && account) {
        return (
            <div className="flex items-center gap-4 bg-gray-800 p-3 rounded-lg border border-gray-700">
                <div className="text-sm">
                    <p className="text-green-400 font-medium text-xs uppercase tracking-wider">Connected</p>
                    <p className="text-gray-300 font-mono">
                        {account.address.toString().slice(0, 6)}...{account.address.toString().slice(-4)}
                    </p>
                </div>
                <button
                    onClick={() => disconnect()}
                    className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-md transition-all text-sm font-semibold active:transform active:scale-95"
                >
                    Disconnect
                </button>
            </div>
        );
    }

    return (
        <div className="flex flex-col items-end gap-2">
            <p className="text-gray-400 text-sm italic">Connect your wallet to start uploading</p>
            <button
                onClick={() => connect("Petra" as any)}
                className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg shadow-lg shadow-indigo-500/30 transition-all font-bold active:transform active:scale-95"
            >
                Connect Wallet
            </button>
        </div>
    );
}
