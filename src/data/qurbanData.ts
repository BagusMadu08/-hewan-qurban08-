export type SectionId = 'home' | 'part1' | 'part2' | 'part3' | 'part4';

export type PartKey = 'part1' | 'part2' | 'part3' | 'part4';

export const IMAGES = {
  heroMeadow: '/src/assets/images/hero_qurban_meadow_1795923755635.jpg',
  heroGoatAnatomy: '/src/assets/images/hero_anatomi_kambing_menarik_1795924331533.jpg',
  heroCowAnatomy: '/src/assets/images/hero_anatomi_sapi_menarik_1795926654207.jpg',
  goatAnatomy: '/src/assets/images/anatomi_kambing_diagram_1795923756649.jpg',
  cowAnatomy: '/src/assets/images/anatomi_sapi_diagram_1795923757018.jpg',
  teethPoel: '/src/assets/images/pemeriksaan_gigi_poel_1795923757133.jpg',
} as const;

export interface MenuSectionMeta {
  id: PartKey;
  number: string;
  title: string;
  shortTitle: string;
  stemFocus: string;
  paiFocus: string;
  description: string;
}

export const MENU_SECTIONS: MenuSectionMeta[] = [
  {
    id: 'part1',
    number: '01',
    title: 'Anatomi Hewan Qurban',
    shortTitle: '1. Anatomi',
    stemFocus: 'Sains (Biologi Ruminansia)',
    paiFocus: 'Syarat Fisik & Umur (Musinnah)',
    description:
      'Eksplorasi interaktif 8 organ dan bagian tubuh kambing serta sapi untuk memahami standar kesempurnaan fisik dan tanda poel.',
  },
  {
    id: 'part2',
    number: '02',
    title: 'Kenali Hewan Qurban yang Sehat',
    shortTitle: '2. Kenali Sehat',
    stemFocus: 'Sains & Teknologi Diagnostik',
    paiFocus: '4 Cacat yang Membatalkan Qurban',
    description:
      'Simulasi pemeriksaan klinis layaknya tim kesehatan hewan menggunakan termometer, cek gigi, dan inspeksi fisik pada 5 kandidat hewan.',
  },
  {
    id: 'part3',
    number: '03',
    title: 'Rancang Cara Memilih Hewan yang Layak Qurban',
    shortTitle: '3. Rancang Pilih',
    stemFocus: 'Engineering & Matematika',
    paiFocus: 'Optimalisasi Syari dan Ekonomis',
    description:
      'Susun SOP seleksi hewan qurban dan hitung estimasi bobot daging dengan rumus Schoorl/Winter untuk menjawab apakah hewan sehat bisa tetap murah.',
  },
  {
    id: 'part4',
    number: '04',
    title: 'Kuis Hewan Qurban',
    shortTitle: '4. Kuis',
    stemFocus: 'Evaluasi Terpadu STEM',
    paiFocus: 'Pemahaman Fiqih Qurban Kelas IX',
    description:
      'Uji pemahaman melalui 10 soal analisis kasus gabungan hukum syariat qurban, biologi ternak sehat, dan perhitungan efisiensi.',
  },
];

export type AnimalType = 'kambing' | 'sapi';

export interface AnatomyHotspot {
  id: string;
  name: string;
  x: number;
  y: number;
  paiRule: string;
  stemScience: string;
  healthySign: string;
  unhealthySign: string;
  showTeethCompare?: boolean;
}

