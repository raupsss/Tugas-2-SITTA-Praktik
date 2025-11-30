var app = new Vue({
    el: '#app',
    data: {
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

        searchKeyword: "",
        trackingResult: null,
        hasSearched: false,

        formDO: {
            nomorDO: "",
            nim: "",
            nama: "",
            ekspedisi: "JNE Regular",
            paketKode: "",
            tanggalKirim: new Date().toISOString().substr(0, 10),
            total: 0
        },
        selectedPaketDetail: null
    },
    mounted() {
        this.generateDoNumber();
    },
    watch: {
        'formDO.paketKode': function(newVal) {
            const paket = this.paketList.find(p => p.kode === newVal);
            if (paket) {
                this.selectedPaketDetail = paket;
                this.formDO.total = paket.harga;
            } else {
                this.selectedPaketDetail = null;
                this.formDO.total = 0;
            }
        },
        dataTracking: function() {
            this.generateDoNumber();
        }
    },
    methods: {
        generateDoNumber() {
            const year = new Date().getFullYear();
            const count = this.dataTracking.length + 1;
            const sequence = count.toString().padStart(3, '0');
            this.formDO.nomorDO = `DO${year}-${sequence}`;
        },

        cariDO() {
            this.hasSearched = true;
            const result = this.dataTracking.find(t => t.nomorDO === this.searchKeyword);
            this.trackingResult = result || null;
        },

        simpanDO() {
            const newOrder = {
                nomorDO: this.formDO.nomorDO,
                nim: this.formDO.nim,
                nama: this.formDO.nama,
                status: "Diproses",
                ekspedisi: this.formDO.ekspedisi,
                tanggalKirim: this.formDO.tanggalKirim,
                paket: this.formDO.paketKode,
                total: this.formDO.total,
                perjalanan: [
                    { waktu: new Date().toLocaleString(), keterangan: "Pesanan dibuat, menunggu kurir." }
                ]
            };

            this.dataTracking.push(newOrder);

            alert(`DO Berhasil dibuat dengan Nomor: ${newOrder.nomorDO}`);

            this.formDO.nim = "";
            this.formDO.nama = "";
            this.formDO.paketKode = "";
            this.selectedPaketDetail = null;
            this.hasSearched = false;
            this.trackingResult = null;

        }
    }
});