var app = new Vue({
    el: '#app',
    data: {
        // Data Referensi
        pengirimanList: [
            { kode: "JNE Regular", nama: "JNE Regular (3-5 hari)" },
            { kode: "JNE Express", nama: "JNE Express (1-2 hari)" },
            { kode: "Pos Kilat", nama: "Pos Kilat Khusus" }
        ],
        paketList: [
            { kode: "PAKET-UT-001", nama: "PAKET IPS Dasar", isi: ["EKMA4116","EKMA4115"], harga: 120000 },
            { kode: "PAKET-UT-002", nama: "PAKET IPA Dasar", isi: ["BIOL4201","FISIP4001"], harga: 140000 },
            { kode: "PAKET-UT-003", nama: "PAKET Hukum", isi: ["HKUM4201","HKUM4202"], harga: 135000 }
        ],

        // Data Tracking (Simulasi Database)
        // Kita ubah struktur dari object key ke array of objects agar lebih mudah diolah di Vue untuk search
        dataTracking: [
            {
                nomorDO: "DO2025-001",
                nim: "123456789",
                nama: "Rina Wulandari",
                status: "Dalam Perjalanan",
                ekspedisi: "JNE Regular",
                tanggalKirim: "2025-08-25",
                paket: "PAKET-UT-001",
                total: 120000,
                perjalanan: [
                    { waktu: "2025-08-25 10:12:20", keterangan: "Penerimaan di Loket: TANGSEL" },
                    { waktu: "2025-08-25 14:07:56", keterangan: "Tiba di Hub: JAKSEL" }
                ]
            }
        ],

        // State Pencarian
        searchKeyword: "",
        trackingResult: null,
        hasSearched: false,

        // State Form Input
        formDO: {
            nomorDO: "", // Akan di-generate
            nim: "",
            nama: "",
            ekspedisi: "JNE Regular",
            paketKode: "",
            tanggalKirim: new Date().toISOString().substr(0, 10), // Default hari ini [cite: 182]
            total: 0
        },
        selectedPaketDetail: null
    },
    mounted() {
        this.generateDoNumber();
    },
    watch: {
        // Watcher 1: Memantau perubahan Paket di form input [cite: 207]
        'formDO.paketKode': function(newVal) {
            // Cari detail paket berdasarkan kode
            const paket = this.paketList.find(p => p.kode === newVal);
            if (paket) {
                this.selectedPaketDetail = paket;
                this.formDO.total = paket.harga; // Update harga otomatis [cite: 183]
            } else {
                this.selectedPaketDetail = null;
                this.formDO.total = 0;
            }
        },
        // Watcher 2: Memantau list data tracking, jika ada penambahan, generate nomor baru
        dataTracking: function() {
            this.generateDoNumber();
        }
    },
    methods: {
        // Generate Nomor DO: DO{Tahun}-{Sequence} [cite: 169-175]
        generateDoNumber() {
            const year = new Date().getFullYear();
            // Hitung jumlah data saat ini + 1
            const count = this.dataTracking.length + 1;
            // Format 3 digit (001, 002, dst)
            const sequence = count.toString().padStart(3, '0');
            this.formDO.nomorDO = `DO${year}-${sequence}`;
        },

        // Cari DO
        cariDO() {
            this.hasSearched = true;
            // Mencari di array dataTracking
            const result = this.dataTracking.find(t => t.nomorDO === this.searchKeyword);
            this.trackingResult = result || null;
        },

        // Simpan DO Baru
        simpanDO() {
            // Buat object data baru
            const newOrder = {
                nomorDO: this.formDO.nomorDO,
                nim: this.formDO.nim,
                nama: this.formDO.nama,
                status: "Diproses", // Status awal
                ekspedisi: this.formDO.ekspedisi,
                tanggalKirim: this.formDO.tanggalKirim,
                paket: this.formDO.paketKode,
                total: this.formDO.total,
                perjalanan: [
                    { waktu: new Date().toLocaleString(), keterangan: "Pesanan dibuat, menunggu kurir." }
                ]
            };

            // Push ke 'database' array
            this.dataTracking.push(newOrder);

            alert(`DO Berhasil dibuat dengan Nomor: ${newOrder.nomorDO}`);

            // Reset Form (kecuali Tanggal)
            this.formDO.nim = "";
            this.formDO.nama = "";
            this.formDO.paketKode = "";
            this.selectedPaketDetail = null;
            this.hasSearched = false;
            this.trackingResult = null;

            // Nomor DO akan otomatis terupdate via mounted/watcher saat array berubah
        }
    }
});