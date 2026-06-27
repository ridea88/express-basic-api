const express = require('express');
const app = express();
const PORT = 3000;

// Middleware agar Express bisa membaca data format JSON yang dikirim lewat cURL
app.use(express.json());

// Simulasi Database di dalam memori
let items = [
    { id: 1, name: "Item Pertama" },
    { id: 2, name: "Item Kedua" }
];

// 1. GET: Mengambil semua data
app.get('/api/items', (req, res) => {
    res.json({ message: "Berhasil mengambil semua data", data: items });
});

// 2. GET dengan ID: Mengambil satu data spesifik
app.get('/api/items/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const item = items.find(i => i.id === id);
    if (!item) return res.status(404).json({ error: "Data tidak ditemukan!" });
    res.json({ message: "Data ditemukan", data: item });
});

// 3. POST: Menambahkan data baru
app.post('/api/items', (req, res) => {
    if (!req.body.name) {
        return res.status(400).json({ error: "Gagal! Parameter 'name' wajib diisi." });
    }
    const newItem = {
        id: items.length + 1,
        name: req.body.name
    };
    items.push(newItem);
    res.status(201).json({ message: "Data berhasil ditambahkan", data: newItem });
});

// 4. PUT: Memperbarui data yang ada
app.put('/api/items/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const item = items.find(i => i.id === id);
    if (!item) return res.status(404).json({ error: "Data tidak ditemukan!" });

    if (!req.body.name) return res.status(400).json({ error: "Nama baru wajib diisi" });
    
    item.name = req.body.name;
    res.json({ message: "Data berhasil diperbarui", data: item });
});

// 5. DELETE: Menghapus data
app.delete('/api/items/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = items.findIndex(i => i.id === id);
    if (index === -1) return res.status(404).json({ error: "Data tidak ditemukan!" });

    const deletedItem = items.splice(index, 1);
    res.json({ message: "Data berhasil dihapus", data: deletedItem[0] });
});

app.listen(PORT, () => {
    console.log(`Server API berjalan di http://localhost:${PORT}`);
});
