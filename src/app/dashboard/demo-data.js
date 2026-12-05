export const demoScenarios = {
  normal: {
    label: "Odatiy kun", collected: 128.4, activeVehicles: 24, stops: 1248,
    workers: 86, efficiency: 94.2, delta: "+5.4%",
    insight: "TR-008 transporti marshrutda kechikmoqda. Keyingi yig‘ish nuqtasini TR-021 ga o‘tkazish jarayonni tezlashtirishi mumkin.",
    alert: "TR-008 marshrutida kechikish aniqlandi.",
  },
  peak: {
    label: "Yuqori yuklama", collected: 154.6, activeVehicles: 27, stops: 1386,
    workers: 98, efficiency: 91.6, delta: "+2.8%",
    insight: "P-112 konteyneri tez to‘lmoqda. TR-021 marshrutini shu nuqta orqali o‘tkazish tavsiya etiladi.",
    alert: "P-112 nuqtasida to‘lish darajasi yuqori.",
  },
  alert: {
    label: "Ogohlantirish", collected: 117.3, activeVehicles: 22, stops: 1124,
    workers: 82, efficiency: 86.8, delta: "−3.1%",
    insight: "TR-008 kechikmoqda va ikki nuqta xizmat kutmoqda. Yaqin jamoani qayta yo‘naltirishni ko‘rib chiqing.",
    alert: "TR-008 kechikmoqda. 2 ta nuqta navbatda.",
  },
};

export const formatCount = value => String(value).replace(/\B(?=(\d{3})+(?!\d))/g, ",");

export function buildDemoSnapshot(scenario, tick) {
  const base = demoScenarios[scenario];
  return {
    ...base,
    scenario,
    collected: +(base.collected + tick * .8).toFixed(1),
    stops: base.stops + tick * 7,
    efficiency: +(Math.min(98.5, base.efficiency + tick * .12)).toFixed(1),
  };
}
