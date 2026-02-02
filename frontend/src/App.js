import React, { useState, useEffect } from 'react';
import { ethers } from 'ethers';

// 1. Masukkan data hasil Deploy Remix Anda di sini
const CONTRACT_ADDRESS = "0x12dEeA6dFe2b939410a75900eBC519EabEFe0260"; 
const CONTRACT_ABI = [
  "function getDonorCount() public view returns (uint256)",
  "function totalDonations() public view returns (uint256)"
];

function App() {
  const [account, setAccount] = useState('');
  const [balance, setBalance] = useState('');
  const [donorCount, setDonorCount] = useState('0');
  const [apiData, setApiData] = useState([]);

  // A. FUNGSI KONEKSI WALLET & KONTRAK (Blockchain)
  const connectWallet = async () => {
    if (window.ethereum) {
      try {
        const provider = new ethers.BrowserProvider(window.ethereum);
        const accounts = await provider.send("eth_requestAccounts", []);
        const signer = await provider.getSigner();
        const address = await signer.getAddress();
        
        // Ambil Saldo
        const balanceWei = await provider.getBalance(address);
        
        setAccount(address);
        setBalance(ethers.formatEther(balanceWei));

        // Ambil Data dari Smart Contract (Integrasi Poin 3)
        const contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, provider);
        const count = await contract.getDonorCount();
        setDonorCount(count.toString());

      } catch (error) {
        alert("Gagal terhubung ke wallet!");
      }
    } else {
      alert("Install MetaMask!");
    }
  };

  // B. FUNGSI AMBIL DATA DARI BACKEND (Node.js API)
  useEffect(() => {
    fetch('http://localhost:5000/api/transactions')
      .then(res => res.json())
      .then(result => {
        if (result.success) setApiData(result.data);
      })
      .catch(err => console.error("Backend belum jalan?", err));
  }, []);

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: 'auto', fontFamily: 'Arial' }}>
      <h1>Dashboard Donasi Web3</h1>

      {/* Bagian Wallet */}
      <div style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '10px' }}>
        <button onClick={connectWallet} style={{ padding: '10px 20px', cursor: 'pointer' }}>
          {account ? "Wallet Terhubung" : "Connect MetaMask"}
        </button>
        {account && (
          <div style={{ marginTop: '10px' }}>
            <p><strong>Alamat:</strong> {account}</p>
            <p><strong>Saldo:</strong> {balance} ETH</p>
            <p><strong>Total Donatur di Kontrak:</strong> {donorCount} orang</p>
          </div>
        )}
      </div>

      {/* Bagian Table API (Backend) */}
      <div style={{ marginTop: '30px' }}>
        <h3>Riwayat Transaksi (Backend API)</h3>
        <table border="1" style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ backgroundColor: '#f2f2f2' }}>
              <th>ID</th>
              <th>Dari</th>
              <th>Jumlah</th>
            </tr>
          </thead>
          <tbody>
            {apiData.map(tx => (
              <tr key={tx.id}>
                <td>{tx.id}</td>
                <td>{tx.from}</td>
                <td>{tx.amount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;