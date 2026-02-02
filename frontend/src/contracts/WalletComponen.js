import { ethers } from 'ethers';
import { useState } from 'react';

function App() {
  const [account, setAccount] = useState('');
  const [balance, setBalance] = useState('');

  const connectWallet = async () => {
    if (window.ethereum) {
      try {
        // Menggunakan BrowserProvider untuk ethers v6
        const provider = new ethers.BrowserProvider(window.ethereum);
        const accounts = await provider.send("eth_requestAccounts", []);
        const signer = await provider.getSigner();
        const address = await signer.getAddress();
        
        const balanceWei = await provider.getBalance(address);
        const balanceEth = ethers.formatEther(balanceWei);

        setAccount(address);
        setBalance(balanceEth);
      } catch (error) {
        console.error("Error connecting wallet:", error);
        alert("Gagal menghubungkan wallet.");
      }
    } else {
      alert("Silakan instal MetaMask!");
    }
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h2>Web3 Donation App</h2>
      <button onClick={connectWallet} style={{ padding: '10px', cursor: 'pointer' }}>
        {account ? `Connected: ${account.substring(0, 6)}...${account.substring(38)}` : "Connect MetaMask"}
      </button>
      
      {account && (
        <div style={{ marginTop: '20px', border: '1px solid #ccc', padding: '10px', borderRadius: '8px' }}>
          <p><strong>Wallet Address:</strong> {account}</p>
          <p><strong>Balance:</strong> {balance} ETH</p>
        </div>
      )}
    </div>
  );
}

export default App;