export const ANATOMY_DATA: Record<AnimalType, AnatomyHotspot[]> = {
  kambing: [
    {
      id: 'mata',
      name: 'Mata & Selaput Lendir',
      x: 80,
      y: 13,
      paiRule:
        'Tidak boleh buta sebelah (al-‘aura’) atau buta total. Berdasarkan HR. Tirmidzi & Ahmad, kebutaan yang jelas menggugurkan keabsahan hewan qurban.',
      stemScience:
        'Konjungtiva mata yang merah muda cerah menandakan sirkulasi oksigen dan kadar hemoglobin darah normal tanpa anemia atau infeksi parasit cacing.',
      healthySign: 'Bola mata jernih, bersinar, tidak berair, refleks pupil responsif terhadap cahaya.',
      unhealthySign: 'Keruh putih (katarak), merah meradang, belekan kuning, atau kelopak pucat.',
    },
    {
      id: 'telinga',
      name: 'Daun Telinga',
      x: 73,
      y: 26,
      paiRule:
        'Telinga harus utuh atau tidak terpotong bagian besarnya (lebih dari sepertiga) dan tidak hilang akibat luka parah.',
      stemScience:
        'Daun telinga kaya pembuluh kapiler yang membantu termoregulasi tubuh kambing serta mendeteksi suara predator dan lingkungan.',
      healthySign: 'Utuh, bergerak aktif merespons suara, kulit dalam bersih tanpa keropeng tungau.',
      unhealthySign: 'Robek lebar, terpotong sebagian besar, berkeropeng tebal (kudis/scabies), atau bernanah.',
    },
    {
      id: 'hidung',
      name: 'Cermin Hidung (Muzzle)',
      x: 90,
      y: 18,
      paiRule:
        'Hewan tidak boleh menderita sakit yang jelas (al-maridlah), seperti infeksi saluran pernapasan berat atau penyakit mulut dan kuku.',
      stemScience:
        'Pada ruminansia sehat, kelenjar nasolabial menjaga cermin hidung tetap lembap dan dingin untuk mendukung indra penciuman dan kestabilan suhu.',
      healthySign: 'Lembap, basah merata, dingin saat disentuh, dan lubang hidung bersih dari lendir kental.',
      unhealthySign: 'Kering pecah-pecah, keluar ingus kental kehijauan/berdarah, atau terdapat lepuh.',
    },
    {
      id: 'gigi',
      name: 'Gigi Seri & Mulut (Cek Poel)',
      x: 85,
      y: 25,
      paiRule:
        'Kambing minimal berusia 1 tahun (masuk tahun ke-2) dan domba minimal 1 tahun atau 6 bulan bila sudah gemuk/berganti gigi (musinnah).',
      stemScience:
        'Kalsifikasi rahang bawah ruminansia mengganti sepasang gigi susu tengah (I1) menjadi gigi permanen lebar (poel) pada usia sekitar 12–18 bulan.',
      healthySign: 'Minimal 2 gigi seri tengah bawah sudah lebar permanen (poel), gusi merah muda sehat.',
      unhealthySign: 'Semua gigi masih kecil seragam (belum poel/di bawah umur) atau terdapat luka lepuh (PMK).',
      showTeethCompare: true,
    },
    {
      id: 'bulu',
      name: 'Kulit, Bulu & Punggung (BCS)',
      x: 42,
      y: 40,
      paiRule:
        'Tidak boleh sangat kurus hingga tak bersumsum (al-‘ajfa’). Hewan harus memiliki daging yang layak dan bernutrisi baik.',
      stemScience:
        'Body Condition Score (BCS) mengukur cadangan lemak subkutan di tulang punggung dan rusuk. Bulu mengilap menandakan metabolisme protein & mineral seimbang.',
      healthySign: 'Bulu bersih, mengilap, tidak rontok; tulang rusuk tidak menonjol tajam (BCS ideal 3 dari 5).',
      unhealthySign: 'Bulu kusam berdiri, berketombe parah, kutuan, atau tubuh kurus kering tulang menonjol.',
    },
    {
      id: 'rumen',
      name: 'Rongga Perut (Rumen)',
      x: 43,
      y: 57,
      paiRule:
        'Hewan sehat aktif memamah biak, menandakan tidak sedang sakit perut akut atau keracunan sebelum disembelih.',
      stemScience:
        'Kambing memiliki 4 ruang lambung (rumen, retikulum, omasum, abomasum). Fermentasi mikroba di rumen menghasilkan kontraksi ritmik 1–2 kali per menit.',
      healthySign: 'Perut sisi kiri berisi proporsional, tidak keras kembung, dan aktif memamah biak.',
      unhealthySign: 'Perut kiri membesar keras seperti drum (bloat/kembung) atau cekung kosong akibat diare.',
    },
    {
      id: 'kaki',
      name: 'Kaki & Kuku',
      x: 59,
      y: 84,
      paiRule:
        'Tidak boleh pincang yang jelas (al-‘arja’). Hewan harus mampu berjalan tegap menuju tempat penyembelihan.',
      stemScience:
        'Kuku belah (cloven hoof) menopang seluruh beban massa tubuh secara simetris. Infeksi kuku mengganggu postur tulang metakarpal dan meningkatkan hormon stres.',
      healthySign: 'Berdiri tegak pada keempat kaki, berjalan lincah seimbang, sela kuku bersih kering.',
      unhealthySign: 'Berjalan pincang, menyeret kaki, persendian bengkak, atau celah kuku membusuk/berdarah.',
    },
    {
      id: 'ekor',
      name: 'Ekor & Area Anus',
      x: 14,
      y: 31,
      paiRule:
        'Ekor tidak terpotong habis dan hewan terbebas dari penyakit pencernaan parah yang melemahkan tubuh.',
      stemScience:
        'Kebersihan area perianal adalah indikator langsung kesehatan saluran pencernaan bawah dan bebasnya ternak dari infeksi bakteri E. coli atau cacingan akut.',
      healthySign: 'Ekor terangkat aktif (pada kambing), area pangkal ekor dan anus bersih dari kotoran cair.',
      unhealthySign: 'Ekor terkulai lemas, bulu sekitar anus kotor berkerak feses encer tanda diare kronis.',
    },
  ],
  sapi: [
    {
      id: 'tanduk',
      name: 'Tanduk',
      x: 76,
      y: 11,
      paiRule:
        'Tanduk patah sebagian kecil masih diperbolehkan jika tidak menyebabkan sakit parah, namun tanduk yang patah hingga berdarah dan melukai tengkorak mengganggu kesehatan.',
      stemScience:
        'Tanduk sapi tersusun dari inti tulang yang terhubung ke sinus frontal dan dilapisi selubung keratin pelindung.',
      healthySign: 'Tanduk simetris, kokoh, tidak retak berdarah di bagian pangkal.',
      unhealthySign: 'Pangkal tanduk patah terbuka, bernanah, atau dihinggapi larva lalat (myiasis).',
    },
    {
      id: 'mata',
      name: 'Mata & Selaput Lendir',
      x: 81,
      y: 21,
      paiRule:
        'Sapi wajib dapat melihat dengan baik dan tidak buta sebelah maupun buta kedua matanya.',
      stemScience:
        'Pemeriksaan mukosa mata mengevaluasi status hidrasi dan kadar sel darah merah. Sapi yang terinfeksi cacing hati sering menunjukkan mukosa pucat.',
      healthySign: 'Mata bening cerah, terbuka lebar, responsif, tanpa selaput putih atau cairan nanah.',
      unhealthySign: 'Keruh kebiruan/putih, bengkak berair terus-menerus, atau selaput mata pucat putih.',
    },
    {
      id: 'telinga',
      name: 'Daun Telinga',
      x: 71,
      y: 20,
      paiRule:
        'Telinga harus utuh (tidak terpotong/hilang secara luas). Penandaan anting ternak (ear tag) kecil tidak membatalkan keabsahan qurban.',
      stemScience:
        'Gerakan telinga sapi mencerminkan tingkat kewaspadaan saraf sensori dan kenyamanan termal ternak.',
      healthySign: 'Utuh, posisi seimbang, responsif saat ada bunyi, bebas luka atau infeksi.',
      unhealthySign: 'Daun telinga putus sebagian besar, terkulai lemas sebelah, atau luka bernanah.',
    },
    {
      id: 'hidung',
      name: 'Cermin Hidung (Muzzle)',
      x: 91,
      y: 31,
      paiRule:
        'Terbebas dari penyakit menular yang tampak jelas seperti demam tinggi atau PMK (Penyakit Mulut dan Kuku).',
      stemScience:
        'Sapi sehat memiliki butiran embun halus pada cermin hidung akibat sekresi kelenjar mukosa yang menjaga keseimbangan penguapan.',
      healthySign: 'Basah berembun, sejuk, warna alami bersih, napas tenang (15–30 kali/menit).',
      unhealthySign: 'Kering retak-retak, berlendir pekat berbau, atau terdapat sariawan/lepuh kemerahan.',
    },
    {
      id: 'gigi',
      name: 'Gigi Seri & Mulut (Cek Poel)',
      x: 86,
      y: 37,
      paiRule:
        'Sapi/kerbau wajib memenuhi syarat usia minimal 2 tahun penuh dan masuk tahun ke-3 (musinnah), ditandai dengan pergantian gigi seri susu menjadi poel.',
      stemScience:
        'Pada sapi, sepasang gigi seri sentral (I1) berganti menjadi gigi permanen lebar pada usia 24 bulan (2 tahun), menjadi penanda biologis paling akurat.',
      healthySign: 'Minimal 1 pasang gigi seri permanen besar telah tumbuh (poel 2), tidak ada liur berbusa berlebihan.',
      unhealthySign: 'Gigi seri masih kecil rata semua (di bawah 2 tahun) atau mulut mengeluarkan hipersalivasi berbusa.',
      showTeethCompare: true,
    },
    {
      id: 'bulu',
      name: 'Kulit, Gelambir & Punggung',
      x: 41,
      y: 32,
      paiRule:
        'Berisi dan berdaging cukup, bukan sapi yang kurus kering tanpa lemak hingga kehilangan tenaga.',
      stemScience:
        'Kulit yang elastis dan padat otot di area punggung (loin) berkorelasi dengan persentase karkas daging (~50% dari bobot hidup).',
      healthySign: 'Bulu halus mengilap, kulit lentur saat dicubit, tulang pinggul dan rusuk tertutup otot padat.',
      unhealthySign: 'Kurus kerempeng, kulit penuh benjolan keras (LSD) atau keropeng jamur meluas.',
    },
    {
      id: 'rumen',
      name: 'Perut & Metabolisme Rumen',
      x: 42,
      y: 52,
      paiRule:
        'Nafsu makan baik dan tidak menderita penyakit pencernaan akut yang membahayakan konsumsi daging.',
      stemScience:
        'Rumen sapi berkapasitas hingga 150 liter berisi bakteri selulolitik yang mengubah hijauan berserat menjadi energi dan protein otot.',
      healthySign: 'Perut penuh seimbang, sapi rajin makan dan memamah biak saat beristirahat.',
      unhealthySign: 'Tidak mau makan sama sekali, perut sisi kiri membesar tegang (timpani), atau lemah ambruk.',
    },
    {
      id: 'kaki',
      name: 'Kaki & Kuku',
      x: 61,
      y: 86,
      paiRule:
        'Tidak pincang yang jelas. Keempat kaki menopang tubuh sapi yang berat dengan kokoh saat berjalan.',
      stemScience:
        'Sendi dan kuku sapi menahan bobot 250–600 kg. Gangguan pada kuku menyebabkan stres kortisol tinggi yang menurunkan kualitas daging.',
      healthySign: 'Tumpuan empat kaki simetris, langkah mantap, kuku keras utuh tanpa luka berdarah.',
      unhealthySign: 'Pincang nyata, kuku bengkak/terkelupas, atau enggan berdiri karena nyeri sendi.',
    },
  ],
};

