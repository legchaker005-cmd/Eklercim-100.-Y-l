/* =========================================================
   Eklercim Pasta & Cafe - Karabük 100. Yıl
   Core Engine, Security & Cloud Sync (app.js)
   ========================================================= */

(function () {
  "use strict";

  // ---------------------------------------------------------
  // 1. إعدادات المزامنة السحابية (Supabase Realtime / REST)
  // ضع رابط ومفتاح Supabase هنا لتفعيل المزامنة بين الهواتف والكاشير
  // إذا تُركت فارغة يعمل التطبيق محلياً وبين التبويبات تلقائياً
  // ---------------------------------------------------------
  const CLOUD_CONFIG = {
    SUPABASE_URL: "", // مثال: "https://xyzcompany.supabase.co"
    SUPABASE_ANON_KEY: "" // مثال: "eyJhbGciOiJIUzI1NiIsInR5cCI6..."
  };

  const STORAGE_KEY = "eklercim_100yil_shared_state_v2";
  const CUSTOMER_KEY = "eklercim_100yil_customer_v2";
  const SESSION_CSRF_KEY = "eklercim_csrf_token";

  // ---------------------------------------------------------
  // 2. دوال الحماية والأمان (XSS Sanitization & Price Integrity)
  // ---------------------------------------------------------
  function escapeHTML(str) {
    if (str === null || str === undefined) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function getCSRFToken() {
    let token = sessionStorage.getItem(SESSION_CSRF_KEY);
    if (!token) {
      const arr = new Uint8Array(16);
      crypto.getRandomValues(arr);
      token = Array.from(arr, b => b.toString(16).padStart(2, "0")).join("");
      sessionStorage.setItem(SESSION_CSRF_KEY, token);
    }
    return token;
  }

  // التحقق من السعر الرسمي من الكتالوج لمنع التلاعب بالأسعار في المتصفح
  function getCanonicalPrice(itemId, variantIdx) {
    const item = window.EKLERCIM_DATA.menuItems.find(m => m.id === itemId);
    if (!item || !item.variants[variantIdx]) return 0;
    return Number(item.variants[variantIdx].price) || 0;
  }

  // ---------------------------------------------------------
  // 3. إدارة الحالة المشتركة والمزامنة السحابية (Cloud + Local)
  // ---------------------------------------------------------
  function getDefaultState() {
    return {
      orders: [],
      feedbacks: [],
      loyalty: {
        stamps: 2, // يبدأ بختمين ترحيبيين للتجربة
        freeRewards: 0,
        customerQrId: "EKL-" + Math.floor(100000 + Math.random() * 900000)
      },
      updatedAt: Date.now()
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return getDefaultState();
      const parsed = JSON.parse(raw);
      return {
        orders: Array.isArray(parsed.orders) ? parsed.orders : [],
        feedbacks: Array.isArray(parsed.feedbacks) ? parsed.feedbacks : [],
        loyalty: parsed.loyalty || getDefaultState().loyalty,
        updatedAt: parsed.updatedAt || Date.now()
      };
    } catch (e) {
      return getDefaultState();
    }
  }

  async function saveState(state) {
    state.updatedAt = Date.now();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));

    // إذا تم ربط Supabase يتم رفع التحديث سحابياً فوراً
    if (CLOUD_CONFIG.SUPABASE_URL && CLOUD_CONFIG.SUPABASE_ANON_KEY) {
      try {
        await fetch(`${CLOUD_CONFIG.SUPABASE_URL}/rest/v1/store_state?id=eq.1`, {
          method: "PATCH",
          headers: {
            "apikey": CLOUD_CONFIG.SUPABASE_ANON_KEY,
            "Authorization": `Bearer ${CLOUD_CONFIG.SUPABASE_ANON_KEY}`,
            "Content-Type": "application/json",
            "Prefer": "return=minimal"
          },
          body: JSON.stringify({ payload: state, updated_at: new Date().toISOString() })
        });
      } catch (err) {
        console.warn("Cloud sync fallback to local:", err);
      }
    }
  }

  async function syncFromCloud() {
    if (!CLOUD_CONFIG.SUPABASE_URL || !CLOUD_CONFIG.SUPABASE_ANON_KEY) return null;
    try {
      const res = await fetch(`${CLOUD_CONFIG.SUPABASE_URL}/rest/v1/store_state?id=eq.1&select=payload`, {
        headers: {
          "apikey": CLOUD_CONFIG.SUPABASE_ANON_KEY,
          "Authorization": `Bearer ${CLOUD_CONFIG.SUPABASE_ANON_KEY}`
        }
      });
      const rows = await res.json();
      if (rows && rows[0] && rows[0].payload) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(rows[0].payload));
        return rows[0].payload;
      }
    } catch (e) {
      return null;
    }
    return null;
  }

  // ---------------------------------------------------------
  // 4. حساب العميل (Customer Profile)
  // ---------------------------------------------------------
  function loadCustomer() {
    try {
      return JSON.parse(localStorage.getItem(CUSTOMER_KEY)) || {
        name: "",
        contact: "",
        address: ""
      };
    } catch (e) {
      return { name: "", contact: "", address: "" };
    }
  }

  function saveCustomer(profile) {
    const clean = {
      name: String(profile.name || "").trim().slice(0, 80),
      contact: String(profile.contact || "").trim().slice(0, 100),
      address: String(profile.address || "").trim().slice(0, 240)
    };
    localStorage.setItem(CUSTOMER_KEY, JSON.stringify(clean));
    return clean;
  }

  // ---------------------------------------------------------
  // 5. صوت التنبيه للكاشير وحساب المسافة الجغرافية (Geofencing)
  // ---------------------------------------------------------
  function playCashierChime() {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const notes = [587.33, 880]; // D5 -> A5
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.16);
        gain.gain.setValueAtTime(0.25, ctx.currentTime + idx * 0.16);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.16 + 0.45);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + idx * 0.16);
        osc.stop(ctx.currentTime + idx * 0.16 + 0.46);
      });
    } catch (e) {
      // تجاهل إذا منع المتصفح الصوت قبل التفاعل
    }
  }

  function getDistanceMeters(lat1, lon1, lat2, lon2) {
    const R = 6371e3;
    const p1 = (lat1 * Math.PI) / 180;
    const p2 = (lat2 * Math.PI) / 180;
    const dp = ((lat2 - lat1) * Math.PI) / 180;
    const dl = ((lon2 - lon1) * Math.PI) / 180;
    const a =
      Math.sin(dp / 2) * Math.sin(dp / 2) +
      Math.cos(p1) * Math.cos(p2) * Math.sin(dl / 2) * Math.sin(dl / 2);
    return R * (2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
  }

  // تصدير المحرك المشترك للنوافذ
  window.EklercimCore = {
    escapeHTML,
    getCSRFToken,
    getCanonicalPrice,
    loadState,
    saveState,
    syncFromCloud,
    loadCustomer,
    saveCustomer,
    playCashierChime,
    getDistanceMeters,
    isCloudEnabled: Boolean(CLOUD_CONFIG.SUPABASE_URL && CLOUD_CONFIG.SUPABASE_ANON_KEY)
  };
})();
