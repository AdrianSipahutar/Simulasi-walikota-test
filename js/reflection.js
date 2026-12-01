export function calculateFinalScore(meters) {
  const values = Object.values(meters);
  const average = values.reduce((sum, val) => sum + val, 0) / values.length;
  const criticalCount = values.filter((val) => val < 20).length;
  const penalty = criticalCount * 8;
  const rawScore = Math.round(average - penalty);
  const finalScore = Math.max(0, Math.min(92, rawScore));

  let grade = 'Kompromi Seimbang';
  let title = 'Tata Kelola Mempertimbangkan Seluruh Pihak';
  let note = 'Tidak ada kelompok yang jatuh ke titik krisis (< 20). Anda berhasil menjaga keseimbangan antara keselamatan ruang publik dan penghidupan pekerja informal.';

  if (criticalCount > 0) {
    grade = 'Ketimpangan Krisis';
    title = 'Satu atau Lebih Pihak Menanggung Beban Berat';
    note = `Terdapat ${criticalCount} indikator di bawah angka 20 (penalti -${penalty} poin). Penataan berhasil di satu sisi, tetapi mengorbankan hak dasar pihak lain secara drastis.`;
  } else if (finalScore < 55) {
    grade = 'Belum Optimal';
    title = 'Ruang Publik Masih Rawan Gesekan';
    note = 'Kombinasi kebijakan dan tata denah belum cukup kuat meredam benturan kepentingan antara pengguna jalan dan pekerja informal.';
  }

  return {
    finalScore,
    criticalCount,
    penalty,
    grade,
    title,
    note
  };
}

export function getHighlightedEthicIds(state) {
  const highlighted = new Set(['deontology']);
  const { meters, chosenPolicies } = state;

  if (meters.traffic >= 62) highlighted.add('utilitarianism');
  if (meters.vendor < 40) highlighted.add('distributive_justice');
  if (meters.pedestrian >= 62) highlighted.add('care_ethics');
  if (chosenPolicies.some((p) => p.id === 'geofencing-app')) {
    highlighted.add('corporate_public');
  }

  return highlighted;
}