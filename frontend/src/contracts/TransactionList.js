import React, { useEffect, useState } from 'react';

function TransactionList() {
    const [transactions, setTransactions] = useState([]);

    useEffect(() => {
        // Memanggil API Backend (pastikan server.js sudah jalan di port 5000)
        fetch('http://localhost:5000/api/transactions')
            .then(res => res.json())
            .then(res => {
                if(res.success) setTransactions(res.data);
            })
            .catch(err => console.error("Gagal ambil data API:", err));
    }, []);

    return (
        <div style={{ marginTop: '20px' }}>
            <h3>Daftar Transaksi (Dari API Backend)</h3>
            <table border="1" style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Dari</th>
                        <th>Jumlah</th>
                        <th>Waktu</th>
                    </tr>
                </thead>
                <tbody>
                    {transactions.map(tx => (
                        <tr key={tx.id}>
                            <td>{tx.id}</td>
                            <td>{tx.from}</td>
                            <td>{tx.amount}</td>
                            <td>{tx.timestamp}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default TransactionList;