export type DiagnosticVerdict = 'layak' | 'belum_umur' | 'tidak_layak';

export interface DiagnosticCase {
  id: string;
  animalName: string;
  species: AnimalType;
  priceLabel: string;
  ageClaim: string;
  teethResult: {
    status: string;
    isPoel: boolean;
    detail: string;
  };
  vitalResult: {
    tempC: number;
    breathPerMin: number;
    noseCondition: string;
    normalRange: string;
  };
  physicalResult: {
    eyes: string;
    ears: string;
    legs: string;
    bodyCondition: string;
  };
  measurementResult: {
    chestGirthCm: number;
    bodyLengthCm: number;
    estimatedWeightKg: number;
  };
  correctVerdict: DiagnosticVerdict;
  explanationPai: string;
  explanationStem: string;
}

export const DIAGNOSTIC_CASES: DiagnosticCase[] = [
  {
    id: 'kambing-etawa-a',
    animalName: 'Kambing Etawa A',
    species: 'kambing',
    priceLabel: 'Rp 3.150.000',
    ageClaim: 'Pengakuan penjual: 1,5 tahun',
    teethResult: {
      status: 'Poel 1 Pasang (2 gigi permanen besar)',
      isPoel: true,
      detail: 'Sepasang gigi seri tengah rahang bawah sudah berganti menjadi gigi permanen lebar. Usia terverifikasi > 1 tahun.',
    },
    vitalResult: {
      tempC: 38.9,
      breathPerMin: 22,
      noseCondition: 'Cermin hidung lembap, dingin, bersih tanpa lendir.',
      normalRange: 'Normal kambing: 38.5–39.5 °C · 15–30 napas/mnt',
    },
    physicalResult: {
      eyes: 'Jernih, mukosa merah muda cerah, refleks pupil baik.',
      ears: 'Kedua daun telinga panjang utuh, responsif terhadap suara.',
      legs: 'Berdiri kokoh simetris, melangkah lincah tanpa pincang.',
      bodyCondition: 'BCS 3.5/5 (berdaging padat, bulu bersih mengilap).',
    },
    measurementResult: {
      chestGirthCm: 76,
      bodyLengthCm: 69,
      estimatedWeightKg: 37,
    },
    correctVerdict: 'layak',
    explanationPai:
      'Sah dan layak untuk qurban! Memenuhi syarat usia minimal 1 tahun (sudah poel) dan bebas dari 4 cacat utama (tidak buta, tidak sakit, tidak pincang, tidak kurus kering).',
    explanationStem:
      'Suhu tubuh 38,9 °C berada di rentang homeostasis normal, mukosa pink menandakan hemoglobin baik, dan estimasi bobot 37 kg menunjukkan pertumbuhan otot optimal.',
  },
  {
    id: 'domba-lokal-b',
    animalName: 'Domba Lokal B',
    species: 'kambing',
    priceLabel: 'Rp 2.400.000',
    ageClaim: 'Pengakuan penjual: "Sudah cukup umur"',
    teethResult: {
      status: 'Belum Poel (Semua gigi susu kecil rata)',
      isPoel: false,
      detail: 'Seluruh 8 gigi seri bawah masih berukuran kecil dan runcing (gigi susu), menunjukkan usia baru sekitar 7–8 bulan.',
    },
    vitalResult: {
      tempC: 38.8,
      breathPerMin: 24,
      noseCondition: 'Hidung lembap, bersih, tidak ada ingus.',
      normalRange: 'Normal domba: 38.5–39.8 °C · 16–30 napas/mnt',
    },
    physicalResult: {
      eyes: 'Bersih dan jernih, tidak ada kelainan.',
      ears: 'Utuh dan simetris.',
      legs: 'Lincah, tidak pincang.',
      bodyCondition: 'BCS 3.0/5 (sehat, aktif makan).',
    },
    measurementResult: {
      chestGirthCm: 64,
      bodyLengthCm: 58,
      estimatedWeightKg: 22,
    },
    correctVerdict: 'belum_umur',
    explanationPai:
      'Fisiknya sehat, tetapi TIDAK SAH untuk qurban karena belum cukup umur (belum poel/musinnah). Harga yang tampak murah di pasar sering kali berasal dari ternak yang belum memenuhi umur syar’i.',
    explanationStem:
      'Secara fisiologis organ vital normal (38,8 °C), namun kalsifikasi pergantian gigi seri I1 belum terjadi (usia < 12 bulan), sehingga perkembangan jaringan otot belum mencapai bobot optimal.',
  },
  {
    id: 'sapi-bali-c',
    animalName: 'Sapi Bali C',
    species: 'sapi',
    priceLabel: 'Rp 19.500.000',
    ageClaim: 'Pengakuan penjual: 2,5 tahun',
    teethResult: {
      status: 'Poel 1 Pasang (Gigi seri sentral permanen)',
      isPoel: true,
      detail: 'Dua gigi seri tengah sudah permanen lebar, menandakan usia minimal 2 tahun telah terlampaui.',
    },
    vitalResult: {
      tempC: 40.6,
      breathPerMin: 44,
      noseCondition: 'Hidung kering, terdapat lepuh kemerahan dan air liur berbusa berlebihan.',
      normalRange: 'Normal sapi: 38.0–39.2 °C · 15–30 napas/mnt',
    },
    physicalResult: {
      eyes: 'Sayu, tampak lesu dan kurang responsif.',
      ears: 'Utuh namun terkulai lemas.',
      legs: 'Berjalan pincang pada kaki kanan depan, celah kuku merah bengkak.',
      bodyCondition: 'BCS 2.5/5, nafsu makan menurun drastis.',
    },
    measurementResult: {
      chestGirthCm: 152,
      bodyLengthCm: 130,
      estimatedWeightKg: 277,
    },
    correctVerdict: 'tidak_layak',
    explanationPai:
      'Tidak sah untuk qurban! Meskipun sudah poel, sapi mengalami sakit demam yang jelas (al-maridlah) sekaligus pincang yang jelas (al-‘arja’).',
    explanationStem:
      'Suhu tubuh melonjak ke 40,6 °C (demam tinggi/hipertermia), napas cepat (takipnea 44/mnt), hipersalivasi, dan radang kuku merupakan gejala klinis infeksi akut seperti PMK.',
  },
  {
    id: 'kambing-jawa-d',
    animalName: 'Kambing Jawa D',
    species: 'kambing',
    priceLabel: 'Rp 2.750.000',
    ageClaim: 'Pengakuan penjual: 2 tahun',
    teethResult: {
      status: 'Poel 2 Pasang (4 gigi seri permanen)',
      isPoel: true,
      detail: 'Empat gigi seri tengah sudah permanen lebar. Usia pasti di atas 1,5–2 tahun.',
    },
    vitalResult: {
      tempC: 39.0,
      breathPerMin: 21,
      noseCondition: 'Hidung lembap dan bersih.',
      normalRange: 'Normal kambing: 38.5–39.5 °C · 15–30 napas/mnt',
    },
    physicalResult: {
      eyes: 'Mata kiri jernih, tetapi mata kanan tertutup selaput putih keruh total (buta sebelah).',
      ears: 'Kedua telinga utuh.',
      legs: 'Keempat kaki kokoh tidak pincang.',
      bodyCondition: 'BCS 3.0/5, daging cukup berisi.',
    },
    measurementResult: {
      chestGirthCm: 72,
      bodyLengthCm: 66,
      estimatedWeightKg: 32,
    },
    correctVerdict: 'tidak_layak',
    explanationPai:
      'Tidak sah untuk qurban! Hadis Nabi SAW secara tegas melarang hewan yang buta sebelah dengan kebutaan yang jelas (al-‘aura’ al-bayyinu ‘awaruha), meski fisiknya gemuk dan cukup umur.',
    explanationStem:
      'Kekeruhan total pada kornea/lensa mata kanan menghalangi refraksi cahaya ke retina (kebutaan unilateral), yang dapat memicu stres orientasi saat ternak bergerak.',
  },
  {
    id: 'sapi-limousin-e',
    animalName: 'Sapi Madura/Bali E',
    species: 'sapi',
    priceLabel: 'Rp 21.000.000',
    ageClaim: 'Pengakuan penjual: 2,5 tahun',
    teethResult: {
      status: 'Poel 1 Pasang (2 gigi permanen lebar)',
      isPoel: true,
      detail: 'Gigi seri sentral I1 permanen telah tumbuh sempurna (usia > 2 tahun).',
    },
    vitalResult: {
      tempC: 38.6,
      breathPerMin: 20,
      noseCondition: 'Cermin hidung basah berembun merata dan bersih.',
      normalRange: 'Normal sapi: 38.0–39.2 °C · 15–30 napas/mnt',
    },
    physicalResult: {
      eyes: 'Kedua mata bening, terbuka lebar, selaput mata merah muda sehat.',
      ears: 'Kedua telinga utuh, terdapat ear tag identifikasi kecil.',
      legs: 'Keempat kaki berdiri tegap simetris, kuku keras utuh, langkah mantap.',
      bodyCondition: 'BCS 4.0/5 (otot punggung & paha padat, bulu halus mengilap).',
    },
    measurementResult: {
      chestGirthCm: 158,
      bodyLengthCm: 135,
      estimatedWeightKg: 311,
    },
    correctVerdict: 'layak',
    explanationPai:
      'Sah dan sangat layak untuk qurban patungan (maksimal 7 orang)! Memenuhi syarat usia 2 tahun lebih dan bebas dari keempat cacat syar’i. Ear tag kecil tidak membatalkan qurban.',
    explanationStem:
      'Parameter homeostasis sempurna (38,6 °C, napas 20/mnt), kuku sehat menopang bobot estimasi 311 kg secara proporsional.',
  },
];

