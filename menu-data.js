/* =========================================================
   Eklercim Pasta & Cafe - Karabük 100. Yıl
   Menu Catalog & Multi-Language Dictionary (menu-data.js)
   لتعديل الأسعار أو إضافة أصناف جديدة، عدّل هذا الملف فقط!
   ========================================================= */

window.EKLERCIM_DATA = {
  branchInfo: {
    name: "Eklercim Pasta & Cafe",
    branch: "Karabük 100. Yıl Şubesi",
    address: "100. Yıl Mah. 1003. Cad. No:53 Karabük / Merkez",
    phone: "0505 901 99 50",
    hours: "07:00 - 02:00",
    lat: 41.2136,
    lng: 32.6562,
    googleMapsReviewUrl: "https://www.google.com/maps/place//data=!4m2!3m1!19sChIJw_8G5SJVg0ARMAGy6DU5CnI",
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
    { id: "sutlu", label: { tr: "Tatlı & Spoonfull", ar: "حلويات الملعقة", en: "Desserts" }, icon: "🍮" },
    { id: "pasta", label: { tr: "Adet & Yaş Pastalar", ar: "الكيك وقوالب المناسبات", en: "Cakes" }, icon: "🎂" },
    { id: "kahvalti", label: { tr: "Kahvaltılık & Börek", ar: "فطور ومعجنات", en: "Bakery" }, icon: "🥐" },
    { id: "kiloluk", label: { tr: "Kurabiye & Tartolet", ar: "كوكيز وتارتوليت", en: "Cookies" }, icon: "🍪" },
    { id: "icecek", label: { tr: "Kahve & İçecek", ar: "قهوة ومشروبات", en: "Drinks" }, icon: "☕" }
  ],

  // قائمة المنتجات الكاملة لفرع Karabük 100. Yıl (الأسعار بالليرة التركية TL)
  menuItems: [
    // ==================== 1. EKLER ÇEŞİTLERİ ====================
    {
      id: "ekler-siyah",
      category: "ekler",
      freshToday: true,
      image: "https://images.unsplash.com/photo-1612203985729-70726954388c?auto=format&fit=crop&w=500&q=80",
      name: {
        tr: "Siyah Kremalı Çikolatalı Ekler",
        ar: "إكلير الشوكولاتة الكلاسيكي",
        en: "Classic Dark Chocolate Eclair"
      },
      desc: {
        tr: "Günlük taze pastacı kreması ve yoğun Belçika çikolata sosu ile.",
        ar: "كريمة باتيسيري طازجة يومياً مغطاة بالشوكولاتة البلجيكية.",
        en: "Daily fresh pastry cream glazed with rich Belgian chocolate."
      },
      variants: [
        { label: { tr: "1 Adet", ar: "1 قطعة", en: "1 Piece" }, price: 25 },
        { label: { tr: "Büyük Boy (Adet)", ar: "حجم كبير (قطعة)", en: "Large (1 Pc)" }, price: 60 },
        { label: { tr: "500 gr Kutu", ar: "علبة 500 غرام", en: "500g Box" }, price: 300 }
      ]
    },
    {
      id: "ekler-beyaz",
      category: "ekler",
      freshToday: true,
      image: "https://images.unsplash.com/photo-1587668178277-295251f900ce?auto=format&fit=crop&w=500&q=80",
      name: {
        tr: "Beyaz Kremalı Ekler",
        ar: "إكلير الكريمة البيضاء",
        en: "White Cream Eclair"
      },
      desc: {
        tr: "İpeksi beyaz vanilya kreması ve beyaz çikolata kaplamalı özel ekler.",
        ar: "محشو بكريمة الفانيليا البيضاء الناعمة ومغطى بالشوكولاتة البيضاء.",
        en: "Silky white vanilla pastry cream coated in white chocolate."
      },
      variants: [
        { label: { tr: "1 Adet", ar: "1 قطعة", en: "1 Piece" }, price: 26 },
        { label: { tr: "Büyük Boy (Adet)", ar: "حجم كبير (قطعة)", en: "Large (1 Pc)" }, price: 60 },
        { label: { tr: "500 gr Kutu", ar: "علبة 500 غرام", en: "500g Box" }, price: 340 }
      ]
    },
    {
      id: "ekler-antep",
      category: "ekler",
      freshToday: true,
      image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=500&q=80",
      name: {
        tr: "Antep Fıstıklı Ekler",
        ar: "إكلير الفستق الحلبي الفاخر",
        en: "Antep Pistachio Eclair"
      },
      desc: {
        tr: "Boz Antep fıstığı kreması ve kavrulmuş fıstık parçacıklarıyla.",
        ar: "محشو بكريمة الفستق الحلبي الفاخر ومزين بالفستق المحمص.",
        en: "Filled with rich Antep pistachio cream and roasted pistachio."
      },
      variants: [
        { label: { tr: "1 Adet", ar: "1 قطعة", en: "1 Piece" }, price: 26 },
        { label: { tr: "500 gr Kutu", ar: "علبة 500 غرام", en: "500g Box" }, price: 385 }
      ]
    },
    {
      id: "ekler-lotus",
      category: "ekler",
      freshToday: true,
      image: "https://images.unsplash.com/photo-1621303837174-89787a7d4729?auto=format&fit=crop&w=500&q=80",
      name: {
        tr: "Lotuslu Ekler",
        ar: "إكلير بسكويت اللوتس",
        en: "Lotus Biscoff Eclair"
      },
      desc: {
        tr: "Karamelize Lotus bisküvi kreması ve çıtır bisküvi kırıntıları.",
        ar: "كريمة بسكويت اللوتس المكرملة مع قطع البسكويت المقرمشة.",
        en: "Caramelized Lotus Biscoff cream with crunchy biscuit crumble."
      },
      variants: [
        { label: { tr: "1 Adet", ar: "1 قطعة", en: "1 Piece" }, price: 26 },
        { label: { tr: "500 gr Kutu", ar: "علبة 500 غرام", en: "500g Box" }, price: 385 }
      ]
    },
    {
      id: "ekler-karisik",
      category: "ekler",
      freshToday: true,
      image: "https://images.unsplash.com/photo-1587668178277-295251f900ce?auto=format&fit=crop&w=500&q=80",
      name: {
        tr: "Karışık Gurme Ekler Kutusu (16 Çeşit)",
        ar: "علبة إكلير مشكلة (جميع النكهات)",
        en: "Assorted Gourmet Eclair Box"
      },
      desc: {
        tr: "Çikolata, Fıstık, Lotus, Çilek, Frambuaz, Karamel, Fındık, İncir, Limon ve Portakal seçkisi.",
        ar: "تشكيلة فاخرة من الشوكولاتة، الفستق، اللوتس، الفراولة، التوت، الكراميل والبندق.",
        en: "Chef's selection of Chocolate, Pistachio, Lotus, Strawberry, Raspberry & Caramel."
      },
      variants: [
        { label: { tr: "500 gr Karışık", ar: "500 غرام مشكل", en: "500g Assorted" }, price: 385 },
        { label: { tr: "1 Kg Karışık Kutu", ar: "علبة 1 كيلو مشكل", en: "1 Kg Assorted Box" }, price: 740 }
      ]
    },
    {
      id: "ekler-cilek-frambuaz",
      category: "ekler",
      freshToday: true,
      image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=500&q=80",
      name: {
        tr: "Çilekli & Frambuazlı Ekler",
        ar: "إكلير الفراولة والتوت البري",
        en: "Strawberry & Raspberry Eclair"
      },
      desc: {
        tr: "Taze orman meyveleri, çilek ve frambuaz dolgulu ferahlatıcı ekler.",
        ar: "إكلير منعش محشو بكريمة الفراولة والتوت البري الطازج.",
        en: "Refreshing eclair filled with fresh strawberry and raspberry cream."
      },
      variants: [
        { label: { tr: "1 Adet (Çilekli)", ar: "1 قطعة (فراولة)", en: "1 Pc (Strawberry)" }, price: 26 },
        { label: { tr: "1 Adet (Frambuazlı)", ar: "1 قطعة (توت)", en: "1 Pc (Raspberry)" }, price: 26 },
        { label: { tr: "500 gr Karışık Meyveli", ar: "500 غرام فواكه مشكلة", en: "500g Mixed Berry" }, price: 385 }
      ]
    },
    {
      id: "ekler-karamel-findik",
      category: "ekler",
      freshToday: true,
      image: "https://images.unsplash.com/photo-1621303837174-89787a7d4729?auto=format&fit=crop&w=500&q=80",
      name: {
        tr: "Karamelli / Fındıklı / İncirli Ekler",
        ar: "إكلير الكراميل / البندق / التين",
        en: "Caramel / Hazelnut / Fig Eclair"
      },
      desc: {
        tr: "Karamel soslu, kavrulmuş fındıklı, damla çikolatalı, limonlu veya portakallı seçenekler.",
        ar: "خيارات متعددة بالكراميل، البندق المحمص، التين، الليمون أو البرتقال.",
        en: "Choice of Caramel, Roasted Hazelnut, Fig, Lemon, or Orange cream."
      },
      variants: [
        { label: { tr: "1 Adet (Karamel / Fındık)", ar: "1 قطعة (كراميل/بندق)", en: "1 Pc (Caramel/Hazelnut)" }, price: 26 },
        { label: { tr: "1 Adet (İncir / Limon / Portakal)", ar: "1 قطعة (تين/ليمون/برتقال)", en: "1 Pc (Fig/Lemon/Orange)" }, price: 26 },
        { label: { tr: "500 gr Kutu", ar: "علبة 500 غرام", en: "500g Box" }, price: 385 }
      ]
    },
    {
      id: "donut-ozel",
      category: "ekler",
      freshToday: true,
      image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=500&q=80",
      name: {
        tr: "Siyah & Beyaz Kremalı Donut",
        ar: "دونات بالشوكولاتة الداكنة والبيضاء",
        en: "Dark & White Glazed Donut"
      },
      desc: {
        tr: "Yumuşacık hamuru ve bol çikolata kaplamasıyla taze günlük donut.",
        ar: "دونات طري وطازج مغطى بالشوكولاتة البلجيكية الفاخرة.",
        en: "Soft daily baked donut glazed with dark or white chocolate."
      },
      variants: [
        { label: { tr: "Siyah Kremalı Donut", ar: "دونات شوكولاتة داكنة", en: "Dark Chocolate Donut" }, price: 60 },
        { label: { tr: "Beyaz Kremalı Donut", ar: "دونات كريمة بيضاء", en: "White Cream Donut" }, price: 60 }
      ]
    },

    // ==================== 2. TATLI & SPOONFULL ====================
    {
      id: "spoonfull-ozel",
      category: "sutlu",
      freshToday: true,
      image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=500&q=80",
      name: {
        tr: "Spoonfull & Lotuslu Spoonfull",
        ar: "سبون فول كلاسيك وسبون فول لوتس",
        en: "Classic & Lotus Spoonfull"
      },
      desc: {
        tr: "Özel kek parçaları, ipeksi pastacı kreması ve Belçika çikolata/Lotus sosu.",
        ar: "طبقات الكيك الطري مع الكريمة الخاصة وصوص الشوكولاتة البلجيكية أو اللوتس.",
        en: "Soft cake bites layered with silky pastry cream and Belgian chocolate or Lotus."
      },
      variants: [
        { label: { tr: "Klasik Spoonfull", ar: "سبون فول كلاسيك", en: "Classic Spoonfull" }, price: 215 },
        { label: { tr: "Lotuslu Spoonfull", ar: "سبون فول لوتس", en: "Lotus Spoonfull" }, price: 215 }
      ]
    },
    {
      id: "supangle-tiramisu",
      category: "sutlu",
      freshToday: true,
      image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=500&q=80",
      name: {
        tr: "Supangle / Tiramisu / Karamelli Trileçe",
        ar: "سوبانغلي / تيراميسو / تريليتشا كراميل",
        en: "Supangle / Tiramisu / Caramel Trileçe"
      },
      desc: {
        tr: "Günlük taze hazırlanan sütlü ve çikolatalı klasik tatlı seçenekleri.",
        ar: "خيارات الحلويات الكلاسيكية الطازجة يومياً: سوبانغلي، تيراميسو، أو تريليتشا.",
        en: "Freshly prepared daily classics: Supangle, Tiramisu, or Caramel Trileçe."
      },
      variants: [
        { label: { tr: "Supangle (1 Kişilik)", ar: "سوبانغلي", en: "Supangle" }, price: 140 },
        { label: { tr: "Karamelli Trileçe (Dilim)", ar: "تريليتشا بالكراميل", en: "Caramel Trileçe" }, price: 140 },
        { label: { tr: "Tiramisu (Dilim)", ar: "تيراميسو", en: "Tiramisu" }, price: 155 }
      ]
    },
    {
      id: "islak-kek-mozaik",
      category: "sutlu",
      freshToday: true,
      image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=500&q=80",
      name: {
        tr: "Bol Soslu Islak Kek & Mozaik Pasta",
        ar: "كيك الشوكولاتة الرطب وموزاييك كيك",
        en: "Chocolate Wet Cake & Mosaic Cake"
      },
      desc: {
        tr: "Yoğun kakaolu ıslak kek veya bisküvili klasik mozaik pasta dilimi.",
        ar: "قطعة كيك غنية بصوص الشوكولاتة الساخن أو كيك الموزاييك الكلاسيكي.",
        en: "Rich cocoa wet cake slice or classic chocolate biscuit mosaic cake."
      },
      variants: [
        { label: { tr: "Islak Kek (Dilim)", ar: "كيك رطب بالشوكولاتة", en: "Wet Cake Slice" }, price: 140 },
        { label: { tr: "Mozaik Pasta (Dilim)", ar: "موزاييك كيك", en: "Mosaic Cake Slice" }, price: 145 }
      ]
    },
    {
      id: "bomba-toplar",
      category: "sutlu",
      freshToday: true,
      image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=500&q=80",
      name: {
        tr: "Bomba Kurabiye / Meyve & Kestane Topu",
        ar: "كوكيز بومبا / كرات الفواكه والكستناء",
        en: "Bomba Cookie / Fruit & Chestnut Truffles"
      },
      desc: {
        tr: "İçi akışkan çikolatalı İzmir bomba veya tek lokmalık meyve/kestane topları.",
        ar: "كوكيز محشو بالشوكولاتة السائلة أو كرات الكستناء والفواكه اللذيذة.",
        en: "Molten chocolate-filled Bomba cookie or bite-sized fruit/chestnut truffles."
      },
      variants: [
        { label: { tr: "Bomba Kurabiye (Adet)", ar: "كوكيز بومبا (قطعة)", en: "Bomba Cookie (1 Pc)" }, price: 68 },
        { label: { tr: "Meyve Topu (Adet)", ar: "كرة فواكه (قطعة)", en: "Fruit Truffle (1 Pc)" }, price: 34 },
        { label: { tr: "Kestane Topu (Adet)", ar: "كرة كستناء (قطعة)", en: "Chestnut Truffle (1 Pc)" }, price: 34 }
      ]
    },

    // ==================== 3. ADET & YAŞ PASTALAR ====================
    {
      id: "adet-pasta-malaga",
      category: "pasta",
      freshToday: true,
      image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=500&q=80",
      name: {
        tr: "Malaga Pasta & Tek Kişilik Adet Pastalar",
        ar: "كيك مالاغا وقوالب كيك فردية",
        en: "Malaga & Individual Mini Cakes"
      },
      desc: {
        tr: "Bütün muzlu Malaga, Fıstıklı Çikolatalı, Çilekli, Frambuazlı ve Rulo Pasta çeşitleri.",
        ar: "كيك مالاغا بالموز الكامل، أو كيك فردي بالفستق، الفراولة، التوت والشوكولاتة.",
        en: "Whole banana Malaga cake or individual Pistachio, Strawberry, Raspberry & Chocolate cakes."
      },
      variants: [
        { label: { tr: "Malaga Pasta (1 Kişilik)", ar: "كيك مالاغا", en: "Malaga Cake" }, price: 215 },
        { label: { tr: "Fıstıklı Çikolatalı Adet", ar: "كيك فردي فستق وشوكولاتة", en: "Pistachio Choc Mini" }, price: 215 },
        { label: { tr: "Çilekli / Frambuazlı Adet", ar: "كيك فردي فراولة / توت", en: "Strawberry/Raspberry Mini" }, price: 215 },
        { label: { tr: "Rulo Pasta (500 gr)", ar: "سويسرول (500 غرام)", en: "Swiss Roll (500g)" }, price: 385 }
      ]
    },
    {
      id: "dogum-gunu-pasta",
      category: "pasta",
      freshToday: true,
      isCustomCake: true,
      image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=500&q=80",
      name: {
        tr: "Doğum Günü & Kutlama Pastası (Ücretsiz Yazılı)",
        ar: "قالب كيك أعياد الميلاد والمناسبات (مع كتابة)",
        en: "Celebration & Birthday Cake (Free Message)"
      },
      desc: {
        tr: "Çikolatalı, Fıstıklı, Çilekli veya Meyveli; üzerine ücretsiz yazı, mum ve maytap hediyeli!",
        ar: "بالشوكولاتة، الفستق، الفراولة أو الفواكه مع كتابة عبارة مجاناً وشموع هدية.",
        en: "Chocolate, Pistachio, Strawberry or Mixed Fruit with free custom note & candles!"
      },
      variants: [
        { label: { tr: "4 Kişilik Yaş Pasta", ar: "قالب 4 أشخاص", en: "4-Person Cake" }, price: 470 },
        { label: { tr: "6 Kişilik Yaş Pasta", ar: "قالب 6 أشخاص", en: "6-Person Cake" }, price: 555 },
        { label: { tr: "8 Kişilik Yaş Pasta", ar: "قالب 8 أشخاص", en: "8-Person Cake" }, price: 640 }
      ]
    },

    // ==================== 4. KAHVALTILIK & BÖREK ====================
    {
      id: "acma-pogaca",
      category: "kahvalti",
      freshToday: true,
      image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=500&q=80",
      name: {
        tr: "Sıcak Açma & Poğaça Çeşitleri",
        ar: "فطائر أتشما وبوغاتشا طازجة من الفرن",
        en: "Warm Turkish Açma & Poğaça"
      },
      desc: {
        tr: "Sabah 07:00'den itibaren sıcacık: Sade, Peynirli, Zeytinli, Kıymalı, Sosisli ve Çikolatalı.",
        ar: "مخبوزات صباحية ساخنة من الساعة 07:00: سادة، بالجبن، بالزيتون، باللحم أو الشوكولاتة.",
        en: "Fresh out of the oven from 07:00: Plain, Cheese, Olive, Minced Meat, Sausage & Chocolate."
      },
      variants: [
        { label: { tr: "Poğaça (Peynirli/Kıymalı/Zeytinli)", ar: "بوغاتشا (جبن/لحم/زيتون)", en: "Poğaça (Cheese/Meat/Olive)" }, price: 22 },
        { label: { tr: "Sade Açma", ar: "أتشما سادة", en: "Plain Açma" }, price: 24 },
        { label: { tr: "Dolgulu Açma (Peynir/Çikolata/Sosis)", ar: "أتشما محشوة (جبن/شوكولاتة)", en: "Filled Açma" }, price: 24 }
      ]
    },
    {
      id: "ozel-simit-pizza",
      category: "kahvalti",
      freshToday: true,
      image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=500&q=80",
      name: {
        tr: "Kaşarlı / Çikolatalı Simit & Mini Pizza",
        ar: "سميت محشو وميني بيتزا ساخنة",
        en: "Stuffed Simit & Mini Pizza"
      },
      desc: {
        tr: "Kaşarlı, Sucuklu, Sosisli veya Çikolatalı sıcak simit çeşitleri ve bol malzemeli Mini Pizza.",
        ar: "سميت تركي محشو بالقشقوان أو السجق أو الشوكولاتة، وميني بيتزا طازجة.",
        en: "Warm Simit stuffed with Kashar cheese, Sucuk, or Chocolate, plus fresh Mini Pizza."
      },
      variants: [
        { label: { tr: "Kaşarlı / Sucuklu / Çikolatalı Simit", ar: "سميت محشو (جبن/سجق/شوكولاتة)", en: "Stuffed Simit" }, price: 43 },
        { label: { tr: "Mini Pizza (Adet)", ar: "ميني بيتزا (قطعة)", en: "Mini Pizza (1 Pc)" }, price: 51 }
      ]
    },

    // ==================== 5. KURABİYE, TARTOLET & BAKLAVA ====================
    {
      id: "kurabiye-tartolet",
      category: "kiloluk",
      freshToday: true,
      image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=500&q=80",
      name: {
        tr: "Tatlı / Tuzlu Kurabiye & Tartolet Kutuları",
        ar: "علب بيتي فور وكوكيز وتارتوليت (500 غرام)",
        en: "Sweet/Savory Cookies & Tartolet Boxes"
      },
      desc: {
        tr: "500 gr özel kutuda: Tatlı Kurabiye, Tuzlu Kurabiye, Çilekli/Muzlu Tartolet ve Cevizli Baklava.",
        ar: "علب 500 غرام طازجة: بيتي فور حلو أو مالح، تارتوليت الفراولة والموز، وبقلاوة بالجوز.",
        en: "500g gift boxes: Sweet or Savory Cookies, Strawberry/Banana Tartolets, and Walnut Baklava."
      },
      variants: [
        { label: { tr: "Çilekli Tartolet (500 gr)", ar: "تارتوليت فراولة (500 غرام)", en: "Strawberry Tartolet (500g)" }, price: 215 },
        { label: { tr: "Tatlı / Tuzlu / Karışık Kurabiye (500 gr)", ar: "كوكيز مشكل حلو ومالح (500 غرام)", en: "Assorted Cookies (500g)" }, price: 300 },
        { label: { tr: "Cevizli Baklava (500 gr)", ar: "بقلاوة بالجوز (500 غرام)", en: "Walnut Baklava (500g)" }, price: 385 }
      ]
    },

    // ==================== 6. KAHVE & İÇECEKLER ====================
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
        tr: "%100 Arabica çekirdeklerinden taze çekilmiş espresso ve kadifemsi süt kreması.",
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
        tr: "Közde Türk Kahvesi & Çay",
        ar: "قهوة تركية على الجمر وشاي",
        en: "Turkish Coffee & Tea"
      },
      desc: {
        tr: "Tatlılarınızın yanında taze demlenmiş çay veya közde Türk kahvesi.",
        ar: "قهوة تركية تقليدية أو شاي تركي طازج بجانب الحلويات.",
        en: "Traditional Turkish coffee or freshly brewed tea alongside your dessert."
      },
      variants: [
        { label: { tr: "Türk Kahvesi", ar: "قهوة تركية", en: "Turkish Coffee" }, price: 75 },
        { label: { tr: "Fincan Çay", ar: "كوب شاي", en: "Cup of Tea" }, price: 30 }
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
