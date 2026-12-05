(function () {
    const WHATSAPP_NUMBER = (window.CV11 && window.CV11.whatsapp) || '201554611185';

    const PRODUCTS = [
      // OILY SKIN (4 exact products)
      {
        id: 'oily-foam-cleanser',
        skin: 'oily',
        category: 'cleanser',
        tagEn: '( oily skin )',
        tagAr: '( بشرة دهنية )',
        nameEn: 'Foam Cleanser',
        nameAr: 'غسول فوم للبشرة الدهنية',
        descEn: 'A light, airy foam with green tea and salicylic acid that clears pores without stripping.',
        descAr: 'رغوة خفيفة بالشاي الأخضر وحمض الساليسيليك، بتنضّف المسام من غير ما تنشّف البشرة.',
        price: 18,
        badgeEn: 'Step 01',
        badgeAr: 'الخطوة 01',
        img: ''
      },
      {
        id: 'oily-toner',
        skin: 'oily',
        category: 'toner',
        tagEn: '( oily skin )',
        tagAr: '( بشرة دهنية )',
        nameEn: 'Toner',
        nameAr: 'تونر موازن للبشرة الدهنية',
        descEn: 'An alcohol-free botanical toner that refines pores and keeps shine in check.',
        descAr: 'تونر نباتي من غير كحول، بيصغّر مظهر المسام ويقلّل اللمعان.',
        price: 19,
        badgeEn: 'Step 02',
        badgeAr: 'الخطوة 02',
        img: ''
      },
      {
        id: 'oily-serum',
        skin: 'oily',
        category: 'serum',
        tagEn: '( oily skin )',
        tagAr: '( بشرة دهنية )',
        nameEn: 'Serum',
        nameAr: 'سيروم النياسيناميد والزنك',
        descEn: 'Concentrated niacinamide and zinc to calm skin and reduce excess oil.',
        descAr: 'سيروم مركّز بالنياسيناميد والزنك، بيهدّي البشرة ويقلّل الدهون.',
        price: 26,
        badgeEn: 'Step 03',
        badgeAr: 'الخطوة 03',
        img: ''
      },
      {
        id: 'oily-gel-cream',
        skin: 'oily',
        category: 'moisturizer',
        tagEn: '( oily skin )',
        tagAr: '( بشرة دهنية )',
        nameEn: 'Gel Moisturizer',
        nameAr: 'جل مرطب للبشرة الدهنية',
        descEn: 'Hyaluronic acid, niacinamide, aloe and cucumber in a weightless gel (50 mL).',
        descAr: 'جل خفيف بالهيالورونيك والنياسيناميد والصبار والخيار (50 مل).',
        price: 24,
        badgeEn: 'Step 04',
        badgeAr: 'الخطوة 04',
        img: ''
      },

      // DRY SKIN (4 exact products)
      {
        id: 'dry-milky-cleanser',
        skin: 'dry',
        category: 'cleanser',
        tagEn: '( dry skin )',
        tagAr: '( بشرة جافة )',
        nameEn: 'Milky Cleanser',
        nameAr: 'غسول حليبي للبشرة الجافة',
        descEn: 'A gentle oat-milk cleanser that washes the day away without stripping moisture.',
        descAr: 'غسول حليبي لطيف بالشوفان، بينضّف بشرتك ويحافظ على ترطيبها.',
        price: 20,
        badgeEn: 'Step 01',
        badgeAr: 'الخطوة 01',
        img: ''
      },
      {
        id: 'dry-toner',
        skin: 'dry',
        category: 'toner',
        tagEn: '( dry skin )',
        tagAr: '( بشرة جافة )',
        nameEn: 'Toner',
        nameAr: 'تونر مرطب للبشرة الجافة',
        descEn: 'Rosewater and hyaluronic acid to hydrate dry skin and prep it for the next step.',
        descAr: 'تونر بماء الورد والهيالورونيك، بيرطّب البشرة الجافة ويجهّزها للخطوة الجاية.',
        price: 19,
        badgeEn: 'Step 02',
        badgeAr: 'الخطوة 02',
        img: ''
      },
      {
        id: 'dry-serum',
        skin: 'dry',
        category: 'serum',
        tagEn: '( dry skin )',
        tagAr: '( بشرة جافة )',
        nameEn: 'Serum',
        nameAr: 'سيروم السيراميد المغذي',
        descEn: 'Barrier-repair drops with squalane and vitamin E for soft, comfortable skin.',
        descAr: 'قطرات بالسكوالين وفيتامين E، بترمّم حاجز البشرة وتسيبها ناعمة ومرتاحة.',
        price: 28,
        badgeEn: 'Step 03',
        badgeAr: 'الخطوة 03',
        img: ''
      },
      {
        id: 'dry-cocoa-butter',
        skin: 'dry',
        category: 'moisturizer',
        tagEn: '( dry skin )',
        tagAr: '( بشرة جافة )',
        nameEn: 'Cream Moisturizer',
        nameAr: 'كريم مرطب للبشرة الجافة',
        descEn: 'Ceramides, shea butter and panthenol for 24-hour comfort (50 mL).',
        descAr: 'سيراميد وزبدة شيا وبانثينول لترطيب يدوم 24 ساعة (50 مل).',
        price: 26,
        badgeEn: 'Step 04',
        badgeAr: 'الخطوة 04',
        img: ''
      }
    ];

    const SKIN_COPY = {
      oily: {
        en: {
          heroTitle: 'Balanced skin, without the shine.',
          heroSub: 'Lightweight, oil-free formulas that hydrate, calm and keep your T-zone matte all day.',
          heroPromoName: 'Gel Moisturizer',
          heroQuote: '“I’ve never felt so confident in my skin. COCOATÒ balanced my T-zone without drying out my cheeks.”',
          catalogEyebrow: 'Oily skin routine',
          catalogTitle: 'Shine-Control Essentials',
          showcaseTag: '( oily skin )',
          showcaseId: 'oily-gel-cream'
        },
        ar: {
          heroTitle: 'بشرة متوازنة… من غير لمعان.',
          heroSub: 'تركيبات خفيفة ومن غير زيوت، بترطّب بشرتك وتهدّيها وتخلّي منطقة T مطفية طول اليوم.',
          heroPromoName: 'جل مرطب للبشرة الدهنية',
          heroQuote: '«لأول مرة أشعر بهذه الثقة؛ منتجات COCOATÒ للبشرة الدهنية توازن اللمعان دون جفاف.»',
          catalogEyebrow: 'روتين البشرة الدهنية',
          catalogTitle: 'أساسيات التحكم في اللمعان',
          showcaseTag: '( بشرة دهنية )',
          showcaseId: 'oily-gel-cream'
        }
      },
      dry: {
        en: {
          heroTitle: 'Deep comfort for dry skin.',
          heroSub: 'Rich formulas with ceramides and nourishing butters that bring back softness and lock moisture in.',
          heroPromoName: 'Cream Moisturizer',
          heroQuote: '“My dry skin drinks this in immediately. The frosted glass jar turns every evening into a spa ritual.”',
          catalogEyebrow: 'Dry skin routine',
          catalogTitle: 'Barrier-Repair Essentials',
          showcaseTag: '( dry skin )',
          showcaseId: 'dry-cocoa-butter'
        },
        ar: {
          heroTitle: 'راحة عميقة للبشرة الجافة.',
          heroSub: 'تركيبات غنية بالسيراميد والزبدات المغذية، بترجّع نعومة بشرتك وتحبس الترطيب جوّاها.',
          heroPromoName: 'كريم مرطب للبشرة الجافة',
          heroQuote: '«بشرتي الجافة امتصت الكريم فوراً؛ العبوة الزجاجية حوّلت روتيني المسائي إلى لحظة سبا.»',
          catalogEyebrow: 'روتين البشرة الجافة',
          catalogTitle: 'أساسيات ترميم حاجز البشرة',
          showcaseTag: '( بشرة جافة )',
          showcaseId: 'dry-cocoa-butter'
        }
      }
    };

    const REVIEWS = [
      { nameEn: 'Lina A.', nameAr: 'لينا أ.', prodEn: 'Sebum Control Gel-Cream', prodAr: 'كريم جل منظم للإفرازات', textEn: 'Keeps my skin matte all day without feeling tight.', textAr: 'يحافظ على بشرتي بدون لمعان طوال اليوم دون أي شد.' },
      { nameEn: 'Noura M.', nameAr: 'نورة م.', prodEn: 'Whipped Cocoa Body Butter', prodAr: 'زبدة الكاكاو المخفوقة', textEn: 'The frosted glass jar looks like a spa piece and melts on contact.', textAr: 'العبوة الزجاجية شكلها فاخر جداً والقوام يذوب بنعومة.' },
      { nameEn: 'Sara K.', nameAr: 'سارة ك.', prodEn: 'Ceramide Barrier Serum', prodAr: 'سيروم السيراميد المرمّم', textEn: 'Calmed my dry patches in less than a week.', textAr: 'عالج جفاف بشرتي في أقل من أسبوع.' }
    ];

    const I18N = {
      en: {
        navCatalog: 'Shop', navAbout: 'Our Story', navReviews: 'Reviews', navContact: 'Contact Us', cartLabel: 'Bag',
        oilyBadge: '01 · Balance', oilyTitle: 'Oily Skin', oilySub: 'Light, matte hydration that keeps pores in check',
        dryBadge: '02 · Nourish', dryTitle: 'Dry Skin', drySub: 'Rich nourishment that repairs the skin barrier',
        activeLabel: 'Selected', shopNow: 'Shop the routine', saleBadge: '15% off',
        missionLabel: 'Our Philosophy', learnMore: 'Read more',
        missionText: 'Your skin doesn’t need more products. It needs the right ones. Every COCOATÒ routine is made for one skin type — calming excess oil or restoring lost moisture — and kept in simple frosted glass.',
        catToner: '( toner )', catSerum: '( serum )',
        bestSellerPill: 'Best Seller', pillClean: 'Clean', pillVegan: 'Vegan', pillCrueltyFree: 'Cruelty-free',
        addToCart: 'Add to bag', filterAll: 'All', filterCleanser: 'Cleanser', filterToner: 'Toner', filterSerum: 'Serum', filterMoisturizer: 'Moisturizer',
        reviewsTitle: 'What our customers say', reviewsRating: '4.9 / 5.0 average rating',
        footerNote: 'Skincare for oily and dry skin, in frosted glass.',
        bagTitle: 'Your Bag', applyBtn: 'Apply', subtotalLabel: 'Total', checkoutBtn: 'Checkout',
        modalMissionTitle: 'The idea behind COCOATÒ',
        modalMissionBody: 'Two lines — one for oily skin, one for dry — each a simple four-step routine, packed in recyclable clear and frosted glass.',
        pillar1: 'Vegan', pillar2: 'Refillable', pillar3: 'Parabens',
        contactTitle: 'Talk to us on WhatsApp', sendBtn: 'Send on WhatsApp',
        addToBag: 'Add to bag', emptyBag: 'Your bag is empty.',
        addedToast: 'Added to your bag', promoApplied: '15% off applied (COCOA15)',
        promoInvalid: 'That code doesn’t work. Try COCOA15 for 15% off.', orderSuccess: 'Opening WhatsApp to confirm your order…',
        contactSuccess: 'Opening WhatsApp…',
        promoPlaceholder: 'Promo code', contactName: 'Your name', contactPhone: 'Phone number (optional)', contactMsg: 'How can we help with your routine?',
        waOrderTitle: 'New order from the COCOATÒ website', waSkin: 'Skin type', waSubtotal: 'Subtotal', waDiscount: 'Discount (COCOA15)', waTotal: 'Total',
        waName: 'Name:', waPhone: 'Phone:', waAddress: 'Address:', waContactIntro: 'Hi COCOATÒ, I have a question:',
        waFbTitle: 'WhatsApp didn’t open?', waFbBody: 'Some in-app browsers (Facebook, Instagram, Messenger) block it. Tap the button below, or copy your message and send it to 01554611185.',
        waFbOpen: 'Open WhatsApp', waFbCopy: 'Copy message', waFbHint: 'Or open this page in Chrome or Safari from the ⋯ menu.', copied: 'Copied',
        navExplore: 'Explore', navProducts: 'Products', navBundle: 'Bundle', heroPrev: 'Previous product', heroNext: 'Next product',
        stage1Label: '01 · The formula', stage2Label: '02 · Look closer', stage3Label: '03 · Ingredients',
        stage2Title: 'Turn it around.', stage2Body: 'Frosted glass, a gold cap and one job: the right care for one skin type.',
        stage3Title: 'Every ingredient has a job.', keyIngredients: 'Key ingredients', parabenFree: 'Paraben-free',
        quickHint: 'Tap + to add straight to your bag',
        bundleEyebrow: 'Build your routine', bundleTitle: 'Pick any 3. We’ll pack them together.',
        bundleHint: 'Tap a product to place it. Tap a slot to take it out.', bundleCount: '{n} / 3 picked',
        bundleAdd: 'Add routine to bag', bundleEmpty: 'Your routine starts here', bundleMore: '{n} more to go',
        bundleReady: 'Your routine is ready', bundleFull: 'You already picked 3. Tap one to swap it.', bundleAdded: 'Routine added to your bag',
        unavailable: 'Sold out for now', cartError: 'Couldn’t add this to your bag. Please try again.'
      },
      ar: {
        navCatalog: 'المنتجات', navAbout: 'حكايتنا', navReviews: 'آراء العملاء', navContact: 'كلّمنا', cartLabel: 'السلة',
        oilyBadge: '01 · توازن', oilyTitle: 'البشرة الدهنية', oilySub: 'ترطيب خفيف ومطفي ومسام تحت السيطرة',
        dryBadge: '02 · تغذية', dryTitle: 'البشرة الجافة', drySub: 'تغذية غنية بترمّم حاجز البشرة',
        activeLabel: 'مختارة', shopNow: 'تسوّق الروتين', saleBadge: 'خصم 15%',
        missionLabel: 'فلسفتنا', learnMore: 'اعرف أكتر',
        missionText: 'بشرتك مش محتاجة منتجات كتير، محتاجة المنتجات الصح. علشان كده كل روتين في COCOATÒ معمول لنوع بشرة واحد: يهدّي الدهون الزيادة أو يرجّع الترطيب اللي راح، وكله في عبوات زجاج بسيطة وأنيقة.',
        catToner: '( تونر )', catSerum: '( سيروم )',
        bestSellerPill: 'الأكثر طلباً', pillClean: 'تركيبة نظيفة', pillVegan: 'نباتي', pillCrueltyFree: 'من غير تجارب على الحيوانات',
        addToCart: 'أضف للسلة', filterAll: 'الكل', filterCleanser: 'غسول', filterToner: 'تونر', filterSerum: 'سيروم', filterMoisturizer: 'مرطب',
        reviewsTitle: 'آراء عملائنا', reviewsRating: 'تقييم 4.9 من 5.0',
        footerNote: 'عناية للبشرة الدهنية والجافة في عبوات زجاج مطفي.',
        bagTitle: 'سلتك', applyBtn: 'تطبيق', subtotalLabel: 'الإجمالي', checkoutBtn: 'إتمام الطلب',
        modalMissionTitle: 'الفكرة ورا COCOATÒ',
        modalMissionBody: 'خطّين بس: واحد للبشرة الدهنية وواحد للجافة، وكل خط روتين سهل من 4 خطوات. وكل منتج في عبوة زجاج شفاف أو مطفي قابلة لإعادة التدوير.',
        pillar1: 'نباتي', pillar2: 'قابل لإعادة التعبئة', pillar3: 'من غير بارابين',
        contactTitle: 'كلّمنا على واتساب', sendBtn: 'ابعت على واتساب',
        addToBag: 'أضف للسلة', emptyBag: 'سلتك فاضية لسه.',
        addedToast: 'اتضاف للسلة', promoApplied: 'تم تطبيق خصم 15% (COCOA15)',
        promoInvalid: 'الكود ده مش شغال، جرّب COCOA15 لخصم 15%', orderSuccess: 'بنحوّلك لواتساب علشان نأكد طلبك…',
        contactSuccess: 'بنحوّلك لواتساب…',
        promoPlaceholder: 'كود الخصم', contactName: 'اسمك', contactPhone: 'رقم موبايلك (اختياري)', contactMsg: 'إزاي نقدر نساعدك في روتينك؟',
        waOrderTitle: 'طلب جديد من موقع COCOATÒ', waSkin: 'نوع البشرة', waSubtotal: 'المجموع', waDiscount: 'الخصم (COCOA15)', waTotal: 'الإجمالي',
        waName: 'الاسم:', waPhone: 'رقم الموبايل:', waAddress: 'العنوان:', waContactIntro: 'أهلاً COCOATÒ، عندي سؤال:',
        waFbTitle: 'واتساب ما اتفتحش؟', waFbBody: 'بعض المتصفحات اللي جوه فيسبوك وإنستجرام وماسنجر بتمنع فتحه. دوس على الزرار اللي تحت، أو انسخ رسالتك وابعتها على 01554611185.',
        waFbOpen: 'افتح واتساب', waFbCopy: 'انسخ الرسالة', waFbHint: 'أو افتح الصفحة في كروم أو سفاري من قايمة ⋯ اللي فوق.', copied: 'اتنسخت',
        navExplore: 'اكتشف', navProducts: 'المنتجات', navBundle: 'كوّن روتينك', heroPrev: 'المنتج اللي قبله', heroNext: 'المنتج اللي بعده',
        stage1Label: '01 · التركيبة', stage2Label: '02 · بص من قريب', stage3Label: '03 · المكونات',
        stage2Title: 'لفّه وشوف.', stage2Body: 'زجاج مطفي، وغطا دهبي، ومهمة واحدة: العناية الصح لنوع بشرة واحد.',
        stage3Title: 'كل مكوّن له دور.', keyIngredients: 'أهم المكونات', parabenFree: 'من غير بارابين',
        quickHint: 'دوس + والمنتج يروح السلة على طول',
        bundleEyebrow: 'كوّن روتينك', bundleTitle: 'اختار أي 3 منتجات، وإحنا نجهّزهم لك مع بعض.',
        bundleHint: 'دوس على المنتج علشان تحطه، ودوس على الخانة علشان تشيله.', bundleCount: 'اخترت {n} من 3',
        bundleAdd: 'أضف الروتين للسلة', bundleEmpty: 'روتينك بيبدأ من هنا', bundleMore: 'فاضل {n}',
        bundleReady: 'روتينك جاهز', bundleFull: 'اخترت 3 خلاص. شيل واحد علشان تبدّله.', bundleAdded: 'الروتين اتضاف للسلة',
        unavailable: 'خلص من المخزون حالياً', cartError: 'مقدرناش نضيفه للسلة، جرّب تاني.'
      }
    };

    const state = {
      skin: 'oily',
      lang: 'en',
      filter: 'all',
      heroIdx: 0,
      bundle: [],
      shopCart: null,
      cart: [],
      discount: 0
    };

    function t(key) { return I18N[state.lang][key] || key; }

    function money(n) {
      const v = Math.round(n * 100) / 100;
      const s = Number.isInteger(v) ? String(v) : v.toFixed(2);
      const cur = (window.CV11 && window.CV11.currency) || 'SAR';
      if (state.lang === 'ar') return `${s} ${cur === 'SAR' ? 'ر.س' : cur}`;
      return `${cur} ${s}`;
    }

    function showToast(msg) {
      const toast = document.getElementById('toast');
      toast.textContent = msg;
      toast.classList.remove('opacity-0');
      toast.classList.add('opacity-100');
      clearTimeout(window.__toastTimer);
      window.__toastTimer = setTimeout(() => {
        toast.classList.remove('opacity-100');
        toast.classList.add('opacity-0');
      }, 2400);
    }

    function renderReviews() {
      const container = document.getElementById('reviewsGrid');
      container.innerHTML = REVIEWS.map(r => `
        <div class="theme-soft rounded-2xl p-4 border theme-border">
          <div class="flex items-center justify-between text-xs mb-2">
            <span class="font-medium theme-ink">${state.lang === 'ar' ? r.nameAr : r.nameEn}</span>
            <span class="theme-muted">★★★★★</span>
          </div>
          <p class="text-xs theme-ink opacity-85 leading-relaxed mb-2">“${state.lang === 'ar' ? r.textAr : r.textEn}”</p>
          <span class="text-[11px] theme-muted">${state.lang === 'ar' ? r.prodAr : r.prodEn}</span>
        </div>
      `).join('');
    }

    function shopRoot() { return (window.CV11 && window.CV11.root) || '/'; }

    async function refreshCart() {
      try {
        const r = await fetch(shopRoot() + 'cart.js', { headers: { Accept: 'application/json' } });
        state.shopCart = await r.json();
      } catch (e) {}
      renderCart();
    }

    function renderCart() {
      const c = state.shopCart || { items: [], item_count: 0, total_price: 0 };
      document.getElementById('cartCountBadge').textContent = String(c.item_count || 0);
      const box = document.getElementById('cartItemsContainer');
      if (!c.items || !c.items.length) {
        box.innerHTML = `<p class="text-sm text-neutral-500 py-8 text-center">${t('emptyBag')}</p>`;
        document.getElementById('cartSubtotal').textContent = money(0);
        return;
      }
      box.innerHTML = c.items.map(it => {
        const p = PRODUCTS.find(x => x.variantId === it.variant_id);
        const name = p ? pName(p) : it.product_title;
        const img = p ? p.img : (it.image || '');
        return `
          <div class="flex items-center gap-3 p-3 rounded-2xl bg-neutral-100">
            <img src="${esc(img)}" alt="${esc(name)}" class="w-14 h-14 rounded-xl object-cover bg-white shrink-0" />
            <div class="flex-1 min-w-0">
              <h4 class="text-xs font-medium truncate">${esc(name)}</h4>
              <span class="text-xs text-neutral-500">${money(it.final_price / 100)}</span>
            </div>
            <div class="flex items-center gap-1.5">
              <button type="button" data-line-key="${esc(it.key)}" data-qty="${it.quantity - 1}" class="qty-btn w-6 h-6 rounded-full border border-black/20 text-xs flex items-center justify-center hover:bg-white">-</button>
              <span class="text-xs font-medium w-5 text-center">${it.quantity}</span>
              <button type="button" data-line-key="${esc(it.key)}" data-qty="${it.quantity + 1}" class="qty-btn w-6 h-6 rounded-full border border-black/20 text-xs flex items-center justify-center hover:bg-white">+</button>
            </div>
          </div>`;
      }).join('');
      document.getElementById('cartSubtotal').textContent = money(c.total_price / 100);
    }

    async function cartAdd(items) {
      const r = await fetch(shopRoot() + 'cart/add.js', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ items })
      });
      const d = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(d.description || d.message || t('cartError'));
      await refreshCart();
      return d;
    }

    async function changeLine(key, quantity) {
      try {
        await fetch(shopRoot() + 'cart/change.js', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ id: key, quantity })
        });
      } catch (e) {}
      await refreshCart();
    }

    async function addToCart(id) {
      const p = PRODUCTS.find(x => x.id === id);
      if (!p || !p.variantId || p.available === false) { showToast(t('unavailable')); return false; }
      try {
        await cartAdd([{ id: p.variantId, quantity: 1 }]);
        showToast(t('addedToast'));
        return true;
      } catch (e) {
        showToast(e.message || t('cartError'));
        return false;
      }
    }

    function hydrateProducts() {
      const data = (window.CV11 && window.CV11.products) || {};
      PRODUCTS.forEach(p => {
        const d = data[p.id];
        if (d) { p.variantId = d.variantId; p.price = d.price / 100; p.available = d.available; p.img = d.img; p.url = d.url; }
        else { p.available = false; }
      });
    }

    function waUrl(text) {
      return `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(text)}`;
    }

    let waPendingText = '';
    function armWhatsAppFallback(text) {
      waPendingText = text;
      document.getElementById('waFbLink').href = `whatsapp://send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(text)}`;
      clearTimeout(window.__waTimer);
      window.__waTimer = setTimeout(() => {
        if (!document.hidden) document.getElementById('waFallback').classList.remove('hidden');
      }, 1800);
    }

    function copyText(text) {
      const done = () => showToast(t('copied'));
      const legacy = () => {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); done(); } catch (err) {}
        ta.remove();
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, legacy);
      } else {
        legacy();
      }
    }

    function openWhatsApp(text) {
      const a = document.createElement('a');
      a.href = waUrl(text);
      a.target = '_blank';
      a.rel = 'noopener';
      document.body.appendChild(a);
      a.click();
      a.remove();
      armWhatsAppFallback(text);
    }

    function setCartOpen(open) {
      const overlay = document.getElementById('cartOverlay');
      const drawer = document.getElementById('cartDrawer');
      if (open) {
        overlay.classList.remove('hidden');
        requestAnimationFrame(() => {
          overlay.classList.remove('opacity-0');
          drawer.classList.remove('translate-x-full');
        });
      } else {
        overlay.classList.add('opacity-0');
        drawer.classList.add('translate-x-full');
        setTimeout(() => overlay.classList.add('hidden'), 200);
      }
    }

    // ---------- v1.1 additions ----------
    const PRODUCT_STYLE = {
      'oily-foam-cleanser': { color: '#CCE0F1' },
      'oily-toner': { color: '#E4EEF8' },
      'oily-serum': { color: '#B9D3EA' },
      'oily-gel-cream': { color: '#A3C6E6' },
      'dry-milky-cleanser': { color: '#FBE0E7' },
      'dry-toner': { color: '#E6D8F2' },
      'dry-serum': { color: '#F0B3C3' },
      'dry-cocoa-butter': { color: '#F7C9D5' }
    };

    const INGREDIENTS = {
      hyaluronic: { en: 'Hyaluronic acid', ar: 'هيالورونيك أسيد', icon: 'drop' },
      niacinamide: { en: 'Niacinamide', ar: 'نياسيناميد', icon: 'molecule' },
      aloe: { en: 'Aloe vera', ar: 'صبار', icon: 'leaf' },
      cucumber: { en: 'Cucumber', ar: 'خيار', icon: 'slice' },
      ceramides: { en: 'Ceramides', ar: 'سيراميد', icon: 'molecule' },
      shea: { en: 'Shea butter', ar: 'زبدة الشيا', icon: 'nut' },
      panthenol: { en: 'Panthenol', ar: 'بانثينول', icon: 'drop' }
    };

    const EXPLORE = {
      oily: {
        id: 'oily-gel-cream',
        img: '',
        photo: true,
        ings: ['hyaluronic', 'niacinamide', 'aloe', 'cucumber'],
        en: { title: 'Weightless hydration, zero shine.', s3: 'Hyaluronic acid holds water in, niacinamide keeps oil in balance, and aloe with cucumber cool and calm.' },
        ar: { title: 'ترطيب خفيف… من غير لمعان.', s3: 'الهيالورونيك بيحبس الترطيب، والنياسيناميد بيوازن الدهون، والصبار مع الخيار بيبرّدوا ويهدّوا البشرة.' }
      },
      dry: {
        id: 'dry-cocoa-butter',
        img: '',
        photo: true,
        ings: ['ceramides', 'shea', 'panthenol'],
        en: { title: 'Rich comfort that lasts.', s3: 'Ceramides support the skin barrier, shea butter softens, and panthenol soothes.' },
        ar: { title: 'راحة غنية تدوم.', s3: 'السيراميد بيقوّي حاجز البشرة، وزبدة الشيا بتنعّم، والبانثينول بيهدّي.' }
      }
    };

    const ICONS = {
      drop: '<svg viewBox="0 0 24 24" class="w-5 h-5" fill="currentColor"><path d="M12 2.5c-.3 0-.6.2-.8.4C9.4 5.2 5.5 10.3 5.5 14a6.5 6.5 0 0 0 13 0c0-3.7-3.9-8.8-5.7-11.1-.2-.2-.5-.4-.8-.4z"/></svg>',
      molecule: '<svg viewBox="0 0 24 24" class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="6" cy="7" r="2.6"/><circle cx="18" cy="7" r="2.6"/><circle cx="12" cy="17.5" r="2.6"/><path d="M8.5 7h7M7.3 9.3l3.4 6M16.7 9.3l-3.4 6"/></svg>',
      leaf: '<svg viewBox="0 0 24 24" class="w-5 h-5" fill="currentColor"><path d="M20.5 3.5C12 3.5 4.5 8 4.5 15.2c0 1.7.5 3.2 1.3 4.3L4 21.3l1.1 1.1 1.8-1.8c1.1.8 2.6 1.3 4.3 1.3 7.2 0 9.3-9.6 9.3-18.4zM8.9 17.2c2.2-4 5.1-6.9 8.6-9.1-2.8 2.9-5.3 6.1-7.3 10.2l-1.3-1.1z"/></svg>',
      slice: '<svg viewBox="0 0 24 24" class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="5.2"/><circle cx="12" cy="9.3" r=".9" fill="currentColor"/><circle cx="14.4" cy="13.4" r=".9" fill="currentColor"/><circle cx="9.6" cy="13.4" r=".9" fill="currentColor"/></svg>',
      nut: '<svg viewBox="0 0 24 24" class="w-5 h-5" fill="currentColor"><path d="M12 3c4.4 0 7.5 3.6 7.5 8.4 0 5-3.4 9.6-7.5 9.6s-7.5-4.6-7.5-9.6C4.5 6.6 7.6 3 12 3zm0 2.2c-.6 2.5-.6 5.3 0 8.3.6-3 .6-5.8 0-8.3z"/></svg>'
    };

    // where ingredient chips float (percent of the stage), plus parallax depth
    const ING_SPOTS = [
      { x: 20, y: 16, d: 1.2 }, { x: 78, y: 12, d: 0.7 }, { x: 80, y: 76, d: 1.0 }, { x: 18, y: 80, d: 0.8 }
    ];

    function esc(s) {
      return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    }
    function skinProducts() { return PRODUCTS.filter(p => p.skin === state.skin); }
    function pName(p) { return state.lang === 'ar' ? p.nameAr : p.nameEn; }
    function pColor(p) { return (PRODUCT_STYLE[p.id] || {}).color || '#FFFFFF'; }
    function pad2(n) { return String(n).padStart(2, '0'); }
    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // ---------- hero carousel ----------
    function renderHero() {
      const items = skinProducts();
      if (state.heroIdx >= items.length) state.heroIdx = 0;
      const track = document.getElementById('heroTrack');
      track.innerHTML = items.map((p, i) => `
        <button type="button" class="hero-item" data-hero-idx="${i}" aria-label="${esc(pName(p))}">
          <img src="${p.img}" alt="${esc(pName(p))}" draggable="false" />
        </button>`).join('');
      document.getElementById('heroTotal').textContent = pad2(items.length);
      const sc = SKIN_COPY[state.skin][state.lang];
      document.getElementById('heroTitleEl').textContent = sc.heroTitle;
      document.getElementById('heroSubEl').textContent = sc.heroSub;
      document.getElementById('heroTag').textContent = sc.showcaseTag;
      layoutHero(false);
    }

    function layoutHero(animateName) {
      const items = skinProducts();
      const n = items.length;
      const idx = state.heroIdx;
      const dir = state.lang === 'ar' ? -1 : 1;
      document.querySelectorAll('#heroTrack .hero-item').forEach((el, i) => {
        let off = i - idx;
        if (off > n / 2) off -= n;
        if (off < -n / 2) off += n;
        const abs = Math.abs(off);
        const scale = off === 0 ? 1.1 : 0.74;
        el.style.transform = `translate(-50%, -50%) translateX(calc(${off * dir} * var(--hero-step))) rotate(${off * dir * 7}deg) scale(${scale})`;
        el.style.opacity = off === 0 ? '1' : abs === 1 ? '0.55' : '0';
        el.style.zIndex = String(10 - abs);
        el.style.pointerEvents = abs <= 1 ? 'auto' : 'none';
        el.classList.toggle('is-active', off === 0);
        el.tabIndex = abs <= 1 ? 0 : -1;
      });
      const p = items[idx];
      document.getElementById('hero').style.backgroundColor = pColor(p);
      document.getElementById('heroNum').textContent = pad2(idx + 1);
      document.getElementById('heroCount').textContent = pad2(idx + 1);
      const nameEl = document.getElementById('heroName');
      const apply = () => {
        nameEl.textContent = pName(p);
        document.getElementById('heroPrice').textContent = money(p.price);
        nameEl.classList.remove('swap');
      };
      if (animateName && !reduceMotion) {
        nameEl.classList.add('swap');
        setTimeout(apply, 220);
      } else {
        apply();
      }
    }

    function heroGo(delta) {
      const n = skinProducts().length;
      state.heroIdx = (state.heroIdx + delta + n) % n;
      layoutHero(true);
    }

    // ---------- scroll-driven explore ----------
    function renderExplore() {
      const ex = EXPLORE[state.skin];
      const prod = PRODUCTS.find(p => p.id === ex.id);
      const L = ex[state.lang];
      const front = document.getElementById('exploreFront');
      front.src = ex.img || prod.img;
      front.classList.toggle('photo-front', !!ex.photo);
      document.getElementById('exploreFront').alt = pName(prod);
      document.getElementById('ex1Title').textContent = L.title;
      document.getElementById('ex1Body').textContent = state.lang === 'ar' ? prod.descAr : prod.descEn;
      document.getElementById('ex3Body').textContent = L.s3;
      document.getElementById('explorePrice').textContent = money(prod.price);
      document.getElementById('backTag').textContent = state.lang === 'ar' ? prod.tagAr : prod.tagEn;
      document.getElementById('backName').textContent = pName(prod);
      document.getElementById('backIngs').innerHTML = ex.ings.map(k => `
        <li class="flex items-center gap-2"><span class="theme-muted">${ICONS[INGREDIENTS[k].icon]}</span><span>${esc(INGREDIENTS[k][state.lang])}</span></li>`).join('');
      document.getElementById('ingLayer').innerHTML = ex.ings.map((k, i) => {
        const s = ING_SPOTS[i % ING_SPOTS.length];
        return `<div class="ing absolute" data-depth="${s.d}" style="left:${s.x}%;top:${s.y}%;opacity:0">
          <div class="-translate-x-1/2 -translate-y-1/2"><div class="ing-inner flex items-center gap-2 px-3 py-2 rounded-full bg-white shadow-[0_14px_30px_-12px_rgba(0,0,0,0.3)] theme-ink text-xs sm:text-sm font-semibold whitespace-nowrap" style="animation-delay:${i * -1.3}s">
            <span class="w-8 h-8 rounded-full flex items-center justify-center" style="background:var(--soft-bg)">${ICONS[INGREDIENTS[k].icon]}</span>${esc(INGREDIENTS[k][state.lang])}
          </div></div></div>`;
      }).join('');
      updateExplore();
    }

    function keyframe(p, keys) {
      if (p <= keys[0][0]) return keys[0][1];
      for (let i = 1; i < keys.length; i++) {
        if (p <= keys[i][0]) {
          const [p0, v0] = keys[i - 1];
          const [p1, v1] = keys[i];
          const k = (p - p0) / (p1 - p0);
          const e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
          return v0 + (v1 - v0) * e;
        }
      }
      return keys[keys.length - 1][1];
    }

    let exploreStage = -1;
    function updateExplore() {
      const sec = document.getElementById('explore');
      const rect = sec.getBoundingClientRect();
      const span = rect.height - window.innerHeight;
      const p = Math.min(1, Math.max(0, span > 0 ? -rect.top / span : 0));
      const dir = state.lang === 'ar' ? -1 : 1;
      const rotY = keyframe(p, [[0, -30], [0.28, -12], [0.42, 180], [0.6, 180], [0.74, 360], [1, 372]]) * dir;
      const rotZ = keyframe(p, [[0, -7], [0.3, -4], [0.6, 0], [1, -3]]) * dir;
      const rotX = keyframe(p, [[0, 10], [0.5, 4], [1, 8]]);
      const scale = keyframe(p, [[0, 0.88], [0.3, 1], [0.7, 1.02], [1, 0.94]]);
      document.getElementById('flipper').style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg) rotateZ(${rotZ}deg) scale(${scale})`;

      const stage = p < 0.34 ? 0 : p < 0.67 ? 1 : 2;
      if (stage !== exploreStage) {
        exploreStage = stage;
        document.querySelectorAll('.stage-copy').forEach(el => el.classList.toggle('on', Number(el.dataset.stage) === stage));
        document.querySelectorAll('.stage-dot').forEach(el => {
          const on = Number(el.dataset.dot) === stage;
          el.classList.toggle('h-6', on);
          el.classList.toggle('h-2', !on);
          el.classList.toggle('opacity-30', !on);
        });
      }

      const show = Math.min(1, Math.max(0, (p - 0.66) / 0.12));
      document.querySelectorAll('#ingLayer .ing').forEach(el => {
        const d = Number(el.dataset.depth) || 1;
        const pull = (1 - show) * 40;
        const para = (p - 0.83) * -220 * d;
        el.style.opacity = String(show);
        el.style.transform = `translate(${(50 - parseFloat(el.style.left)) * (1 - show) * 0.6}%, ${para + pull}px) scale(${0.7 + show * 0.3})`;
      });
    }

    // ---------- quick shop ----------
    function renderQuickShop() {
      const sc = SKIN_COPY[state.skin][state.lang];
      document.getElementById('catalogEyebrowEl').textContent = sc.catalogEyebrow;
      document.getElementById('catalogTitleEl').textContent = sc.catalogTitle;
      document.getElementById('productGrid').innerHTML = skinProducts().map(p => {
        const tag = state.lang === 'ar' ? p.tagAr : p.tagEn;
        const badge = state.lang === 'ar' ? p.badgeAr : p.badgeEn;
        const desc = state.lang === 'ar' ? p.descAr : p.descEn;
        return `
          <article class="qs-card rounded-[24px] sm:rounded-[28px] p-3 sm:p-4 flex flex-col" style="background-color:${pColor(p)}" data-card-id="${p.id}">
            <div class="flex items-center justify-between text-[10px] sm:text-[11px] font-semibold theme-ink">
              <span class="px-2 py-0.5 rounded-full bg-white/70">${esc(badge)}</span>
              <span class="opacity-70 hidden sm:inline">${esc(tag)}</span>
            </div>
            <div class="rounded-2xl overflow-hidden aspect-[4/5] my-3 bg-white shadow-[0_14px_28px_-18px_rgba(0,0,0,0.4)]"><img src="${p.img}" alt="${esc(pName(p))}" class="w-full h-full object-cover" loading="lazy" /></div>
            <h3 class="text-sm sm:text-lg font-bold theme-ink leading-tight">${esc(pName(p))}</h3>
            <p class="text-[11px] sm:text-xs theme-ink opacity-70 leading-relaxed mt-1 line-clamp-2">${esc(desc)}</p>
            <div class="mt-auto pt-3 flex items-center justify-between gap-2">
              <span class="text-sm sm:text-base font-semibold theme-ink whitespace-nowrap">${money(p.price)}</span>
              <button type="button" data-add-id="${p.id}" class="qs-add w-10 h-10 sm:w-11 sm:h-11 shrink-0 rounded-full theme-btn-primary text-xl leading-none flex items-center justify-center" aria-label="${esc(t('addToBag'))}: ${esc(pName(p))}">+</button>
            </div>
          </article>`;
      }).join('');
    }

    // ---------- bundle builder ----------
    function renderBundle() {
      const items = skinProducts();
      state.bundle = state.bundle.filter(id => items.some(p => p.id === id));
      document.getElementById('bundleMinis').innerHTML = items.map(p => {
        const picked = state.bundle.includes(p.id);
        return `
          <button type="button" data-mini-id="${p.id}" class="mini-btn ${picked ? 'is-picked' : ''} rounded-2xl border border-white/15 p-2 flex flex-col items-center gap-2 text-center">
            <span class="w-14 h-14 rounded-full overflow-hidden bg-white relative">
              <img src="${p.img}" alt="" class="w-full h-full object-cover" />
              ${picked ? '<span class="absolute inset-0 flex items-center justify-center bg-black/45 text-white text-lg">✓</span>' : ''}
            </span>
            <span class="text-[11px] font-medium leading-tight text-white/85">${esc(pName(p))}</span>
          </button>`;
      }).join('');

      document.getElementById('bundleSlots').innerHTML = [0, 1, 2].map(i => {
        const id = state.bundle[i];
        const p = id && PRODUCTS.find(x => x.id === id);
        if (!p) {
          return `<button type="button" class="slot aspect-square rounded-full border-2 border-dashed border-white/25 flex items-center justify-center text-3xl text-white/40" aria-label="+">+</button>`;
        }
        return `<button type="button" data-slot-id="${p.id}" class="slot aspect-square rounded-full border-2 border-white/80 overflow-hidden bg-white" style="box-shadow:0 0 40px -6px ${pColor(p)}" aria-label="${esc(pName(p))}">
          <img src="${p.img}" alt="${esc(pName(p))}" class="slot-img w-full h-full object-cover" /></button>`;
      }).join('');

      const n = state.bundle.length;
      const total = state.bundle.reduce((s, id) => s + (PRODUCTS.find(p => p.id === id) || { price: 0 }).price, 0);
      document.getElementById('bundleCount').textContent = t('bundleCount').replace('{n}', n);
      document.getElementById('bundleTotal').textContent = money(total);
      document.getElementById('bundleBar').style.width = `${(n / 3) * 100}%`;
      document.getElementById('bundleAddBtn').disabled = n < 3;
      document.getElementById('bundleStatus').textContent = n === 3 ? t('bundleReady') : n === 0 ? t('bundleEmpty') : t('bundleMore').replace('{n}', 3 - n);
      const last = state.bundle.length ? PRODUCTS.find(p => p.id === state.bundle[state.bundle.length - 1]) : null;
      const glow = last ? pColor(last) : (state.skin === 'oily' ? '#8CB9E0' : '#EE9DB1');
      const strength = n === 3 ? '99' : '66';
      document.getElementById('bundleGlow').style.background = `radial-gradient(circle at 50% 52%, ${glow}${strength} 0%, rgba(13,13,13,0) 48%)`;
    }

    // ---------- nav indicator ----------
    let activeSection = 'hero';
    function moveIndicator() {
      const link = document.querySelector(`.nav-link[data-nav="${activeSection}"]`);
      const ind = document.getElementById('navIndicator');
      document.querySelectorAll('.nav-link').forEach(a => a.classList.toggle('is-active', a === link));
      if (!link) { ind.style.opacity = '0'; return; }
      ind.style.opacity = '1';
      ind.style.width = `${link.offsetWidth}px`;
      ind.style.transform = `translateX(${link.offsetLeft}px)`;
      const pill = link.closest('.nav-pill');
      if (pill && pill.scrollWidth > pill.clientWidth) {
        pill.scrollTo({ left: link.offsetLeft - (pill.clientWidth - link.offsetWidth) / 2, behavior: reduceMotion ? 'auto' : 'smooth' });
      }
    }

    function bumpBadge() {
      const b = document.getElementById('cartCountBadge');
      b.classList.remove('bump');
      void b.offsetWidth;
      b.classList.add('bump');
    }

    function applySkinAndLang() {
      const isAr = state.lang === 'ar';
      document.documentElement.lang = isAr ? 'ar' : 'en';
      document.documentElement.dir = isAr ? 'rtl' : 'ltr';
      document.documentElement.setAttribute('data-skin', state.skin);
      document.getElementById('langToggleBtn').textContent = isAr ? 'EN' : 'عربي';

      const oilyBtn = document.getElementById('selectOilyBtn');
      const dryBtn = document.getElementById('selectDryBtn');
      const oilyDot = document.getElementById('oilyActiveDot');
      const dryDot = document.getElementById('dryActiveDot');
      if (state.skin === 'oily') {
        oilyBtn.classList.add('border-[#0A2C49]', 'bg-[#8CB9E0]/45', 'shadow-sm');
        oilyBtn.classList.remove('border-transparent', 'bg-[#EAF3FB]');
        dryBtn.classList.remove('border-[#4A2D6B]', 'bg-[#F7C9D5]', 'shadow-sm');
        dryBtn.classList.add('border-transparent', 'bg-[#FCEEF2]');
        oilyDot.classList.remove('hidden');
        dryDot.classList.add('hidden');
      } else {
        dryBtn.classList.add('border-[#4A2D6B]', 'bg-[#F7C9D5]', 'shadow-sm');
        dryBtn.classList.remove('border-transparent', 'bg-[#FCEEF2]');
        oilyBtn.classList.remove('border-[#0A2C49]', 'bg-[#8CB9E0]/45', 'shadow-sm');
        oilyBtn.classList.add('border-transparent', 'bg-[#EAF3FB]');
        dryDot.classList.remove('hidden');
        oilyDot.classList.add('hidden');
      }

      document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (I18N[state.lang][key]) el.textContent = I18N[state.lang][key];
      });
      document.querySelectorAll('[data-i18n-ph]').forEach(el => {
        const key = el.getAttribute('data-i18n-ph');
        if (I18N[state.lang][key]) el.placeholder = I18N[state.lang][key];
      });
      document.querySelectorAll('[data-i18n-aria]').forEach(el => {
        const key = el.getAttribute('data-i18n-aria');
        if (I18N[state.lang][key]) el.setAttribute('aria-label', I18N[state.lang][key]);
      });

      const birdColor = state.skin === 'oily' ? '#8CB9E0' : '#EE9DB1';
      document.querySelectorAll('.bird-path').forEach(el => {
        el.setAttribute('fill', birdColor);
        el.style.fill = birdColor;
      });

      renderHero();
      renderExplore();
      renderQuickShop();
      renderBundle();
      renderReviews();
      renderCart();
      requestAnimationFrame(moveIndicator);
    }

    document.addEventListener('DOMContentLoaded', () => {
      state.heroIdx = 0;
      state.bundle = [];
      hydrateProducts();
      applySkinAndLang();
      refreshCart();

      function switchSkinWithTransition(nextSkin) {
        if (state.skin === nextSkin) return;
        const curtain = document.getElementById('themeCurtain');
        const shell = document.getElementById('mainShell');
        curtain.style.background = nextSkin === 'oily'
          ? 'radial-gradient(circle at 25% 15%, rgba(140,185,224,0.55), rgba(10,44,73,0.45))'
          : 'radial-gradient(circle at 75% 15%, rgba(238,157,177,0.55), rgba(74,45,107,0.45))';
        curtain.classList.add('active');
        shell.classList.add('switching');
        setTimeout(() => {
          state.skin = nextSkin;
          state.heroIdx = 0;
          state.bundle = [];
          applySkinAndLang();
          requestAnimationFrame(() => {
            curtain.classList.remove('active');
            shell.classList.remove('switching');
          });
        }, 220);
      }

      document.getElementById('selectOilyBtn').addEventListener('click', () => switchSkinWithTransition('oily'));
      document.getElementById('selectDryBtn').addEventListener('click', () => switchSkinWithTransition('dry'));
      document.getElementById('langToggleBtn').addEventListener('click', () => {
        state.lang = state.lang === 'en' ? 'ar' : 'en';
        applySkinAndLang();
      });

      // hero
      const dirSign = () => (state.lang === 'ar' ? -1 : 1);
      document.getElementById('heroPrev').addEventListener('click', () => heroGo(-1));
      document.getElementById('heroNext').addEventListener('click', () => heroGo(1));
      document.getElementById('heroTrack').addEventListener('click', (e) => {
        const item = e.target.closest('.hero-item');
        if (!item || window.__heroDragged) return;
        const i = Number(item.dataset.heroIdx);
        if (i === state.heroIdx) {
          addToCart(skinProducts()[i].id).then(ok => ok && bumpBadge());
        } else {
          state.heroIdx = i;
          layoutHero(true);
        }
      });
      let startX = null;
      const track = document.getElementById('heroTrack');
      track.addEventListener('pointerdown', (e) => { startX = e.clientX; window.__heroDragged = false; });
      track.addEventListener('pointerup', (e) => {
        if (startX === null) return;
        const dx = e.clientX - startX;
        startX = null;
        if (Math.abs(dx) > 40) {
          window.__heroDragged = true;
          heroGo(dx < 0 ? dirSign() : -dirSign());
          setTimeout(() => { window.__heroDragged = false; }, 50);
        }
      });
      document.getElementById('hero').addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') heroGo(dirSign());
        if (e.key === 'ArrowLeft') heroGo(-dirSign());
      });
      document.getElementById('heroAddBtn').addEventListener('click', () => {
        addToCart(skinProducts()[state.heroIdx].id).then(ok => ok && bumpBadge());
      });

      // explore
      let ticking = false;
      window.addEventListener('scroll', () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => { updateExplore(); ticking = false; });
        document.getElementById('siteNav').classList.toggle('scrolled', window.scrollY > 10);
      }, { passive: true });
      window.addEventListener('resize', () => { updateExplore(); moveIndicator(); });
      document.getElementById('exploreAddBtn').addEventListener('click', () => {
        addToCart(EXPLORE[state.skin].id).then(ok => ok && bumpBadge());
      });

      // quick shop
      document.getElementById('productGrid').addEventListener('click', (e) => {
        const btn = e.target.closest('.qs-add');
        if (!btn) return;
        addToCart(btn.dataset.addId).then(ok => ok && bumpBadge());
        btn.classList.remove('added');
        void btn.offsetWidth;
        btn.classList.add('added');
        btn.textContent = '✓';
        const card = btn.closest('.qs-card');
        card.classList.remove('flash');
        void card.offsetWidth;
        card.classList.add('flash');
        setTimeout(() => { btn.textContent = '+'; }, 1200);
      });

      // bundle
      document.getElementById('bundleMinis').addEventListener('click', (e) => {
        const btn = e.target.closest('[data-mini-id]');
        if (!btn) return;
        const id = btn.dataset.miniId;
        if (state.bundle.includes(id)) state.bundle = state.bundle.filter(x => x !== id);
        else if (state.bundle.length < 3) state.bundle.push(id);
        else showToast(t('bundleFull'));
        renderBundle();
      });
      document.getElementById('bundleSlots').addEventListener('click', (e) => {
        const slot = e.target.closest('[data-slot-id]');
        if (!slot) return;
        state.bundle = state.bundle.filter(x => x !== slot.dataset.slotId);
        renderBundle();
      });
      document.getElementById('bundleAddBtn').addEventListener('click', async () => {
        if (state.bundle.length < 3) return;
        const items = state.bundle.map(id => PRODUCTS.find(p => p.id === id)).filter(p => p && p.variantId && p.available !== false).map(p => ({ id: p.variantId, quantity: 1 }));
        if (items.length < state.bundle.length) { showToast(t('unavailable')); return; }
        try {
          await cartAdd(items);
          state.bundle = [];
          renderBundle();
          bumpBadge();
          showToast(t('bundleAdded'));
          setCartOpen(true);
        } catch (e) {
          showToast(e.message || t('cartError'));
        }
      });

      // nav active pill
      const sectionIds = ['hero', 'explore', 'catalog', 'bundle', 'reviews'];
      const io = new IntersectionObserver((entries) => {
        entries.forEach(en => {
          if (en.isIntersecting) { activeSection = en.target.id; moveIndicator(); }
        });
      }, { rootMargin: '-45% 0px -50% 0px' });
      sectionIds.forEach(id => io.observe(document.getElementById(id)));
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(moveIndicator);

      // cart + checkout (unchanged from v1.0)
      document.getElementById('cartItemsContainer').addEventListener('click', (e) => {
        const btn = e.target.closest('.qty-btn');
        if (!btn) return;
        changeLine(btn.dataset.lineKey, Math.max(0, Number(btn.dataset.qty)));
      });
      document.getElementById('openCartBtn').addEventListener('click', () => setCartOpen(true));
      document.getElementById('closeCartBtn').addEventListener('click', () => setCartOpen(false));
      document.getElementById('cartOverlay').addEventListener('click', () => setCartOpen(false));
      document.getElementById('checkoutBtn').addEventListener('click', (e) => {
        if (!state.shopCart || !state.shopCart.item_count) { e.preventDefault(); showToast(t('emptyBag')); }
      });
      document.getElementById('waFbClose').addEventListener('click', () => {
        document.getElementById('waFallback').classList.add('hidden');
      });
      document.getElementById('waFbCopy').addEventListener('click', () => copyText(waPendingText));
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) clearTimeout(window.__waTimer);
      });

      const missionModal = document.getElementById('missionModal');
      document.getElementById('openMissionModalBtn').addEventListener('click', () => {
        missionModal.classList.remove('hidden');
        missionModal.classList.add('flex');
      });
      document.getElementById('closeMissionModalBtn').addEventListener('click', () => {
        missionModal.classList.add('hidden');
        missionModal.classList.remove('flex');
      });

      const contactModal = document.getElementById('contactModal');
      document.getElementById('openContactBtn').addEventListener('click', () => {
        contactModal.classList.remove('hidden');
        contactModal.classList.add('flex');
      });
      document.getElementById('closeContactModalBtn').addEventListener('click', () => {
        contactModal.classList.add('hidden');
        contactModal.classList.remove('flex');
      });
      document.getElementById('contactForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('contactName').value.trim();
        const phone = document.getElementById('contactPhone').value.trim();
        const msg = document.getElementById('contactMsg').value.trim();
        const parts = [t('waContactIntro'), msg, '', `${t('waName')} ${name}`];
        if (phone) parts.push(`${t('waPhone')} ${phone}`);
        openWhatsApp(parts.join('\n'));
        e.target.reset();
        contactModal.classList.add('hidden');
        contactModal.classList.remove('flex');
        showToast(t('contactSuccess'));
      });
    });

})();
