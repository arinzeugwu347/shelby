import { useState, useCallback, useEffect } from "react";
import { useWallet } from "@aptos-labs/wallet-adapter-react";
import { useUploadBlobs } from "@shelby-protocol/react";
import { shelbyClient } from "../lib/shelby";
import { toast } from "sonner";
import { createBlobKey, getShelbyBlobExplorerUrl } from "@shelby-protocol/sdk/browser";
import { Network } from "@aptos-labs/ts-sdk";

interface UploadHistoryItem {
    name: string;
    url: string;
    timestamp: number;
}

export function FileUpload() {
    const { account, signAndSubmitTransaction, connected } = useWallet();
    const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
    const [uploadHistory, setUploadHistory] = useState<UploadHistoryItem[]>([]);

    useEffect(() => {
        const saved = localStorage.getItem("shelby_uploads");
        if (saved) {
            try {
                setUploadHistory(JSON.parse(saved));
            } catch (e) {
                console.error("Failed to parse upload history", e);
            }
        }
    }, []);

    const uploadBlobs = useUploadBlobs({
        client: shelbyClient,
        onSuccess: () => {
            // Success handled in mutate's onSuccess to access variables if needed, 
            // but here we just clear selection. 
            // The main logic is moved to mutate's onSuccess or handled after mutateAsync if we reused it.
            // However, useUploadBlobs mutation onSuccess doesn't give us the variables easily in the hook definition 
            // without generic typing which might be complex. 
            // Let's handle the history update in the handleUpload function after successful mutation if possible, 
            // or use the onSuccess callback here if we can derive the info.
            // Actually, `onSuccess` here receives `data` and `variables`.
            setSelectedFiles([]);
        },
        onError: (error) => {
            toast.error(`Upload failed: ${error.message}`);
        },
    });

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = Array.from(e.target.files || []);
        setSelectedFiles(files);
    };

    const handleUpload = useCallback(async () => {
        if (!connected || !account || !signAndSubmitTransaction) {
            toast.error("Please connect your wallet first");
            return;
        }

        if (selectedFiles.length === 0) {
            toast.error("Please select at least one file");
            return;
        }

        const toastId = toast.loading("Preparing files...");

        try {
            // Convert files to Uint8Array and calculate IDs
            const blobs = await Promise.all(
                selectedFiles.map(async (file) => {
                    const arrayBuffer = await file.arrayBuffer();
                    const blobData = new Uint8Array(arrayBuffer);
                    return {
                        blobName: file.name,
                        blobData,
                    };
                }),
            );

            // Set expiration time to 7 days from now (in microseconds)
            const expirationMicros = (Date.now() * 1000) + (7 * 24 * 60 * 60 * 1000 * 1000);

            // Upload the blobs to the Shelby network
            uploadBlobs.mutate({
                signer: {
                    // @ts-ignore - The wallet adapter type might differ slightly from SDK expectation
                    account: account.accountAddress || account.address,
                    signAndSubmitTransaction
                },
                blobs,
                expirationMicros,
            }, {
                onSuccess: async () => {
                    toast.dismiss(toastId);
                    toast.success("Files uploaded successfully!");

                    // Generate stats and update history
                    const newHistoryItems: UploadHistoryItem[] = [];

                    for (const blob of blobs) {
                        try {
                            createBlobKey({
                                account: account.address.toString(),
                                blobName: blob.blobName,
                            });

                            const url = getShelbyBlobExplorerUrl(
                                Network.SHELBYNET,
                                account.address.toString(),
                                blob.blobName
                            );

                            newHistoryItems.push({
                                name: blob.blobName,
                                url,
                                timestamp: Date.now()
                            });
                        } catch (e) {
                            console.error("Failed to generate blob key/url", e);
                        }
                    }

                    setUploadHistory(prev => {
                        const updated = [...newHistoryItems, ...prev].slice(0, 2);
                        localStorage.setItem("shelby_uploads", JSON.stringify(updated));
                        return updated;
                    });
                },
                onError: (error) => {
                    toast.dismiss(toastId);
                    toast.error(`Upload failed: ${error.message}`);
                }
            });
        } catch (error: any) {
            toast.dismiss(toastId);
            toast.error(`Preparation failed: ${error.message}`);
        }
    }, [connected, account, signAndSubmitTransaction, selectedFiles, uploadBlobs]);

    return (
        <div className="w-full max-w-2xl mx-auto space-y-8">
            <div className="p-8 bg-gray-900 border border-gray-800 rounded-2xl shadow-2xl">
                <h2 className="text-2xl font-bold text-white mb-6">Upload Files to Shelby</h2>

                {!connected && (
                    <div className="p-8 border-2 border-dashed border-gray-700 rounded-xl bg-gray-850 text-center">
                        <p className="text-gray-400">Please connect your wallet to upload files to the Aptos Shelby network.</p>
                    </div>
                )}

                {connected && (
                    <div className="space-y-6">
                        <div className="space-y-2">
                            <label className="block text-sm font-medium text-gray-300">
                                Select Files
                            </label>
                            <div className="flex items-center justify-center w-full">
                                <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-gray-700 border-dashed rounded-lg cursor-pointer bg-gray-800 hover:bg-gray-750 transition-colors">
                                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                        <svg className="w-8 h-8 mb-4 text-gray-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 16">
                                            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2" />
                                        </svg>
                                        <p className="mb-2 text-sm text-gray-400"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                                        <p className="text-xs text-gray-500">Multiple files allowed</p>
                                    </div>
                                    <input type="file" className="hidden" multiple onChange={handleFileSelect} />
                                </label>
                            </div>
                        </div>

                        {selectedFiles.length > 0 && (
                            <div className="bg-gray-850 border border-gray-700 rounded-lg overflow-hidden">
                                <div className="px-4 py-3 border-b border-gray-700 bg-gray-800">
                                    <h3 className="text-sm font-medium text-gray-300">Selected Files ({selectedFiles.length})</h3>
                                </div>
                                <ul className="divide-y divide-gray-700 max-h-48 overflow-y-auto">
                                    {selectedFiles.map((file, index) => (
                                        <li key={index} className="px-4 py-3 flex justify-between items-center text-sm">
                                            <span className="text-gray-300 truncate max-w-[200px]">{file.name}</span>
                                            <span className="text-gray-500">{(file.size / 1024).toFixed(2)} KB</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        <button
                            onClick={handleUpload}
                            disabled={uploadBlobs.isPending || selectedFiles.length === 0}
                            className={`w-full py-3 px-4 rounded-lg font-bold text-white transition-all transform active:scale-[0.98] ${uploadBlobs.isPending || selectedFiles.length === 0
                                ? "bg-gray-700 cursor-not-allowed text-gray-500"
                                : "bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 shadow-lg shadow-indigo-500/20"
                                }`}
                        >
                            {uploadBlobs.isPending ? (
                                <span className="flex items-center justify-center gap-2">
                                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    Uploading to Shelby...
                                </span>
                            ) : "Upload Files to Shelby"}
                        </button>
                    </div>
                )}
            </div>

            {/* Recent Uploads Section */}
            {uploadHistory.length > 0 && (
                <div className="p-8 bg-gray-900 border border-gray-800 rounded-2xl shadow-2xl">
                    <h3 className="text-xl font-bold text-white mb-4">Recent Uploads</h3>
                    <div className="space-y-4">
                        {uploadHistory.map((item, index) => (
                            <div key={index} className="flex items-center justify-between p-4 bg-gray-800 rounded-lg border border-gray-700">
                                <div>
                                    <p className="text-sm font-medium text-white truncate max-w-[200px] sm:max-w-xs">{item.name}</p>
                                    <p className="text-xs text-gray-400">{new Date(item.timestamp).toLocaleString()}</p>
                                </div>
                                <a
                                    href={item.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="px-3 py-1.5 text-xs font-semibold text-indigo-300 bg-indigo-900/30 rounded border border-indigo-800 hover:bg-indigo-900/50 transition-colors"
                                >
                                    View in Explorer
                                </a>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
