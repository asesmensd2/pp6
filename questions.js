const questions = [
    // Kelompok Soal 1: Pengamalan Pancasila
    {
        soal: "Menghormati Ayah sebagai kepala keluarga mencerminkan pengamalan sila ... Pancasila.",
        gambar: "",
        pilihan: [
            "Empat",
            "Tiga",
            "Dua",
            "Satu"
        ],
        jawabanBenar: "Dua"
    },
    {
        // Soal ini aslinya merujuk pada "gambar di samping" yang tidak disertakan. Saya akan menyisipkan placeholder gambar.
        soal: "Sikap yang sesuai dengan pengamalan pancasila yang dilambangkan dengan gambar di samping adalah ....",
        gambar: "https://i.ibb.co.com/1tbMBtKQ/images26219.jpg", // Placeholder untuk gambar Rantai Emas
        pilihan: [
            "Memberikan sedekah untuk fakir miskin",
            "Menghormati orang yang lebih tua",
            "Menjaga kebersihan lingkungan sekitar",
            "Mengutamakan kepentingan umum"
        ],
        jawabanBenar: "Menghormati orang yang lebih tua"
    },
    {
        soal: "Nilai-nilai dalam Pancasila diambil dari ....",
        gambar: "",
        pilihan: [
            "Konsensus yang dibuat oleh rakyat Indonrsia",
            "Kitab Sutasoma karya mpu Tantular",
            "Konsensus para tokoh bangsa Indonesia",
            "Budaya dan kehidupan bangsa Indonesia"
        ],
        jawabanBenar: "Budaya dan kehidupan bangsa Indonesia"
    },
    {
        soal: "Salah satu perwujudan sila pertama Pancasila adalah ....",
        gambar: "",
        pilihan: [
            "Senang bersedekah",
            "Sikap jujur",
            "Sikap hemat",
            "Sikap menghargai"
        ],
        jawabanBenar: "Sikap menghargai"
    },
    {
        soal: "Berikut ini yang bukan fungsi Pancasila dalam kehidupan ....",
        gambar: "",
        pilihan: [
            "Sebagai alat kontrol pemerintah",
            "Sebagai simbol nasional",
            "Sebagai pedoman tingkah laku",
            "Sebagai alat pemersatu bangsa"
        ],
        jawabanBenar: "Sebagai simbol nasional"
    },
    {
        soal: "Penerapan nilai keadilan sosial di lingkungan sekolah ditunjukkan oleh tindakan ....",
        gambar: "",
        pilihan: [
            "Memberi kesempatan belajar yang sama kepada semua siswa",
            "Memilih teman berdasarkan asal daerahnya",
            "Menolak kerja sama dalam kelopok",
            "Hanya membantu teman yang disukai"
        ],
        jawabanBenar: "Memberi kesempatan belajar yang sama kepada semua siswa"
    },
    {
        soal: "Berkumpulnya bersama sanak saudara, teman atau tetangga merupakan pengamalan Pancasila sila ke-....",
        gambar: "",
        pilihan: [
            "Dua",
            "Tiga",
            "Empat",
            "Lima"
        ],
        jawabanBenar: "Tiga"
    },
    {
        soal: "Kehidupan Demokrasi dapat diterapkan dalam bentuk ....",
        gambar: "",
        pilihan: [
            "Pemilihan ketua kelas",
            "Upacara bendera setiap hari Senin",
            "Mematuhi perintah orang tua",
            "Ikut serta dalam setiap sesi perlombaan"
        ],
        jawabanBenar: "Pemilihan ketua kelas"
    },
    {
        soal: "Lambang sila ke-4 menunjukkan perumpamaan individu saat mengambil keputusan yakni harus bersikap ....",
        gambar: "",
        pilihan: [
            "Lemah lembut",
            "Spontan",
            "Kuat dan tegas",
            "Memihak yang terkuat"
        ],
        jawabanBenar: "Kuat dan tegas"
    },
    {
        soal: "Sikap yang terkandung dalam sila ketiga Pancasila adalah ....",
        gambar: "",
        pilihan: [
            "Kasih sayang",
            "Kerukunan",
            "Keadilan",
            "Saling menolong"
        ],
        jawabanBenar: "Kerukunan"
    },

    // Kelompok Soal 2: Norma, Hak, dan Kewajiban
    {
        soal: "Norma hukum dibuat oleh ....",
        gambar: "",
        pilihan: [
            "Masyarakat",
            "Lembaga berwenang",
            "Tokoh agama",
            "Diri sendiri"
        ],
        jawabanBenar: "Lembaga berwenang"
    },
    {
        soal: "Kita tidak bisa hidup sendiri tanpa bantuan orang lain, maka sikap dan perilaku yang harus kita lakukan adalah ....",
        gambar: "",
        pilihan: [
            "Bersikap mandiri dan tidak peduli",
            "Saling tolong-menolong dan bekerja sama",
            "Bersaing untuk menjadi yang terbaik",
            "Menghindari interaksi sosial"
        ],
        jawabanBenar: "Saling tolong-menolong dan bekerja sama"
    },
    {
        soal: "Segala sesuatu yang pantas diterima oleh anak disebut ....",
        gambar: "",
        pilihan: [
            "Kewajiban",
            "Sanksi",
            "Hak",
            "Norma"
        ],
        jawabanBenar: "Hak"
    },
    {
        soal: "Tugas yang harus dilakukan oleh seorang anak disebut ....",
        gambar: "",
        pilihan: [
            "Hak",
            "Kewajiban",
            "Kebebasan",
            "Bantuan"
        ],
        jawabanBenar: "Kewajiban"
    },
    {
        soal: "Tidak melangkahi orang yang sedang duduk merupakan contoh penerapan norma ....",
        gambar: "",
        pilihan: [
            "Hukum",
            "Kesusilaan",
            "Agama",
            "Kesopanan"
        ],
        jawabanBenar: "Kesopanan"
    },
    {
        soal: "Pemegang kekuasaan pemerintahan tertinggi di Indonesia adalah ....",
        gambar: "",
        pilihan: [
            "Majelis Permusyawaratan Rakyat (MPR)",
            "Dewan Perwakilan Rakyat (DPR)",
            "Presiden",
            "Mahkamah Agung (MA)"
        ],
        jawabanBenar: "Presiden"
    },
    {
        soal: "Nilai positif yang tercermin dari kegiatan yang sesuai dengan gambar adalah ....",
        gambar: "https://i.ibb.co.com/4ngRZ5FZ/image9k84a.jpg", // Placeholder
        pilihan: [
            "Individualisme",
            "Gotong royong",
            "Kebebasan",
            "Persaingan"
        ],
        jawabanBenar: "Gotong royong"
    },
    {
        soal: "Lembaga pemerintah yang bertugas membuat undang-undang adalah ....",
        gambar: "",
        pilihan: [
            "Mahkamah Agung (MA)",
            "Dewan Perwakilan Rakyat (DPR)",
            "Kepolisian Negara Republik Indonesia (POLRI)",
            "Presiden"
        ],
        jawabanBenar: "Dewan Perwakilan Rakyat (DPR)"
    },
    {
        soal: "Melakukan ronda malam atau menjaga lingkungan sekitar secara bergilir merupakan contoh gotong royong di lingkungan ....",
        gambar: "",
        pilihan: [
            "Sekolah",
            "Keluarga",
            "Masyarakat",
            "Negara"
        ],
        jawabanBenar: "Masyarakat"
    },
    {
        soal: "Siapa saja yang harus mematuhi norma hukum ....",
        gambar: "",
        pilihan: [
            "Hanya pejabat negara",
            "Hanya orang dewasa",
            "Hanya kelompok tertentu",
            "Semua warga negara tanpa terkecuali"
        ],
        jawabanBenar: "Semua warga negara tanpa terkecuali"
    },
    {
        soal: "Apa ciri khas dari norma hukum ....",
        gambar: "",
        pilihan: [
            "Bersumber dari hati nurani",
            "Bersifat tidak tertulis",
            "Memiliki sanksi yang tegas dan memaksa",
            "Berlaku di lingkungan terbatas"
        ],
        jawabanBenar: "Memiliki sanksi yang tegas dan memaksa"
    },
    {
        soal: "Apa tujuan utama adanya norma dalam kehidupan ....",
        gambar: "",
        pilihan: [
            "Membatasi kebebasan setiap individu",
            "Menciptakan ketertiban dan keteraturan sosial",
            "Menguntungkan kelompok tertentu",
            "Meningkatkan persaingan antarindividu"
        ],
        jawabanBenar: "Menciptakan ketertiban dan keteraturan sosial"
    },
    {
        soal: "Apa yang akan terjadi bila tidak adanya norma dalam kehidupan ....",
        gambar: "",
        pilihan: [
            "Semua orang akan menjadi lebih kreatif",
            "Terjadi kekacauan dan konflik sosial",
            "Kehidupan akan berjalan lebih cepat",
            "Pemerintah tidak diperlukan lagi"
        ],
        jawabanBenar: "Terjadi kekacauan dan konflik sosial"
    },
    {
        soal: "Norma yang bersumber dari kitab suci adalah norma ....",
        gambar: "",
        pilihan: [
            "Kesusilaan",
            "Hukum",
            "Agama",
            "Kesopanan"
        ],
        jawabanBenar: "Agama"
    },
    {
        soal: "Berapa jumlah norma yang berlaku di Indonesia ....",
        gambar: "",
        pilihan: [
            "Dua (Hukum dan Agama)",
            "Tiga (Hukum, Agama, dan Kesusilaan)",
            "Empat (Agama, Kesusilaan, Kesopanan, dan Hukum)",
            "Lima (Hukum, Agama, Kesusilaan, Kesopanan, dan Adat)"
        ],
        jawabanBenar: "Empat (Agama, Kesusilaan, Kesopanan, dan Hukum)"
    },
    {
        soal: "Kewajiban warga negara untuk menghormati hak-hak orang lain diatur dalam ....",
        gambar: "",
        pilihan: [
            "Norma Kesopanan",
            "Norma Kesusilaan",
            "Norma Agama",
            "Norma Hukum"
        ],
        jawabanBenar: "Norma Hukum"
    },
    {
        soal: "Kewajiban warga negara terhadap lingkungan hidup adalah ....",
        gambar: "",
        pilihan: [
            "Menggunakan sumber daya alam sebanyak-banyaknya",
            "Membuang sampah di mana saja",
            "Menjaga kelestarian dan kebersihan lingkungan",
            "Melakukan penebangan hutan secara liar"
        ],
        jawabanBenar: "Menjaga kelestarian dan kebersihan lingkungan"
    },
    {
        soal: "Mendapatkan kehidupan yang layak merupakan contoh ....",
        gambar: "",
        pilihan: [
            "Kewajiban",
            "Tanggung jawab",
            "Hak",
            "Sanksi"
        ],
        jawabanBenar: "Hak"
    },
    {
        soal: "Berpartisipasi dalam kegiatan gotong royong adalah contoh kewajiban di lingkungan ....",
        gambar: "",
        pilihan: [
            "Keluarga",
            "Sekolah",
            "Masyarakat",
            "Negara"
        ],
        jawabanBenar: "Masyarakat"
    },
    {
        soal: "Mencintai produk dalam negeri sendiri merupakan ....",
        gambar: "",
        pilihan: [
            "Hak warga negara",
            "Bentuk bela negara dalam bidang ekonomi",
            "Kewajiban yang tidak penting",
            "Norma kesopanan"
        ],
        jawabanBenar: "Bentuk bela negara dalam bidang ekonomi"
    },

    // Kelompok Soal 3: Pancasila dan Persatuan
    {
        soal: "Berikut ini adalah contoh sikap yang sesuai dengan pengamalan Pancasila sila kedua ('Kemanusiaan yang Adil dan Beradab') dalam kehidupan sehari-hari di sekolah, kecuali ....",
        gambar: "",
        pilihan: [
            "Tidak membeda-bedakan teman saat bergaul",
            "Menjenguk teman yang sedang sakit",
            "Mengikuti upacara bendera dengan khidmat",
            "Berani mengakui kesalahan dan meminta maaf"
        ],
        jawabanBenar: "Mengikuti upacara bendera dengan khidmat"
    },
    {
        soal: "Mengapa norma hukum diperlukan dalam masyarakat?",
        gambar: "",
        pilihan: [
            "Untuk memastikan semua orang kaya",
            "Untuk menciptakan ketertiban, keadilan, dan kepastian hukum",
            "Untuk menggantikan peran norma agama",
            "Untuk memudahkan pemerintah dalam membuat kebijakan"
        ],
        jawabanBenar: "Untuk menciptakan ketertiban, keadilan, dan kepastian hukum"
    },
    {
        soal: "Terdapat 2 macam jenis norma, apa saja yang merupakan penggolongan paling umum?",
        gambar: "",
        pilihan: [
            "Norma tertulis dan tidak tertulis",
            "Norma modern dan norma tradisional",
            "Norma formal dan norma non-formal",
            "Norma agama dan norma negara"
        ],
        jawabanBenar: "Norma tertulis dan tidak tertulis"
    },
    {
        soal: "Berikut ini adalah faktor-faktor yang memperkuat persatuan dan kesatuan Negara Indonesia, kecuali ....",
        gambar: "",
        pilihan: [
            "Sumpah Pemuda",
            "Bhinneka Tunggal Ika",
            "Perbedaan suku, agama, dan budaya",
            "Pancasila"
        ],
        jawabanBenar: "Perbedaan suku, agama, dan budaya"
    },
    {
        soal: "Sikap teladan yang dapat diterapkan dalam kehidupan sehari-hari berdasarkan nilai-nilai Pancasila adalah ....",
        gambar: "",
        pilihan: [
            "Berpikir untuk kepentingan sendiri",
            "Mementingkan kelompok tanpa peduli lingkungan",
            "Musyawarah untuk mencapai mufakat dalam pengambilan keputusan",
            "Memaksakan kehendak kepada orang lain"
        ],
        jawabanBenar: "Musyawarah untuk mencapai mufakat dalam pengambilan keputusan"
    },
    {
        soal: "Bagaimana sikap kalian untuk menunjukkan semangat persatuan dan kesatuan di lingkungan sekolah?",
        gambar: "",
        pilihan: [
            "Hanya bergaul dengan teman yang memiliki hobi sama",
            "Membentuk kelompok belajar yang terdiri dari berbagai suku",
            "Mengutamakan hasil kelompok sendiri daripada kelompok lain",
            "Acuh tak acuh terhadap kegiatan sekolah"
        ],
        jawabanBenar: "Membentuk kelompok belajar yang terdiri dari berbagai suku"
    },
    {
        soal: "Mengapa semangat persatuan dan kesatuan sangat penting dalam kehidupan berbangsa dan bernegara di Indonesia?",
        gambar: "",
        pilihan: [
            "Agar Indonesia dapat menjajah negara lain",
            "Sebagai modal dasar untuk mempertahankan kemerdekaan dan mencapai tujuan nasional",
            "Untuk memastikan setiap daerah memiliki otonomi penuh",
            "Agar semua warga negara memiliki pekerjaan yang sama"
        ],
        jawabanBenar: "Sebagai modal dasar untuk mempertahankan kemerdekaan dan mencapai tujuan nasional"
    },
    {
        soal: "Dua contoh perilaku yang dapat memperkuat persatuan dan kesatuan di lingkungan tempat tinggal adalah ....",
        gambar: "",
        pilihan: [
            "Memilih-milih tetangga dan bergotong royong hanya saat ada hadiah",
            "Mengadakan kerja bakti dan aktif dalam kegiatan siskamling",
            "Fokus pada kepentingan pribadi dan tidak ikut musyawarah",
            "Mengembangkan persaingan antarwarga dan membentuk kelompok eksklusif"
        ],
        jawabanBenar: "Mengadakan kerja bakti dan aktif dalam kegiatan siskamling"
    },
    {
        soal: "Apa yang akan terjadi jika masyarakat Indonesia tidak memiliki semangat persatuan dan kesatuan?",
        gambar: "",
        pilihan: [
            "Perekonomian akan berkembang sangat pesat",
            "Terjadi perpecahan, konflik antarsuku, dan ancaman disintegrasi bangsa",
            "Setiap daerah akan menjadi lebih mandiri",
            "Kebebasan berpendapat akan semakin tinggi"
        ],
        jawabanBenar: "Terjadi perpecahan, konflik antarsuku, dan ancaman disintegrasi bangsa"
    },
    {
        soal: "Bagaimana pelaksanaan tanggung jawab warga negara yang baik?",
        gambar: "",
        pilihan: [
            "Melakukan semua hal tanpa memikirkan orang lain",
            "Hanya menuntut hak tanpa melaksanakan kewajiban",
            "Menjalankan hak dan kewajiban secara seimbang dan sesuai aturan",
            "Selalu menyalahkan pemerintah atas segala masalah"
        ],
        jawabanBenar: "Menjalankan hak dan kewajiban secara seimbang dan sesuai aturan"
    }
];