export interface SopStepItem {
  id: string;
  correctOrder: number;
  title: string;
  detail: string;
  category: 'Anggaran' | 'Syariat Umur' | 'Kesehatan Fisik' | 'Matematika Bobot' | 'Keputusan';
}

export const SOP_STEPS_INITIAL: SopStepItem[] = [
  {
    id: 'step-math',
    correctOrder: 4,
    title: 'Ukur Lingkar Dada & Hitung Harga per Kg Daging',
    detail: 'Gunakan pita ukur untuk menghitung estimasi bobot hidup (Rumus Winter/Schoorl) lalu bagi harga dengan estimasi daging bersih.',
    category: 'Matematika Bobot',
  },
  {
    id: 'step-budget',
    correctOrder: 1,
    title: 'Tetapkan Anggaran & Jenis Hewan (Kambing/Patungan Sapi)',
    detail: 'Tentukan batas dana maksimal yang tersedia serta skema qurban mandiri atau kolektif 7 orang.',
    category: 'Anggaran',
  },
  {
    id: 'step-health',
    correctOrder: 3,
    title: 'Periksa Bebas 4 Cacat & Tanda Vital Sehat',
    detail: 'Pastikan mata jernih, tidak sakit/demam, kaki kokoh tidak pincang, dan tubuh berisi (tidak kurus kering).',
    category: 'Kesehatan Fisik',
  },
  {
    id: 'step-decide',
    correctOrder: 5,
    title: 'Pilih Hewan dengan Nilai Ekonomis & Kualitas Terbaik',
    detail: 'Bandingkan kandidat yang sudah lolos syarat syar’i, lalu pilih yang memiliki biaya per kg paling efisien sesuai anggaran.',
    category: 'Keputusan',
  },
  {
    id: 'step-age',
    correctOrder: 2,
    title: 'Verifikasi Syarat Usia (Cek Gigi Poel / Musinnah)',
    detail: 'Buka bibir bawah untuk memastikan gigi seri tengah sudah berganti permanen (minimal 1 thn kambing, 2 thn sapi).',
    category: 'Syariat Umur',
  },
];

