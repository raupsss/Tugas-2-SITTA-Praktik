var app = new Vue({
    el: '#app',
    data: {
        upbjjList: ["Jakarta", "Surabaya", "Makassar", "Padang", "Denpasar", "Bogor"],
        kategoriList: ["MK Wajib", "MK Pilihan", "Praktikum", "Problem-Based"],

        // (Req 4) Menambahkan 10 Data Dummy Baru
        stok: [
            { kode: "EKMA4116", judul: "Pengantar Manajemen", kategori: "MK Wajib", upbjj: "Jakarta", lokasiRak: "R1-A3", harga: 65000, qty: 28, safety: 20, catatanHTML: "<em>Edisi 2024, cetak ulang</em>" },
            { kode: "EKMA4115", judul: "Pengantar Akuntansi", kategori: "MK Wajib", upbjj: "Jakarta", lokasiRak: "R1-A4", harga: 60000, qty: 7, safety: 15, catatanHTML: "<strong>Cover baru</strong>" },
            { kode: "BIOL4201", judul: "Biologi Umum (Praktikum)", kategori: "Praktikum", upbjj: "Surabaya", lokasiRak: "R3-B2", harga: 80000, qty: 12, safety: 10, catatanHTML: "Butuh <u>pendingin</u> untuk kit basah" },
            { kode: "FISIP4001", judul: "Dasar-Dasar Sosiologi", kategori: "MK Pilihan", upbjj: "Makassar", lokasiRak: "R2-C1", harga: 55000, qty: 2, safety: 8, catatanHTML: "Stok <i>menipis</i>, prioritaskan reorder" },
            // Data Baru
            { kode: "STAT4111", judul: "Statistik Sosial", kategori: "MK Wajib", upbjj: "Bogor", lokasiRak: "R5-A1", harga: 55000, qty: 45, safety: 10, catatanHTML: "" },
            { kode: "ADPU4410", judul: "Kebijakan Publik", kategori: "MK Pilihan", upbjj: "Padang", lokasiRak: "R2-B3", harga: 62000, qty: 5, safety: 10, catatanHTML: "<span style='color:red'>Best Seller</span>" },
            { kode: "PANG4322", judul: "Teknologi Pangan", kategori: "Praktikum", upbjj: "Denpasar", lokasiRak: "R4-C2", harga: 75000, qty: 15, safety: 5, catatanHTML: "" },
            { kode: "HKUM4209", judul: "Ilmu Negara", kategori: "MK Wajib", upbjj: "Makassar", lokasiRak: "R1-D5", harga: 50000, qty: 0, safety: 20, catatanHTML: "<b>Kosong dari pusat</b>" },
            { kode: "IPEM4317", judul: "Birokrasi Indonesia", kategori: "MK Pilihan", upbjj: "Jakarta", lokasiRak: "R3-A2", harga: 58000, qty: 30, safety: 15, catatanHTML: "" },
            { kode: "LUHT4212", judul: "Psikologi Belajar", kategori: "Problem-Based", upbjj: "Surabaya", lokasiRak: "R6-B1", harga: 67000, qty: 8, safety: 10, catatanHTML: "" },
            { kode: "SKOM4316", judul: "Komunikasi Antar Budaya", kategori: "MK Wajib", upbjj: "Bogor", lokasiRak: "R5-C3", harga: 60000, qty: 22, safety: 10, catatanHTML: "" },
            { kode: "LING1101", judul: "Linguistik Umum", kategori: "MK Pilihan", upbjj: "Padang", lokasiRak: "R2-A4", harga: 53000, qty: 18, safety: 12, catatanHTML: "" },
            { kode: "BIOL4317", judul: "Ekologi Manusia", kategori: "Praktikum", upbjj: "Jakarta", lokasiRak: "R3-C1", harga: 82000, qty: 4, safety: 8, catatanHTML: "<i>Kit rentan pecah</i>" },
            { kode: "ISIP4216", judul: "Metode Penelitian Sosial", kategori: "MK Wajib", upbjj: "Surabaya", lokasiRak: "R6-D2", harga: 59000, qty: 50, safety: 25, catatanHTML: "" }
        ],

        // State UI
        filterUpbjj: "",
        filterKategori: "",
        onlyReorder: false,
        sortKey: 'judul',
        sortDesc: false,

        // Modal State
        showModal: false,
        isEditMode: false,

        form: { kode: "", judul: "", kategori: "", upbjj: "", lokasiRak: "", qty: 0, safety: 0, catatanHTML: "", harga: 0 }
    },
    computed: {
        processedStok: function() {
            let result = this.stok;

            // Filter
            if (this.filterUpbjj) result = result.filter(item => item.upbjj === this.filterUpbjj);
            if (this.filterUpbjj && this.filterKategori) result = result.filter(item => item.kategori === this.filterKategori);
            if (this.onlyReorder) result = result.filter(item => item.qty < item.safety || item.qty === 0);

            // Sorting
            return result.sort((a, b) => {
                let valA = a[this.sortKey];
                let valB = b[this.sortKey];

                if (this.sortKey === 'status') {
                    const getStatusVal = (item) => {
                        if (item.qty === 0) return 0;
                        if (item.qty < item.safety) return 1;
                        return 2;
                    };
                    valA = getStatusVal(a);
                    valB = getStatusVal(b);
                } else if (typeof valA === 'string') {
                    valA = valA.toLowerCase();
                    valB = valB.toLowerCase();
                }

                if (valA < valB) return this.sortDesc ? 1 : -1;
                if (valA > valB) return this.sortDesc ? -1 : 1;
                return 0;
            });
        }
    },
    watch: {
        filterUpbjj: function() { this.filterKategori = ""; }
    },
    methods: {
        getStatusText(qty, safety) {
            if (qty === 0) return "KOSONG";
            if (qty < safety) return "MENIPIS";
            return "AMAN";
        },
        getStatusClass(qty, safety) {
            if (qty === 0) return "status-danger";
            if (qty < safety) return "status-warning";
            return "status-aman";
        },

        sortBy(key) {
            if (this.sortKey === key) {
                this.sortDesc = !this.sortDesc;
            } else {
                this.sortKey = key;
                this.sortDesc = false;
            }
        },
        getArrowClass(key) {
            if (this.sortKey === key) return this.sortDesc ? 'arrow desc' : 'arrow asc';
            return 'arrow';
        },

        // --- Modal & CRUD Methods ---
        bukaModalTambah() {
            this.form = { kode: "", judul: "", kategori: "", upbjj: "", lokasiRak: "", qty: 0, safety: 0, catatanHTML: "", harga: 0 };
            this.isEditMode = false;
            this.showModal = true;
        },

        editData(item) {
            this.form = { ...item };
            this.isEditMode = true;
            this.showModal = true;
        },

        tutupModal() {
            this.showModal = false;
        },

        simpanData() {
            if (this.isEditMode) {
                const index = this.stok.findIndex(item => item.kode === this.form.kode);
                if (index !== -1) {
                    Vue.set(this.stok, index, { ...this.form });
                    alert("Data Berhasil Diperbarui!");
                }
            } else {
                const exist = this.stok.find(item => item.kode === this.form.kode);
                if (exist) {
                    alert("Gagal: Kode Barang sudah ada!");
                    return;
                }
                const newData = { ...this.form, harga: 50000 };
                this.stok.push(newData);
                alert("Data Berhasil Ditambahkan!");
            }
            this.tutupModal();
        },

        hapusData(item) {
            if (confirm(`Yakin ingin menghapus ${item.judul}?`)) {
                this.stok = this.stok.filter(data => data.kode !== item.kode);
            }
        },

        resetFilter() {
            this.filterUpbjj = "";
            this.filterKategori = "";
            this.onlyReorder = false;
            this.sortKey = "judul";
            this.sortDesc = false;
        }
    }
});