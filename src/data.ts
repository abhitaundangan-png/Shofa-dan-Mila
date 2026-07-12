import { WeddingData } from "./types";
import groomImg from "./assets/images/groom_shofa_1783881529253.jpg";
import brideImg from "./assets/images/bride_mila_1783881512602.jpg";

import backgroundMusicUrl from "./assets/musik.mp3";

export const weddingData: WeddingData = {
  groom: {
    fullName: "Layinus Shofa",
    nickname: "Shofa",
    parents: {
      father: "Bapak H. Musri",
      mother: "Ibu Masnunah",
    },
    address: "Dk. Dadapan Sel RT.02 RW.04, Gebangarum, Bonang, Demak",
    image: groomImg,
  },
  bride: {
    fullName: "Vila Nikmatun Ruada",
    nickname: "Mila",
    parents: {
      father: "Bapak Muanas",
      mother: "Ibu Asmanah",
    },
    address: "Dk. Kauman RT.02 RW.03, Gebang, Bonang, Demak",
    image: brideImg,
  },
  akad: {
    title: "Akad Nikah",
    day: "Senin",
    dateStr: "21 September 2026",
    timeStr: "08:00 WIB",
    location: "Kediaman Mempelai Wanita",
    dateObject: new Date("2026-09-21T08:00:00+07:00"),
  },
  resepsi: {
    title: "Acara & Resepsi",
    day: "Rabu",
    dateStr: "23 September 2026",
    timeStr: "19:00 WIB - Selesai",
    location: "Dk. Dadapan Sel RT.02 RW.04, Gebangarum, Bonang, Demak",
    dateObject: new Date("2026-09-23T19:00:00+07:00"),
  },
  map: {
    url: "https://maps.app.goo.gl/hkGVRBhxQqj1WRjm7",
    iframeUrl: "https://maps.google.com/maps?q=Gebangarum,%20Bonang,%20Demak&t=&z=15&ie=UTF8&iwloc=&output=embed",
    address: "Dk. Dadapan Sel RT.02 RW.04, Gebangarum, Bonang, Demak",
  },
};

// Selection of beautiful instrumental background music
// Points to local assets/musik.mp3 (to be manually replaced by user)
export { backgroundMusicUrl };