export interface MarketCandidate {
  id: string;
  name: string;
  breed: string;
  priceRp: number;
  isPoel: boolean;
  healthStatus: string;
  isHealthyAndValid: boolean;
  chestGirthCm: number;
  bodyLengthCm: number;
  liveWeightKg: number;
  meatWeightKg: number;
  pricePerKgMeat: number;
  note: string;
}

export const MARKET_BUDGET_RP = 3300000;

export const MARKET_CANDIDATES: MarketCandidate[] = [
  {
    id: 'cand-1',
    name: 'Kambing Pasar 1',
    breed: 'Kambing Kacang',
    priceRp: 2550000,
    isPoel: false,
    healthStatus: 'Sehat, tapi gigi masih gigi susu semua (usia ~8 bulan)',
    isHealthyAndValid: false,
    chestGirthCm: 63,
    bodyLengthCm: 58,
    liveWeightKg: 21.2,
    meatWeightKg: 9.5,
    pricePerKgMeat: 268421,
    note: 'Harga jual paling murah di awal, namun BELUM SAH karena belum poel dan biaya per kg daging justru paling mahal!',
  },
  {
    id: 'cand-2',
    name: 'Kambing Pasar 2',
    breed: 'Kambing Jawa Randu',
    priceRp: 3150000,
    isPoel: true,
    healthStatus: 'Sehat prima: poel 2 gigi, mata jernih, hidung lembap, kaki kokoh',
    isHealthyAndValid: true,
    chestGirthCm: 76,
    bodyLengthCm: 69,
    liveWeightKg: 36.8,
    meatWeightKg: 16.6,
    pricePerKgMeat: 189759,
    note: 'Pilihan terbaik! Sah syar’i, sehat tanpa cacat, masih di bawah anggaran Rp 3,3 juta, dan menghasilkan harga per kg daging paling hemat.',
  },
  {
    id: 'cand-3',
    name: 'Domba Pasar 3',
    breed: 'Domba Ekor Tipis',
    priceRp: 3250000,
    isPoel: true,
    healthStatus: 'Sehat, poel 2 gigi, tidak ada cacat fisik',
    isHealthyAndValid: true,
    chestGirthCm: 70,
    bodyLengthCm: 63,
    liveWeightKg: 28.5,
    meatWeightKg: 12.8,
    pricePerKgMeat: 253906,
    note: 'Sah dan sehat, masuk anggaran, tetapi bobot daging lebih sedikit sehingga harga per kg daging Rp 64.147 lebih mahal dibanding Kandidat 2.',
  },
  {
    id: 'cand-4',
    name: 'Kambing Pasar 4',
    breed: 'Kambing Etawa Super',
    priceRp: 4200000,
    isPoel: true,
    healthStatus: 'Sehat prima dan besar',
    isHealthyAndValid: true,
    chestGirthCm: 82,
    bodyLengthCm: 73,
    liveWeightKg: 45.3,
    meatWeightKg: 20.4,
    pricePerKgMeat: 205882,
    note: 'Sah dan berkualitas tinggi, tetapi harganya Rp 4.200.000 melampaui batas anggaran yang ditetapkan (Rp 3.300.000).',
  },
];

