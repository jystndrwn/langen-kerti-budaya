/**
 * Helper sinkronisasi jadwal Sanggar Seni Langen Kerti Budaya.
 * Menggunakan Firebase Firestore secara real-time jika firebase-config.js sudah diisi,
 * dan otomatis fallback ke localStorage jika konfigurasi belum diisi.
 */
(function () {
  const STORAGE_KEY = "lkb_schedules_v1";
  const DEFAULT_SCHEDULES = [
    { id: "1", tanggal: "2026-12-15", jamMulai: "07:00", jamSelesai: "14:00", keterangan: "Gong Kebyar (Dewa Yadnya) - Kec. Seririt" },
    { id: "2", tanggal: "2026-12-20", jamMulai: "09:00", jamSelesai: "14:00", keterangan: "Gender Metatah + Ngewayang - Kec. Banjar" },
    { id: "3", tanggal: "2026-12-25", jamMulai: "13:00", jamSelesai: "20:00", keterangan: "Angklung (Pitra Yadnya) - Kec. Seririt" }
  ];

  const cfg = window.LKB_FIREBASE_CONFIG || {};
  const isFirebaseReady =
    typeof firebase !== "undefined" &&
    cfg.apiKey &&
    cfg.projectId &&
    !String(cfg.projectId).startsWith("ISI_");

  let db = null;
  if (isFirebaseReady) {
    if (!firebase.apps.length) {
      firebase.initializeApp(cfg);
    }
    db = firebase.firestore();
  }

  function loadLocal() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [...DEFAULT_SCHEDULES];
    } catch {
      return [...DEFAULT_SCHEDULES];
    }
  }

  function saveLocal(list) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch {}
  }

  window.LKBStore = {
    isCloud: isFirebaseReady,
    subscribeSchedules(onUpdate) {
      if (db) {
        return db.collection("schedules").onSnapshot(
          (snap) => {
            const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
            onUpdate(list);
          },
          () => onUpdate(loadLocal())
        );
      }
      onUpdate(loadLocal());
      window.addEventListener("storage", (e) => {
        if (e.key === STORAGE_KEY) onUpdate(loadLocal());
      });
      return function () {};
    },
    async addSchedule(item) {
      if (db) {
        await db.collection("schedules").add(item);
        return;
      }
      const list = loadLocal();
      list.push({ id: String(Date.now()), ...item });
      saveLocal(list);
    },
    async deleteSchedule(id) {
      if (db) {
        await db.collection("schedules").doc(String(id)).delete();
        return;
      }
      const list = loadLocal().filter((s) => String(s.id) !== String(id));
      saveLocal(list);
    }
  };
})();
