import { state, getEthicsReputation, hasPolicy } from './state.js';

export function buildReflectionReport() {
  const ethicsData = state.gameData.ethics;
  const reputation = getEthicsReputation();
  const dims = ethicsData.dimensions || [];

  // Determine highest and lowest ethical dimensions
  const sortedDims = [...dims]
    .map((d) => ({ ...d, score: state.ethics[d.id] ?? 50 }))
    .sort((a, b) => b.score - a.score);

  const highest = sortedDims[0];
  const lowest = sortedDims[sortedDims.length - 1];

  let stamp = 'EDISI AKHIR JABATAN';
  let headline = '';
  let archetypeTitle = '';
  let leadSummary = '';
  let verdictTone = 'good';

  if (state.gameOver === 'bankrupt') {
    stamp = 'EDISI DARURAT · KOTA BANGKRUT';
    headline = `KAS BALAI KOTA KOSONG PADA BULAN KE-${state.month}: LAYANAN PUBLIK TERHENTI!`;
    archetypeTitle = 'Krisis Manajemen Fiskal';
    leadSummary = 'Belanja kebijakan dan krisis tidak diimbangi pemasukan berkelanjutan sehingga kas daerah habis sebelum masa jabatan 12 bulan selesai.';
    verdictTone = 'bad';
  } else if (state.gameOver === 'impeached') {
    stamp = 'EDISI DARURAT · PEMAKZULAN';
    headline = `WALI KOTA DIMAKZULKAN DI BULAN KE-${state.month} USAI GELOMBANG PROTES WARGA!`;
    archetypeTitle = 'Kepemimpinan Terasing dari Rakyat';
    leadSummary = 'Serangkaian keputusan yang menekan pekerja informal, menutup partisipasi, atau mengabaikan keluhan warga membuat kepercayaan publik runtuh ke titik nol.';
    verdictTone = 'bad';
  } else if (state.gameOver === 'ecocrisis') {
    stamp = 'EDISI DARURAT · BENCANA EKOLOGI';
    headline = `DARURAT LINGKUNGAN BULAN KE-${state.month}: UDARA & SUNGAI KOTA TAK LAYAK HUNI!`;
    archetypeTitle = 'Ekspansi Tanpa Keberlanjutan';
    leadSummary = 'Pembiaran polusi industri dan minimnya ruang terbuka hijau merusak daya dukung kota hingga memaksa penutupan aktivitas publik.';
    verdictTone = 'bad';
  } else {
    const archs = ethicsData.archetypes || [];
    const visionary = archs.find((a) => a.id === 'visionary');
    if (visionary && reputation >= (visionary.minAvg || 68) && lowest.score >= (visionary.minLowest || 50)) {
      archetypeTitle = visionary.title;
      headline = visionary.headline;
      leadSummary = visionary.summary;
      verdictTone = 'good';
    } else {
      const focused = archs.find((a) => a.focusDim === highest.id);
      const fallback = archs.find((a) => a.id === 'balanced_pragmatist') || archs[0];
      const chosen = highest.score >= 60 && focused ? focused : fallback;
      archetypeTitle = chosen.title;
      headline = chosen.headline;
      leadSummary = chosen.summary;
      verdictTone = reputation >= 55 ? 'good' : 'warn';
    }
  }

  // Moral consequence dissection based on actual policy/story history
  const moralConsequences = [];

  if (hasPolicy('lebar-trotoar')) {
    moralConsequences.push({
      type: 'good',
      text: 'Pelebaran trotoar & bollard menegakkan hak konstitusional pejalan kaki serta lansia sesuai amanat UU No. 22/2009.'
    });
  } else {
    moralConsequences.push({
      type: 'warn',
      text: 'Tanpa pelebaran trotoar permanen, pejalan kaki tetap rentan berbagi ruang sempit dengan kendaraan.'
    });
  }

  if (hasPolicy('tertib-keras') && !hasPolicy('zona-pkl')) {
    moralConsequences.push({
      type: 'bad',
      text: 'Operasi sterilisasi tanpa relokasi memicu ketimpangan keadilan sosial: beban penataan dipikul penuh oleh pedagang kecil.'
    });
  } else if (hasPolicy('zona-pkl')) {
    moralConsequences.push({
      type: 'good',
      text: 'Pembangunan Sentra PKL Resmi memadukan ketertiban koridor dengan perlindungan nafkah keluarga pekerja informal.'
    });
  }

  if (hasPolicy('zona-industri') && !hasPolicy('ipal-surya')) {
    moralConsequences.push({
      type: 'bad',
      text: 'Pabrik tekstil tanpa IPAL menghasilkan kas jangka pendek dengan biaya eksternalitas berupa polusi udara dan penyakit warga.'
    });
  } else if (hasPolicy('ipal-surya') || hasPolicy('taman-kota')) {
    moralConsequences.push({
      type: 'good',
      text: 'Investasi ruang hijau dan pengolahan limbah membuktikan komitmen keberlanjutan lintas generasi.'
    });
  }

  if (hasPolicy('portal-apbd')) {
    moralConsequences.push({
      type: 'good',
      text: 'Portal APBD & audit warga memperkuat akuntabilitas publik dan mencegah kebocoran anggaran.'
    });
  }

  const storyCount = state.history.filter((h) => h.type === 'story').length;
  moralConsequences.push({
    type: reputation >= 55 ? 'good' : 'warn',
    text: `Selama ${state.month} bulan (${storyCount} kasus krisis & ${state.signedPolicies.length} SK kebijakan), dimensi terkuat Anda adalah ${highest.name} (${highest.score}/100), sedangkan catatan terlemah berada pada ${lowest.name} (${lowest.score}/100).`
  });

  return {
    stamp,
    headline,
    archetypeTitle,
    leadSummary,
    verdictTone,
    reputation,
    dimensions: sortedDims,
    moralConsequences,
    laws: ethicsData.laws || [],
    history: [...state.history].reverse()
  };
}
