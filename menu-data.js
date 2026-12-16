/* =========================================================
   Eklercim Pasta & Cafe - Karabük 100. Yıl
   Menu Catalog & Multi-Language Dictionary (menu-data.js)
   لتعديل الأسعار أو إضافة أصناف جديدة، عدّل هذا الملف فقط!
   ========================================================= */

window.EKLERCIM_DATA = {
  branchInfo: {
    name: "Eklercim Pasta & Cafe",
    branch: "Karabük 100. Yıl Şubesi",
    hours: "07:00 - 02:00",
    lat: 41.2136,
    lng: 32.6562,
    googleMapsReviewUrl: "https://www.google.com/maps/search/?api=1&query=Eklercim+Karabuk+100+Yil",
    directDiscountRate: 0.15 // خصم 15% مقارنة بتطبيقات التوصيل
  },

  // الكوبونات المتاحة للعملاء
  coupons: [
    {
      code: "YUZUNCUYIL15",
      discountPercent: 15,
      title: {
        tr: "%15 Doğrudan Sipariş İndirimi",
        ar: "خصم 15% للطلب المباشر",
        en: "15% Direct Order Discount"
      },
      desc: {
        tr: "Yemeksepeti komisyonu yerine doğrudan size özel otomatik indirim.",
        ar: "خصم تلقائي لك بدلاً من عمولات تطبيقات التوصيل.",
        en: "Automatic direct discount instead of delivery app commissions."
      }
    },
    {
      code: "OGRENCI20",
      discountPercent: 20,
      title: {
        tr: "100. Yıl Öğrenci Kahve + Ekler",
        ar: "عرض طلاب 100. Yıl (قهوة + إكلير)",
        en: "100. Yıl Student Coffee + Eclair"
      },
      desc: {
        tr: "250 TL üzeri yurt ve mahalle siparişlerinde geçerli ekstra avantaj.",
        ar: "ميزة إضافية للطلبات فوق 250 ليرة في الحي والسكنات.",
        en: "Extra perk on neighborhood & dorm orders over 250 TL."
      }
    }
  ],

  // التصنيفات
  categories: [
    { id: "all", label: { tr: "Tümü", ar: "الكل", en: "All" }, icon: "✨" },
    { id: "ekler", label: { tr: "Ekler Çeşitleri", ar: "أنواع الإكلير", en: "Eclairs" }, icon: "🍫" },
    { id: "sutlu", label: { tr: "Sütlü & Kaşık", ar: "حلويات الملعقة", en: "Milk Desserts" }, icon: "🍮" },
    { id: "pasta", label: { tr: "Pasta & Cheesecake", ar: "كيك وتشيز كيك", en: "Cakes" }, icon: "🎂" },
    { id: "kahvalti", label: { tr: "Kahvaltı & Börek", ar: "فطور ومعجنات", en: "Breakfast" }, icon: "🥐" },
    { id: "icecek", label: { tr: "Kahve & İçecek", ar: "قهوة ومشروبات", en: "Drinks" }, icon: "☕" }
  ],

  // قائمة المنتجات الكاملة (الأسعار بالليرة التركية TL)
  menuItems: [
    {
      id: "ekler-klasik",
      category: "ekler",
      freshToday: true,
      image: "https://images.unsplash.com/photo-1612203985729-70726954388c?auto=format&fit=crop&w=500&q=80",
      name: {
        tr: "Klasik Çikolatalı Ekler",
        ar: "إكلير الشوكولاتة الكلاسيكي",
        en: "Classic Chocolate Eclair"
      },
      desc: {
        tr: "Günlük taze pastacı kreması ve Belçika sütlü çikolata sosu ile.",
        ar: "كريمة باتيسيري طازجة يومياً مغطاة بالشوكولاتة البلجيكية.",
        en: "Daily fresh pastry cream glazed with Belgian milk chocolate."
      },
      variants: [
        { label: { tr: "250 gr (4-5 Adet)", ar: "250 غرام (4-5 قطع)", en: "250g (4-5 pcs)" }, price: 145 },
        { label: { tr: "500 gr (8-10 Adet)", ar: "500 غرام (8-10 قطع)", en: "500g (8-10 pcs)" }, price: 275 },
        { label: { tr: "1 Kg Kutu (18-20 Adet)", ar: "علبة 1 كيلو (18-20 قطعة)", en: "1 Kg Box (18-20 pcs)" }, price: 520 }
      ]
    },
    {
      id: "ekler-antep",
      category: "ekler",
      freshToday: true,
      image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=500&q=80",
      name: {
        tr: "Antep Fıstıklı Özel Ekler",
        ar: "إكلير الفستق الحلبي الفاخر",
        en: "Pistachio Signature Eclair"
      },
      desc: {
        tr: "Boz Antep fıstığı kreması ve kavrulmuş fıstık parçacıklarıyla.",
        ar: "محشو بكريمة الفستق الحلبي الفاخر ومزين بالفستق المحمص.",
        en: "Filled with rich Antep pistachio cream and roasted pistachio."
      },
      variants: [
        { label: { tr: "250 gr", ar: "250 غرام", en: "250g" }, price: 175 },
        { label: { tr: "500 gr", ar: "500 غرام", en: "500g" }, price: 330 },
        { label: { tr: "1 Kg Kutu", ar: "علبة 1 كيلو", en: "1 Kg Box" }, price: 630 }
      ]
    },
    {
      id: "ekler-lotus",
      category: "ekler",
      freshToday: true,
      image: "https://images.unsplash.com/photo-1621303837174-89787a7d4729?auto=format&fit=crop&w=500&q=80",
      name: {
        tr: "Lotus Biscoff & Karamel Ekler",
        ar: "إكلير لوتس وكراميل",
        en: "Lotus Biscoff & Caramel Eclair"
      },
      desc: {
        tr: "Karamelize Lotus bisküvi kreması ve çıtır bisküvi kırıntıları.",
        ar: "كريمة بسكويت اللوتس المكرملة مع قطع البسكويت المقرمشة.",
        en: "Caramelized Lotus Biscoff cream with crunchy biscuit crumble."
      },
      variants: [
        { label: { tr: "250 gr", ar: "250 غرام", en: "250g" }, price: 165 },
        { label: { tr: "500 gr", ar: "500 غرام", en: "500g" }, price: 310 }
      ]
    },
    {
      id: "ekler-karisik",
      category: "ekler",
      freshToday: true,
      image: "https://images.unsplash.com/photo-1587668178277-295251f900ce?auto=format&fit=crop&w=500&q=80",
      name: {
        tr: "Karışık Gurme Ekler Kutusu",
        ar: "علبة إكلير مشكلة (8 نكهات)",
        en: "Assorted Gourmet Eclair Box"
      },
      desc: {
        tr: "Çikolata, Fıstık, Frambuaz, Lotus, Beyaz Çikolata ve Karamel seçkisi.",
        ar: "تشكيلة فاخرة من الشوكولاتة، الفستق، التوت، اللوتس والكراميل.",
        en: "Chef's selection of Chocolate, Pistachio, Raspberry, Lotus & Caramel."
      },
      variants: [
        { label: { tr: "500 gr Karışık", ar: "500 غرام مشكل", en: "500g Assorted" }, price: 300 },
        { label: { tr: "1 Kg Karışık", ar: "1 كيلو مشكل", en: "1 Kg Assorted" }, price: 580 }
      ]
    },
    {
      id: "magnolia-cilek",
      category: "sutlu",
      freshToday: true,
      image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=500&q=80",
      name: {
        tr: "Çilekli Magnolia",
        ar: "ماغنوليا الفراولة الطازجة",
        en: "Fresh Strawberry Magnolia"
      },
      desc: {
        tr: "Özel ipeksi krema, taze dağ çilekleri ve yulaflı bisküvi katmanları.",
        ar: "كريمة حريرية خاصة مع شرائح الفراولة الطازجة وبسكويت الشوفان.",
        en: "Silky pastry cream layered with fresh strawberries and biscuit crumbs."
      },
      variants: [
        { label: { tr: "Tek Porsiyon Kase", ar: "كوب فردي", en: "Single Cup" }, price: 135 }
      ]
    },
    {
      id: "profiterol-ozel",
      category: "sutlu",
      freshToday: true,
      image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=500&q=80",
      name: {
        tr: "Belçika Çikolatalı Profiterol",
        ar: "بروفيترول بالشوكولاتة البلجيكية",
        en: "Belgian Chocolate Profiterole"
      },
      desc: {
        tr: "Bol vanilya kremalı hamur topları ve yoğun sıcak çikolata sosu.",
        ar: "كرات شو محشوة بكريمة الفانيليا مغمورة بصلصة الشوكولاتة الغنية.",
        en: "Vanilla cream puffs drenched in rich Belgian chocolate ganache."
      },
      variants: [
        { label: { tr: "1 Porsiyon", ar: "1 حصة", en: "1 Portion" }, price: 140 }
      ]
    },
    {
      id: "san-sebastian",
      category: "pasta",
      freshToday: true,
      image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=500&q=80",
      name: {
        tr: "San Sebastian Cheesecake",
        ar: "تشيز كيك سان سيباستيان",
        en: "San Sebastian Cheesecake"
      },
      desc: {
        tr: "Akışkan iç dokusu ve yanında sıcak Belçika çikolata sosu ile servis edilir.",
        ar: "قوام كريمي ذائب يُقدم مع صوص الشوكولاتة البلجيكية الساخنة.",
        en: "Creamy burnt Basque cheesecake served with warm Belgian chocolate."
      },
      variants: [
        { label: { tr: "1 Dilim (Çikolata Soslu)", ar: "قطعة واحدة مع صوص", en: "1 Slice w/ Chocolate" }, price: 165 }
      ]
    },
    {
      id: "dogum-gunu-pasta",
      category: "pasta",
      freshToday: true,
      isCustomCake: true,
      image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=500&q=80",
      name: {
        tr: "Özel Doğum Günü Pastası (Yazılı)",
        ar: "قالب كيك أعياد الميلاد (مع كتابة)",
        en: "Custom Birthday Cake (Personalized)"
      },
      desc: {
        tr: "Üzerine ücretsiz isim/not yazılır, mum ve maytap hediyeli teslim edilir.",
        ar: "كتابة عبارة تهنئة مجاناً على الكيك مع شموع هدية.",
        en: "Free custom message written on cake + complimentary candles."
      },
      variants: [
        { label: { tr: "No:0 (4-6 Kişilik)", ar: "حجم وسط (4-6 أشخاص)", en: "Medium (4-6 Pax)" }, price: 460 },
        { label: { tr: "No:1 (8-10 Kişilik)", ar: "حجم كبير (8-10 أشخاص)", en: "Large (8-10 Pax)" }, price: 620 }
      ]
    },
    {
      id: "su-boregi",
      category: "kahvalti",
      freshToday: true,
      image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=500&q=80",
      name: {
        tr: "Sıcak Peynirli Su Böreği",
        ar: "بوراك تركي ساخن بالجبن",
        en: "Warm Cheese Su Böreği"
      },
      desc: {
        tr: "Sabah 07:00'den itibaren fırından taze çıkan tereyağlı su böreği.",
        ar: "يُخبز طازجاً بالزبدة الطبيعية ابتداءً من الساعة 07:00 صباحاً.",
        en: "Freshly baked every morning from 07:00 with butter and white cheese."
      },
      variants: [
        { label: { tr: "1 Porsiyon", ar: "1 صحن", en: "1 Portion" }, price: 115 },
        { label: { tr: "500 gr", ar: "500 غرام", en: "500g" }, price: 210 }
      ]
    },
    {
      id: "ice-latte",
      category: "icecek",
      freshToday: false,
      image: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=500&q=80",
      name: {
        tr: "Ice Caramel Latte / Sıcak Latte",
        ar: "آيس كراميل لاتيه / لاتيه ساخن",
        en: "Iced Caramel Latte / Hot Latte"
      },
      desc: {
        tr: "%100 Arabica çekirdeklerinden taze çekilmiş espresso ve krema.",
        ar: "إسبريسو محضر طازجاً من حبوب أرابيكا 100% مع الحليب الكريمي.",
        en: "Freshly pulled 100% Arabica espresso with velvety milk."
      },
      variants: [
        { label: { tr: "Büyük Boy (Large)", ar: "حجم كبير", en: "Large" }, price: 95 }
      ]
    },
    {
      id: "turk-kahvesi",
      category: "icecek",
      freshToday: false,
      image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=500&q=80",
      name: {
        tr: "Közde Türk Kahvesi (Ekler İkramlı)",
        ar: "قهوة تركية على الجمر (مع قطعة إكلير)",
        en: "Turkish Coffee (w/ Mini Eclair)"
      },
      desc: {
        tr: "Yanında 1 adet mini klasik ekler ikramı ile servis edilir.",
        ar: "تُقدم مع قطعة ميني إكلير ضيافة مجانية.",
        en: "Served with 1 complimentary mini classic eclair."
      },
      variants: [
        { label: { tr: "Tek Fincan", ar: "فنجان واحد", en: "Single Cup" }, price: 75 }
      ]
    }
  ],

  // قاموس الواجهة بـ 3 لغات
  i18n: {
    tr: {
      subtitle: "Karabük 100. Yıl • 07:00 - 02:00",
      couponsBtn: "Kuponlarım",
      directBadge: "%15 Web İndirimi Aktif",
      promoTitle: "Yemeksepeti'ne Komisyon Yok, Size %15 İndirim Var!",
      promoSub: "100. Yıl içi hızlı teslimat • 5 Al 1 Bedava QR Sadakat Kartı",
      tabMenu: "Menü",
      tabLoyalty: "Sadakat QR",
      tabOrders: "Siparişlerim",
      tabAccount: "Hesabım",
      freshBadge: "Bugün Taze 🔥",
      addBtn: "Ekle",
      cartView: "Sepeti Gör",
      cartTitle: "Sipariş Sepetim",
      orderTypeLabel: "Teslimat Şekli",
      typeDelivery: "Adrese Teslim",
      typePickup: "Gel-Al (Şubeden)",
      typeTable: "Masaya Servis",
      addressLabel: "Teslimat Adresi (Mahalle, Sokak, Bina/No)",
      addressPlaceholder: "Örn: 100. Yıl Mah. 1005. Cad. No:12 Daire:4",
      tablePlaceholder: "Masa Numaranız (1 - 20)",
      phoneLabel: "Telefon veya E-posta",
      nameLabel: "Ad Soyad",
      paymentLabel: "Ödeme Yöntemi",
      payCash: "Kapıda Nakit",
      payCard: "Kapıda Kredi Kartı",
      payOnline: "Kasada Ödeme",
      useRewardCheck: "1 Bedava Ekler/Kahve Hakkımı Kullan",
      subtotal: "Ara Toplam",
      webDiscount: "Doğrudan Sipariş İndirimi (%15)",
      rewardDiscount: "Sadakat Hediyesi İndirimi",
      total: "Ödenecek Tutar",
      submitOrder: "Siparişi Onayla (Komisyonsuz)",
      loyaltyTitle: "5 Al, 6.'sı Bedava!",
      loyaltyDesc: "Siparişiniz teslim edildiğinde damganız otomatik eklenir. Hediyelerinizi biriktirip dilediğiniz zaman kullanabilirsiniz.",
      earnedGifts: "Biriken Bedava Hakkınız",
      useGiftNow: "1 Hediye Kullan (Sepete Ekle)",
      geoBtn: "Yakınlık Bildirimini Aç (100. Yıl)",
      geoActive: "Konum Takibi Aktif • Şubeye yaklaşınca hatırlatılır",
      accountTitle: "Müşteri Hesabım",
      accountSub: "Bilgilerinizi kaydedin, sonraki siparişlerinizde adresiniz otomatik dolsun.",
      saveAccountBtn: "Bilgilerimi Kaydet",
      ordersEmpty: "Henüz aktif siparişiniz bulunmuyor.",
      confirmReceivedBtn: "Siparişi Teslim Aldım (+1 Damga)",
      rateTitle: "Deneyiminiz Nasıldı?",
      rateSub: "Puanınız bizim için çok değerli!",
      privateComplaintTitle: "Üzgünüz! Telafi Etmek İsteriz",
      privateComplaintSub: "Notunuz doğrudan şube yöneticisine iletilecektir.",
      sendFeedbackBtn: "Yöneticiye İlet & Hediye Kodu Al"
    },
    ar: {
      subtitle: "كارابوك 100. Yıl • 07:00 - 02:00",
      couponsBtn: "كوبوناتي",
      directBadge: "خصم 15% للطلب المباشر",
      promoTitle: "بدون عمولة التطبيقات.. وفّر 15% مباشرة!",
      promoSub: "توصيل سريع داخل حي 100. Yıl • اشترِ 5 واحصل على 6 مجاناً",
      tabMenu: "المنيو",
      tabLoyalty: "بطاقة الولاء",
      tabOrders: "طلباتي",
      tabAccount: "حسابي",
      freshBadge: "طازج اليوم 🔥",
      addBtn: "أضف",
      cartView: "عرض السلة",
      cartTitle: "سلة الطلبات",
      orderTypeLabel: "طريقة الاستلام",
      typeDelivery: "توصيل للعنوان",
      typePickup: "استلام من الفرع",
      typeTable: "على الطاولة",
      addressLabel: "عنوان التوصيل التفصيلي",
      addressPlaceholder: "مثال: حي 100. Yıl، شارع 1005، بناء 12، شقة 4",
      tablePlaceholder: "رقم الطاولة (1 - 20)",
      phoneLabel: "رقم الهاتف أو Gmail",
      nameLabel: "الاسم الكامل",
      paymentLabel: "طريقة الدفع",
      payCash: "نقداً عند الاستلام",
      payCard: "بطاقة بنكية عند الاستلام",
      payOnline: "الدفع عند الكاشير",
      useRewardCheck: "استخدام 1 هدية مجانية من رصيدي",
      subtotal: "المجموع الفرعي",
      webDiscount: "خصم الطلب المباشر (15%)",
      rewardDiscount: "خصم هدية الولاء",
      total: "الإجمالي النهائي",
      submitOrder: "تأكيد الطلب المباشر",
      loyaltyTitle: "اشترِ 5، واحصل على الـ 6 مجاناً!",
      loyaltyDesc: "يُضاف الختم تلقائياً عند استلام طلبك. يمكنك تجميع الهدايا واستخدامها وقتما تشاء.",
      earnedGifts: "رصيد الهدايا المجانية",
      useGiftNow: "استخدم 1 هدية الآن",
      geoBtn: "تفعيل تنبيه الاقتراب من المحل",
      geoActive: "التنبيه الجغرافي مفعل • سنرحب بك عند اقترابك",
      accountTitle: "حسابي الشخصي",
      accountSub: "احفظ بياناتك وعنوانك ليتم تعبئته تلقائياً في كل طلب.",
      saveAccountBtn: "حفظ البيانات",
      ordersEmpty: "لا توجد طلبات مسجلة حالياً.",
      confirmReceivedBtn: "تأكيد استلام الطلب (+1 ختم)",
      rateTitle: "كيف كانت تجربتك اليوم؟",
      rateSub: "رأيك يساعدنا على تقديم الأفضل دائماً",
      privateComplaintTitle: "نعتذر منك! نود تعويضك فوراً",
      privateComplaintSub: "ستصل ملاحظتك لمدير الفرع مباشرة بسرية تامة.",
      sendFeedbackBtn: "إرسال للإدارة والحصول على كود تعويض"
    },
    en: {
      subtitle: "Karabük 100. Yıl • 07:00 - 02:00",
      couponsBtn: "My Coupons",
      directBadge: "15% Direct Web Discount",
      promoTitle: "Skip Delivery App Fees & Save 15% Instantly!",
      promoSub: "Fast delivery in 100. Yıl • Buy 5 Get 6th Free QR Card",
      tabMenu: "Menu",
      tabLoyalty: "Loyalty QR",
      tabOrders: "My Orders",
      tabAccount: "Account",
      freshBadge: "Fresh Today 🔥",
      addBtn: "Add",
      cartView: "View Cart",
      cartTitle: "Your Order Cart",
      orderTypeLabel: "Delivery Method",
      typeDelivery: "Home/Dorm Delivery",
      typePickup: "Store Pickup",
      typeTable: "Table Service",
      addressLabel: "Full Delivery Address",
      addressPlaceholder: "e.g. 100. Yıl Mah. 1005. Cad. No:12 Apt:4",
      tablePlaceholder: "Table Number (1 - 20)",
      phoneLabel: "Phone or Gmail",
      nameLabel: "Full Name",
      paymentLabel: "Payment Method",
      payCash: "Cash on Delivery",
      payCard: "Card on Delivery",
      payOnline: "Pay at Counter",
      useRewardCheck: "Redeem 1 Free Eclair/Coffee Gift",
      subtotal: "Subtotal",
      webDiscount: "Direct Order Discount (15%)",
      rewardDiscount: "Loyalty Gift Discount",
      total: "Total Amount",
      submitOrder: "Confirm Direct Order",
      loyaltyTitle: "Buy 5, Get the 6th Free!",
      loyaltyDesc: "Stamps are added automatically upon order delivery. Accumulate gifts and redeem anytime.",
      earnedGifts: "Available Free Gifts",
      useGiftNow: "Redeem 1 Gift Now",
      geoBtn: "Enable Store Proximity Reminder",
      geoActive: "Proximity Alert Active • We'll greet you nearby",
      accountTitle: "Customer Account",
      accountSub: "Save your contact info and address for 1-click future orders.",
      saveAccountBtn: "Save Details",
      ordersEmpty: "You have no orders yet.",
      confirmReceivedBtn: "Confirm Order Received (+1 Stamp)",
      rateTitle: "How was your experience?",
      rateSub: "Your feedback matters to us!",
      privateComplaintTitle: "We're Sorry! Let Us Make It Right",
      privateComplaintSub: "Your note goes directly and privately to the branch manager.",
      sendFeedbackBtn: "Send to Manager & Get Voucher"
    }
  }
};