export interface QuizQuestion {
  id: number;
  topic: 'PAI' | 'STEM';
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    topic: 'PAI',
    question:
      'Berdasarkan hadis riwayat Al-Bara’ bin Azib, terdapat empat jenis cacat fisik yang membuat hewan TIDAK SAH dijadikan qurban, yaitu...',
    options: [
      'Tanduk patah sedikit, telinga bertanda ear tag, bulu berbeda warna, dan suara serak',
      'Buta sebelah yang jelas, sakit yang jelas, pincang yang jelas, dan sangat kurus tak bersumsum',
      'Bertanduk pendek, warna bulu gelap, ukuran sedang, dan berjenis kelamin betina',
      'Kuku panjang, telinga lebar ke bawah, hidung basah, dan berat di bawah 30 kg',
    ],
    correctIndex: 1,
    explanation:
      'Dalam HR. Tirmidzi, Abu Dawud, dan Ahmad, Rasulullah SAW melarang 4 cacat: buta sebelah yang jelas (al-‘aura’), sakit yang jelas (al-maridlah), pincang yang jelas (al-‘arja’), dan sangat kurus tak berlemak/bersumsum (al-‘ajfa’).',
  },
  {
    id: 2,
    topic: 'STEM',
    question:
      'Secara biologi anatomi hewan ruminansia, cara paling objektif untuk memastikan usia kambing sudah mencapai minimal 1 tahun (musinnah) adalah memeriksa...',
    options: [
      'Panjang ekor dan lebar daun telinga',
      'Pergantian sepasang gigi seri susu tengah rahang bawah menjadi gigi permanen lebar (poel)',
      'Jumlah pusaran bulu di bagian punggung',
      'Warna kuku kaki depan bagian luar',
    ],
    correctIndex: 1,
    explanation:
      'Pada ruminansia (kambing, domba, sapi), erupsi gigi seri permanen sentral (poel) terjadi secara biologis teratur (~12–18 bulan pada kambing, ~24 bulan pada sapi), jauh lebih akurat daripada sekadar tinggi badan.',
  },
  {
    id: 3,
    topic: 'PAI',
    question:
      'Berapa batas usia minimal hewan qurban jenis sapi atau kerbau agar memenuhi syarat syar’i (musinnah)?',
    options: [
      'Minimal 6 bulan penuh',
      'Minimal 1 tahun masuk tahun ke-2',
      'Minimal 2 tahun masuk tahun ke-3',
      'Minimal 4 tahun masuk tahun ke-5',
    ],
    correctIndex: 2,
    explanation:
      'Syarat usia sapi dan kerbau untuk qurban adalah telah genap berusia 2 tahun dan memasuki tahun ke-3 (musinnah), sedangkan kambing minimal 1 tahun masuk tahun ke-2.',
  },
  {
    id: 4,
    topic: 'STEM',
    question:
      'Saat melakukan pemeriksaan fisik kambing di pasar hewan, cermin hidung (muzzle) hewan yang sehat secara fisiologis ditandai dengan kondisi...',
    options: [
      'Kering, pecah-pecah, dan hangat saat disentuh',
      'Lembap berembun, sejuk, dan bersih dari lendir kental kekuningan',
      'Mengeluarkan cairan berbusa terus-menerus',
      'Berkerak putih disertai luka kemerahan',
    ],
    correctIndex: 1,
    explanation:
      'Kelenjar nasolabial pada ruminansia sehat menjaga permukaan cermin hidung tetap lembap dan dingin. Hidung kering atau berlendir kental menandakan dehidrasi, demam, atau infeksi pernapasan.',
  },
  {
    id: 5,
    topic: 'STEM',
    question:
      'Seekor sapi menunjukkan suhu tubuh 40,6 °C pada termometer digital, napas 44 kali/menit, dan berjalan pincang. Berdasarkan diagnosis STEM & PAI, kesimpulannya adalah...',
    options: [
      'Layak qurban karena bobot tubuhnya masih besar',
      'Sah qurban asalkan langsung disembelih saat itu juga',
      'Tidak layak dan tidak sah qurban karena menderita demam tinggi (sakit jelas) dan pincang',
      'Layak qurban setelah diberi minum air gula',
    ],
    correctIndex: 2,
    explanation:
      'Suhu normal sapi berkisar 38,0–39,2 °C. Suhu 40,6 °C menandakan demam tinggi/infeksi akut, ditambah pincang yang termasuk dalam dua dari empat cacat penggugur keabsahan qurban.',
  },
  {
    id: 6,
    topic: 'STEM',
    question:
      'Dalam rumus pendekatan estimasi bobot hidup ternak ruminansia (Rumus Winter/Schoorl), dua ukuran tubuh yang wajib diukur menggunakan pita ukur adalah...',
    options: [
      'Panjang telinga dan tinggi tanduk',
      'Lingkar dada (cm) dan panjang badan (cm)',
      'Lingkar leher dan lebar kepala',
      'Tinggi kaki belakang dan panjang ekor',
    ],
    correctIndex: 1,
    explanation:
      'Lingkar dada (LD) dan panjang badan (PB) merepresentasikan volume rongga dada dan torso otot utama ternak sehingga digunakan dalam rumus estimasi bobot badan.',
  },
  {
    id: 7,
    topic: 'STEM',
    question:
      'Pak Ahmad membandingkan 2 kambing yang sama-sama sehat dan sudah poel: Kambing X berharga Rp 2.900.000 dengan estimasi daging 11 kg, sedangkan Kambing Y berharga Rp 3.150.000 dengan estimasi daging 15 kg. Manakah yang lebih murah secara nilai ekonomis (harga per kg daging)?',
    options: [
      'Kambing X (Rp 263.636/kg daging)',
      'Kambing Y (Rp 210.000/kg daging)',
      'Keduanya memiliki biaya per kg yang sama persis',
      'Tidak bisa dihitung tanpa menimbang tulangnya terlebih dahulu',
    ],
    correctIndex: 1,
    explanation:
      'Secara matematis: Kambing X = Rp 2.900.000 / 11 kg = Rp 263.636/kg. Kambing Y = Rp 3.150.000 / 15 kg = Rp 210.000/kg. Kambing Y lebih ekonomis Rp 53.636 per kg daging bersih!',
  },
  {
    id: 8,
    topic: 'PAI',
    question:
      'Jika seseorang membeli kambing yang harganya sangat murah, fisiknya tampak gemuk dan lincah, namun saat dibuka mulutnya seluruh gigi serinya masih kecil dan belum poel (usia 7 bulan), maka hukum berqurban dengan kambing tersebut adalah...',
    options: [
      'Sah karena kambingnya terlihat gemuk dan sehat',
      'Tidak sah sebagai hewan qurban karena belum memenuhi batas umur minimal (musinnah)',
      'Sah jika niatnya digabung dengan sedekah biasa',
      'Makruh tetapi tetap mendapat pahala qurban sempurna',
    ],
    correctIndex: 1,
    explanation:
      'Syarat sah qurban mencakup dua hal utama sekaligus: cukup umur (musinnah) dan bebas cacat. Hewan yang belum cukup umur tidak sah dijadikan qurban melainkan hanya bernilai sedekah daging biasa.',
  },
  {
    id: 9,
    topic: 'STEM',
    question:
      'Mengapa saat memilih hewan qurban kita perlu memeriksa bagian perut sebelah kiri sapi atau kambing?',
    options: [
      'Untuk melihat warna bulu perut yang disukai pembeli',
      'Untuk mendeteksi fungsi rumen dan memastikan ternak tidak mengalami kembung akut (bloat)',
      'Untuk menghitung jumlah tulang rusuk agar genap',
      'Untuk mengetahui apakah hewan tersebut betina atau jantan',
    ],
    correctIndex: 1,
    explanation:
      'Rumen terletak di sisi kiri rongga perut ruminansia. Perut kiri yang membengkak keras seperti drum menandakan penumpukan gas fermentasi (bloat) yang dapat membahayakan nyawa hewan.',
  },
  {
    id: 10,
    topic: 'STEM',
    question:
      'Kesimpulan paling tepat untuk menjawab pertanyaan: "Bisakah kita memilih hewan qurban yang sehat dan murah?" melalui pendekatan STEM adalah...',
    options: [
      'Tidak bisa, hewan yang sehat pasti selalu berharga paling mahal di pasar',
      'Bisa, yaitu dengan memilih hewan termurah tanpa perlu melihat gigi dan matanya',
      'Bisa, dengan cara menyaring hewan yang sah syar’i (poel dan bebas 4 cacat) terlebih dahulu, lalu mengukur lingkar dada untuk mencari harga per kg daging yang paling efisien',
      'Bisa, cukup dengan menawar penjual tanpa memeriksa suhu tubuh atau kondisi kuku hewan',
    ],
    correctIndex: 2,
    explanation:
      'Pendekatan STEM memadukan verifikasi biologis-syar’i (gigi poel + pemeriksaan klinis bebas cacat) dengan perhitungan matematis (estimasi bobot badan ÷ harga) untuk menemukan hewan sehat yang bernilai ekonomis tinggi.',
  },
];
