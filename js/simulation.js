export function generateSimulationTimeline(state) {
  const { meters, chosenPolicies } = state;
  const hasPolicy = (id) => chosenPolicies.some((p) => p.id === id);

  const morningEvents = [];
  if (meters.pedestrian < 35) {
    morningEvents.push({
      alert: true,
      text: '07.45 WIB — Trotoar tidak steril; pejalan kaki terpaksa berjalan di bibir aspal dan nyaris terserempet angkutan.'
    });
  } else {
    morningEvents.push({
      alert: false,
      text: '07.45 WIB — Arus mahasiswa dan pekerja melintas tertib di balik pembatas steril trotoar.'
    });
  }

  if (meters.vendor < 30) {
    morningEvents.push({
      alert: true,
      text: '08.15 WIB — Pedagang sarapan kehilangan pembeli akibat penggusuran tanpa relokasi atau lokasi terlalu jauh.'
    });
  } else {
    morningEvents.push({
      alert: false,
      text: '08.15 WIB — Pedagang sarapan melayani pembeli pagi di area yang telah ditata.'
    });
  }

  const noonEvents = [];
  if (meters.traffic < 38) {
    noonEvents.push({
      alert: true,
      text: '12.30 WIB — Antrean ojol dan angkot yang berhenti di badan jalan menahan laju kendaraan hingga memicu kemacetan panjang.'
    });
  } else {
    noonEvents.push({
      alert: false,
      text: hasPolicy('geofencing-app')
        ? '12.30 WIB — Titik jemput geofencing mengarahkan penumpang berkumpul tertib di luar lajur utama.'
        : '12.30 WIB — Arus kendaraan siang hari tetap mengalir meski aktivitas makan siang meningkat.'
    });
  }

  if (meters.driver < 35) {
    noonEvents.push({
      alert: true,
      text: '13.10 WIB — Banyak pesanan ojek daring dibatalkan karena larangan berhenti keras atau titik jemput terlalu jauh.'
    });
  } else {
    noonEvents.push({
      alert: false,
      text: '13.10 WIB — Pengemudi ojol dan angkot mendapatkan penumpang secara bergiliran tanpa saling mengunci lajur.'
    });
  }

  const eveningEvents = [];
  if (meters.pedestrian < 20 || meters.vendor < 20 || meters.driver < 20 || meters.traffic < 20) {
    eveningEvents.push({
      alert: true,
      text: '17.20 WIB — Peringatan Krisis: Indikator jatuh di bawah 20 sehingga memicu gejolak warga dan kemacetan simpul gerbang pada jam pulang.'
    });
  } else {
    eveningEvents.push({
      alert: false,
      text: '17.20 WIB — Arus pulang sore berlangsung terkendali berkat kompromi kebijakan dan pembagian zona.'
    });
  }

  eveningEvents.push({
    alert: false,
    text: hasPolicy('atur-jam')
      ? '18.00 WIB — Setelah jam pulang mereda, pergantian giliran zona sore berjalan sesuai kesepakatan.'
      : '18.00 WIB — Aktivitas koridor berangsur melandai menjelang malam hari.'
  });

  return [
    {
      id: 'morning',
      tabLabel: 'Pagi',
      timeRange: '07.00 – 09.00 WIB',
      title: 'Pagi (07.00 – 09.00 WIB)',
      badge: 'Jam Masuk & Sarapan',
      description: 'Volume pejalan kaki dan pembeli sarapan memuncak di depan gerbang.',
      events: morningEvents
    },
    {
      id: 'noon',
      tabLabel: 'Siang',
      timeRange: '12.00 – 14.00 WIB',
      title: 'Siang (12.00 – 14.00 WIB)',
      badge: 'Jam Istirahat & Pesan Antar',
      description: 'Lonjakan transaksi makan siang dan pergantian penumpang ojol/angkot menguji kapasitas bahu jalan.',
      events: noonEvents
    },
    {
      id: 'evening',
      tabLabel: 'Sore',
      timeRange: '16.30 – 18.30 WIB',
      title: 'Sore (16.30 – 18.30 WIB)',
      badge: 'Arus Pulang Puncak',
      description: 'Seluruh arus keluar koridor bertemu dengan kepadatan lalu lintas utama kota.',
      events: eveningEvents
    }
  ];
}

export function getStoryQuoteForMeter(story, meters) {
  const value = meters[story.meterKey] ?? 50;
  if (value >= 60) {
    return { tone: 'Kondisi Terjaga', text: story.quotes.high };
  }
  if (value >= 35) {
    return { tone: 'Kompromi Terbatas', text: story.quotes.mid };
  }
  return { tone: 'Terdampak Berat', text: story.quotes.low };
}