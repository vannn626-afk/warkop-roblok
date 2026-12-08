import { CharacterId } from "./seriesBible";

export type LocationId = "court" | "warkop";

export type ScenePhase =
  | "hook_court"
  | "vandi_intro"
  | "vandi_hero"
  | "friends_intro"
  | "dlg_bimo_1"
  | "dlg_raka_1"
  | "dlg_vandi_1"
  | "dlg_bimo_2"
  | "warkop_transition"
  | "warkop_feast"
  | "bill_arrive"
  | "bill_drop"
  | "courtroom"
  | "raka_100k"
  | "bimo_oscar"
  | "vandi_genius_start"
  | "vandi_skak_raka"
  | "vandi_cashier"
  | "vandi_skak_bimo"
  | "freeze_oof"
  | "raka_mutter"
  | "cta";

export type TimelineSegment = {
  start: number;
  end: number;
  text: string;
  highlight: string;
  location: LocationId;
  scene: ScenePhase;
  speaker: CharacterId | null;
  bubble: string | null;
};

export const VIDEO_FPS = 30;
export const TOTAL_FRAMES = 3400;

export const TIMELINE: TimelineSegment[] = [
  {
    "start": 0,
    "end": 95,
    "text": "Lo pasti punya temen yang pas makan paling kenceng,",
    "highlight": "paling kenceng,",
    "location": "court",
    "scene": "hook_court",
    "speaker": null,
    "bubble": null
  },
  {
    "start": 95,
    "end": 221,
    "text": "tapi pas waktunya bayar... mendadak jadi sibuk ngurusin negara.",
    "highlight": "ngurusin negara.",
    "location": "court",
    "scene": "hook_court",
    "speaker": null,
    "bubble": null
  },
  {
    "start": 221,
    "end": 343,
    "text": "Pulang sekolah sore itu, Vandi baru beres main basket di lapangan.",
    "highlight": "Vandi",
    "location": "court",
    "scene": "vandi_intro",
    "speaker": null,
    "bubble": null
  },
  {
    "start": 343,
    "end": 407,
    "text": "Ganteng, pinter, populer...",
    "highlight": "Ganteng, pinter, populer...",
    "location": "court",
    "scene": "vandi_hero",
    "speaker": null,
    "bubble": null
  },
  {
    "start": 407,
    "end": 516,
    "text": "tapi sayangnya, temen deketnya modelan Bimo sama Raka.",
    "highlight": "Bimo sama Raka.",
    "location": "court",
    "scene": "friends_intro",
    "speaker": null,
    "bubble": null
  },
  {
    "start": 516,
    "end": 645,
    "text": "\"Van! Nongkrong di Warkop Bang Jali yuk, haus banget nih!\" ajak Bimo.",
    "highlight": "Warkop Bang Jali",
    "location": "court",
    "scene": "dlg_bimo_1",
    "speaker": "bimo",
    "bubble": "Van! Nongkrong di Warkop Bang Jali yuk, haus banget nih!"
  },
  {
    "start": 645,
    "end": 790,
    "text": "\"Gas lah, sekalian bahas PR Matematika... yang belum gue kerjain,\" timpal Raka.",
    "highlight": "PR Matematika",
    "location": "court",
    "scene": "dlg_raka_1",
    "speaker": "raka",
    "bubble": "Gas lah, bahas PR Matematika... yang belum gue kerjain."
  },
  {
    "start": 790,
    "end": 926,
    "text": "\"Boleh, tapi kali ini patungan beneran ya. Jangan ada drama,\" kata Vandi.",
    "highlight": "patungan beneran",
    "location": "court",
    "scene": "dlg_vandi_1",
    "speaker": "vandi",
    "bubble": "Boleh, tapi kali ini patungan beneran ya. Jangan ada drama."
  },
  {
    "start": 926,
    "end": 991,
    "text": "\"Aman, Van! Tenang aja!\"",
    "highlight": "Aman, Van!",
    "location": "court",
    "scene": "dlg_bimo_2",
    "speaker": "bimo",
    "bubble": "Aman, Van! Tenang aja!"
  },
  {
    "start": 991,
    "end": 1072,
    "text": "15 menit kemudian di Warkop Bang Jali.",
    "highlight": "Warkop Bang Jali.",
    "location": "warkop",
    "scene": "warkop_transition",
    "speaker": null,
    "bubble": null
  },
  {
    "start": 1072,
    "end": 1189,
    "text": "Es teh tiga, mi instan dua, gorengan tahu isi sepiring penuh...",
    "highlight": "sepiring penuh...",
    "location": "warkop",
    "scene": "warkop_feast",
    "speaker": null,
    "bubble": null
  },
  {
    "start": 1189,
    "end": 1265,
    "text": "ludes disikat Bimo dalam 3 menit.",
    "highlight": "3 menit.",
    "location": "warkop",
    "scene": "warkop_feast",
    "speaker": "bimo",
    "bubble": "NYAM NYAM... enak banget Bang!"
  },
  {
    "start": 1265,
    "end": 1359,
    "text": "Pas udah kenyang, Bang Jali nyamperin bawa nota.",
    "highlight": "bawa nota.",
    "location": "warkop",
    "scene": "bill_arrive",
    "speaker": null,
    "bubble": null
  },
  {
    "start": 1359,
    "end": 1429,
    "text": "\"Totalnya 54 ribu ya, Mas.\"",
    "highlight": "54 ribu",
    "location": "warkop",
    "scene": "bill_drop",
    "speaker": "bang_jali",
    "bubble": "Totalnya 54.000 ya, Mas."
  },
  {
    "start": 1429,
    "end": 1544,
    "text": "Seketika, suasana warkop berubah jadi sidang pengadilan.",
    "highlight": "sidang pengadilan.",
    "location": "warkop",
    "scene": "courtroom",
    "speaker": null,
    "bubble": null
  },
  {
    "start": 1544,
    "end": 1711,
    "text": "Raka langsung ngeluarin jurus klasik. Dompet dibuka, isinya cuma selembar duit merah keramat.",
    "highlight": "duit merah keramat.",
    "location": "warkop",
    "scene": "raka_100k",
    "speaker": null,
    "bubble": null
  },
  {
    "start": 1711,
    "end": 1862,
    "text": "\"Waduh, duit gue cuma 100 ribu utuh nih. Bang Jali pasti gak ada kembalian, kan?\"",
    "highlight": "100 ribu utuh",
    "location": "warkop",
    "scene": "raka_100k",
    "speaker": "raka",
    "bubble": "Waduh, cuma ada 100 ribu utuh nih..."
  },
  {
    "start": 1862,
    "end": 2016,
    "text": "Sementara Bimo? Tangannya sibuk nepok-nepok kantong celana dengan akting kelas Oscar.",
    "highlight": "akting kelas Oscar.",
    "location": "warkop",
    "scene": "bimo_oscar",
    "speaker": null,
    "bubble": null
  },
  {
    "start": 2016,
    "end": 2172,
    "text": "\"Eh, sumpah! Dompet gue ketinggalan di laci kelas! Nanti gue transfer deh, janji!\"",
    "highlight": "ketinggalan di laci kelas!",
    "location": "warkop",
    "scene": "bimo_oscar",
    "speaker": "bimo",
    "bubble": "Sumpah! Dompet gue ketinggalan di kelas!"
  },
  {
    "start": 2172,
    "end": 2278,
    "text": "Mereka kira Vandi bakal pasrah bayarin. Salah besar.",
    "highlight": "Salah besar.",
    "location": "warkop",
    "scene": "vandi_genius_start",
    "speaker": null,
    "bubble": null
  },
  {
    "start": 2278,
    "end": 2361,
    "text": "Otak ranking satu Vandi langsung aktif.",
    "highlight": "ranking satu Vandi",
    "location": "warkop",
    "scene": "vandi_genius_start",
    "speaker": null,
    "bubble": null
  },
  {
    "start": 2361,
    "end": 2487,
    "text": "\"Santai. Raka, 100 ribu lo kasih sini, Bang Jali ada kembaliannya...\"",
    "highlight": "100 ribu lo kasih sini,",
    "location": "warkop",
    "scene": "vandi_skak_raka",
    "speaker": "vandi",
    "bubble": "Raka, 100 ribu lo kasih sini. Bang Jali ada kembalian."
  },
  {
    "start": 2487,
    "end": 2582,
    "text": "\"Tadi gue liat laci kasirnya penuh uang receh.\"",
    "highlight": "penuh uang receh.",
    "location": "warkop",
    "scene": "vandi_cashier",
    "speaker": "vandi",
    "bubble": "Laci kasirnya penuh uang receh kok."
  },
  {
    "start": 2582,
    "end": 2718,
    "text": "\"Terus Bimo... tadi pas di gerbang lo beli cireng pakai QRIS dari HP lo.\"",
    "highlight": "beli cireng pakai QRIS",
    "location": "warkop",
    "scene": "vandi_skak_bimo",
    "speaker": "vandi",
    "bubble": "Bimo, tadi lo beli cireng pakai QRIS di HP lo."
  },
  {
    "start": 2718,
    "end": 2852,
    "text": "\"Jadi, buka m-banking lo sekarang, transfer 18 ribu ke Raka. Beres.\"",
    "highlight": "transfer 18 ribu",
    "location": "warkop",
    "scene": "vandi_skak_bimo",
    "speaker": "vandi",
    "bubble": "Buka m-banking, transfer 18.000 ke Raka. Beres."
  },
  {
    "start": 2852,
    "end": 2946,
    "text": "Bimo sama Raka langsung mematung gak berkutik.",
    "highlight": "mematung",
    "location": "warkop",
    "scene": "freeze_oof",
    "speaker": null,
    "bubble": null
  },
  {
    "start": 2946,
    "end": 3074,
    "text": "Emang susah kalau mau ngibul di depan anak paling pinter se-sekolah.",
    "highlight": "paling pinter se-sekolah.",
    "location": "warkop",
    "scene": "freeze_oof",
    "speaker": null,
    "bubble": null
  },
  {
    "start": 3074,
    "end": 3196,
    "text": "\"Buset dah... temenan sama kalkulator berjalan,\" gumam Raka.",
    "highlight": "kalkulator berjalan,",
    "location": "warkop",
    "scene": "raka_mutter",
    "speaker": "raka",
    "bubble": "Buset dah... temenan sama kalkulator berjalan."
  },
  {
    "start": 3196,
    "end": 3364,
    "text": "Kalau di tongkrongan lo, siapa yang paling sering pake jurus dompet ketinggalan? Komen di bawah!",
    "highlight": "dompet ketinggalan?",
    "location": "warkop",
    "scene": "cta",
    "speaker": null,
    "bubble": null
  }
];

export const getActiveSegment = (frame: number): TimelineSegment => {
  const found = TIMELINE.find((seg) => frame >= seg.start && frame < seg.end);
  return found ?? TIMELINE[TIMELINE.length - 1];
};
