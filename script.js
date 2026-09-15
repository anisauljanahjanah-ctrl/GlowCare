/* =========================================================
   DATA PRODUK
   Semua data produk disimpan dalam array agar mudah dipelajari.
========================================================= */
  const products = [
    // ============================== CLEANser - ACNE ==============================
    { id: "acne-cleanser-gel", name: "Acne Cleanser Gel", category: "cleanser", concerns: ["acne"], price: 31000, rating: 4.8, sold: 620, badge: "Cleanser", image: "https://i.pinimg.com/1200x/9f/bb/85/9fbb858edefa277cdac7b9bb487bb069.jpg", desc: "Pembersih lembut untuk kulit berjerawat.", ingredients: "Salicylic Acid, Zinc PCA", howto: "Pijat pada wajah basah lalu bilas." },
    { id: "acne-cleanser-foam", name: "Acne Cleanser Foam", category: "cleanser", concerns: ["acne"], price: 21000, rating: 4.8, sold: 540, badge: "Cleanser", image: "https://i.pinimg.com/736x/b4/41/42/b44142cc967869416709497870b2e0a3.jpg", desc: "Foam cleanser untuk membantu membersihkan minyak berlebih.", ingredients: "Tea Tree, Niacinamide", howto: "Pijat pada wajah basah lalu bilas." },
    { id: "acne-cleanser-low-ph", name: "Acne Low pH Cleanser", category: "cleanser", concerns: ["acne"], price: 45000, rating: 4.9, sold: 710, badge: "Cleanser", image: "https://i.pinimg.com/736x/d2/87/11/d28711e621eee6bc07ad06afd5108d34.jpg", desc: "Cleanser pH rendah untuk rutinitas acne care.", ingredients: "BHA, Centella", howto: "Pijat pada wajah basah lalu bilas." },
    // ============================== CLEANser - BRIGHTENING ==============================
    { id: "brightening-cleanser-rice", name: "Brightening Rice Cleanser", category: "cleanser", concerns: ["brightening"], price: 37000, rating: 4.8, sold: 460, badge: "Cleanser", image: "https://i.pinimg.com/736x/9e/c0/8c/9ec08c4a35473c29b3f764664ed6269c.jpg", desc: "Cleanser untuk tampilan kulit lebih cerah.", ingredients: "Rice Extract, Niacinamide", howto: "Pijat pada wajah basah lalu bilas." },
    { id: "brightening-cleanser-vitamin-c", name: "Brightening Vitamin C Cleanser", category: "cleanser", concerns: ["brightening"], price: 40000, rating: 4.9, sold: 510, badge: "Cleanser", image: "https://i.pinimg.com/736x/34/1e/87/341e87856fd5f0d91d9d7fb897dcc7d1.jpg", desc: "Pembersih wajah dengan manfaat brightening.", ingredients: "Vitamin C, Licorice", howto: "Pijat pada wajah basah lalu bilas." },
    // ============================== CLEANser - HYDRATION ==============================
    { id: "hydrating-cleanser-amino", name: "Hydrating Amino Cleanser", category: "cleanser", concerns: ["hydration"], price: 43000, rating: 4.9, sold: 680, badge: "Cleanser", image: "https://i.pinimg.com/736x/1d/05/9c/1d059c812348435d93b963b15e0d7371.jpg", desc: "Cleanser yang menjaga kulit tetap terasa lembap.", ingredients: "Amino Acid, Glycerin", howto: "Pijat pada wajah basah lalu bilas." },
    { id: "hydrating-cleanser-milk", name: "Hydrating Milk Cleanser", category: "cleanser", concerns: ["hydration"], price: 50000, rating: 4.8, sold: 430, badge: "Cleanser", image: "https://i.pinimg.com/1200x/6e/63/6e/6e636e7b788141cdcd04d1dce3a6b1d9.jpg", desc: "Milk cleanser untuk hidrasi yang nyaman.", ingredients: "Ceramide, Hyaluronic Acid", howto: "Pijat pada wajah basah lalu bilas." },
    // ============================== CLEANser - SENSITIVE ==============================
    { id: "sensitive-cleanser-cica", name: "Skintific Sensitive Soothe Redness Cleanser", category: "cleanser", concerns: ["sensitive"], price: 50000, rating: 4.9, sold: 590, badge: "Cleanser", image: "https://i.pinimg.com/736x/8f/3e/24/8f3e244ae16893c6378f273b5cb0e1eb.jpg", desc: "Pembersih ringan untuk kulit sensitif.", ingredients: "Centella, Panthenol", howto: "Pijat pada wajah basah lalu bilas." },
    { id: "sensitive-cleanser-cica", name: "Sensitive Cica Cleanser", category: "cleanser", concerns: ["sensitive"], price: 52000, rating: 4.9, sold: 590, badge: "Cleanser", image: "https://i.pinimg.com/1200x/56/0f/00/560f0075276935ead99756ab6fe1efec.jpg", desc: "Pembersih wajah khusus untuk kulit sensitif.", ingredients: "Centella, Panthenol", howto: "Pijat pada wajah basah lalu bilas." },

    // ============================== TONER - ACNE ==============================
    { id: "acne-toner-bha", name: "Acne BHA Toner", category: "toner", concerns: ["acne"], price: 40000, rating: 4.8, sold: 600, badge: "Toner", image: "https://i.pinimg.com/736x/5c/a2/c5/5ca2c56bd149c1c5ceafa56b1adeb58a.jpg", desc: "Toner untuk membantu merawat pori dan jerawat.", ingredients: "BHA, AHA, PHA", howto: "Aplikasikan setelah membersihkan wajah." },
    { id: "acne-toner-tea-tree", name: "Acne Tea Tree Toner", category: "toner", concerns: ["acne"], price: 47000, rating: 4.8, sold: 440, badge: "Toner", image: "https://i.pinimg.com/1200x/9e/2a/cd/9e2acdbe3ce445f9ad9a8f6a1703c042.jpg", desc: "Toner segar untuk kulit rentan berjerawat.", ingredients: "Tea Tree, Centella", howto: "Aplikasikan setelah membersihkan wajah." },
    // ============================== TONER - BRIGHTENING ==============================
    { id: "brightening-toner-niacinamide", name: "Brightening Niacinamide Toner", category: "toner", concerns: ["brightening"], price: 35000, rating: 4.8, sold: 530, badge: "Toner", image: "https://i.pinimg.com/1200x/6c/5f/5e/6c5f5e05214a584425069d14e0abeba8.jpg", desc: "Toner pencerah untuk warna kulit lebih merata.", ingredients: "Niacinamide, Licorice", howto: "Aplikasikan setelah membersihkan wajah." },
    { id: "brightening-toner-rice", name: "Brightening Rice Toner", category: "toner", concerns: ["brightening"], price: 45000, rating: 4.9, sold: 650, badge: "Toner", image: "https://i.pinimg.com/736x/2e/ed/9b/2eed9b6a131cacf99ec0ae4e41c84099.jpg", desc: "Toner rice untuk glow alami.", ingredients: "Rice Extract, Alpha Arbutin", howto: "Aplikasikan setelah membersihkan wajah." },
    // ============================== TONER - HYDRATION ==============================
    { id: "hydrating-toner-hyaluronic", name: "Hydrating Hyaluronic Toner", category: "toner", concerns: ["hydration"], price: 43000, rating: 4.9, sold: 700, badge: "Toner", image: "https://i.pinimg.com/1200x/c5/0d/ed/c50ded6f7d9b8a674ef14a8f1e47a813.jpg", desc: "Toner dengan hidrasi berlapis.", ingredients: "Hyaluronic Acid, Glycerin", howto: "Aplikasikan setelah membersihkan wajah." },
    { id: "hydrating-toner-rosewater", name: "Hydrating Rosewater Toner", category: "toner", concerns: ["hydration"], price: 46000, rating: 4.7, sold: 420, badge: "Toner", image: "https://i.pinimg.com/736x/7f/5d/e4/7f5de4335897fb4a28c41bfc435159bd.jpg", desc: "Toner menyegarkan untuk kulit lembap.", ingredients: "Rose Water, Panthenol", howto: "Aplikasikan setelah membersihkan wajah." },
    { id: "hydrating-toner-ceramide", name: "Hydrating Ceramide Toner", category: "toner", concerns: ["hydration"], price: 45000, rating: 4.8, sold: 480, badge: "Toner", image: "https://i.pinimg.com/736x/3e/98/9f/3e989fc8149bdf86c25c4df1544e2b20.jpg", desc: "Toner hidrasi untuk persiapan skin barrier.", ingredients: "Ceramide complex, Beta Glucan", howto: "Aplikasikan setelah membersihkan wajah." },
    // ============================== TONER - SENSITIVE ==============================
    { id: "sensitive-toner-mugwort", name: "Sensitive Mugwort Toner", category: "toner", concerns: ["sensitive"], price: 65000, rating: 4.9, sold: 560, badge: "Toner", image: "https://i.pinimg.com/736x/17/e4/4c/17e44c1612087047a4b908939f2810f2.jpg", desc: "Toner menenangkan untuk kulit sensitif.", ingredients: "Mugwort, Allantoin", howto: "Aplikasikan setelah membersihkan wajah." },

    // ============================== SERUM - ACNE ==============================
    { id: "acne-serum-niacinamide", name: "Acne Niacinamide Serum", category: "serum", concerns: ["acne"], price: 29000, rating: 4.9, sold: 980, badge: "Serum", image: "https://i.pinimg.com/736x/8f/f8/a8/8ff8a8d7f29bdbe54c45f1559a5be031.jpg", desc: "Serum niacinamide untuk acne care harian.", ingredients: "Niacinamide, Zinc PCA", howto: "Gunakan 2-3 tetes sebelum moisturizer." },
    { id: "acne-serum-salicylic", name: "Acne Salicylic Serum", category: "serum", concerns: ["acne"], price: 35000, rating: 4.8, sold: 740, badge: "Serum", image: "https://static-01.daraz.pk/p/998dd63f88f7c5c03decd331fb59795c.png", desc: "Serum eksfoliasi lembut untuk kulit berjerawat.", ingredients: "Salicylic Acid, Panthenol", howto: "Gunakan 2-3 tetes sebelum moisturizer." },
    // ============================== SERUM - BRIGHTENING ==============================
    { id: "brightening-serum-vitamin-c", name: "Brightening Vitamin C Serum", category: "serum", concerns: ["brightening"], price: 39000, rating: 4.9, sold: 810, badge: "Serum", image: "https://epielle.co.kr/web/product/small/202407/4770d0b13afcd6edb02eeea9677da4e2.jpg", desc: "Serum vitamin C untuk kulit tampak cerah.", ingredients: "Vitamin C, Ferulic Acid", howto: "Gunakan 2-3 tetes sebelum moisturizer." },
    { id: "brightening-serum-alpha-arbutin", name: "Brightening Alpha Arbutin Serum", category: "serum", concerns: ["brightening"], price: 35000, rating: 4.8, sold: 680, badge: "Serum", image: "https://i.pinimg.com/736x/1c/a7/fb/1ca7fb66e880656eb2cdcb58520e1413.jpg", desc: "Serum untuk membantu menyamarkan tampilan noda.", ingredients: "Alpha Arbutin, Niacinamide", howto: "Gunakan 2-3 tetes sebelum moisturizer." },
    // ============================== SERUM - HYDRATION ==============================
    { id: "hydrating-serum-hyaluronic", name: "Hydrating Hyaluronic Serum", category: "serum", concerns: ["hydration"], price: 32000, rating: 4.9, sold: 870, badge: "Serum", image: "https://epielle.com/cdn/shop/files/Untitleddesign_7.jpg?v=1747757489&width=1080", desc: "Serum hyaluronic acid untuk hidrasi intensif.", ingredients: "Hyaluronic Acid, Glycerin", howto: "Gunakan 2-3 tetes sebelum moisturizer." },
    { id: "hydrating-serum-beta-glucan", name: "Hydrating Beta Glucan Serum", category: "serum", concerns: ["hydration"], price: 37000, rating: 4.8, sold: 530, badge: "Serum", image: "https://i.pinimg.com/1200x/ce/34/80/ce3480da1ed76576aa040ebaa9cbf09e.jpg", desc: "Serum hidrasi untuk kulit terasa kenyal.", ingredients: "Beta Glucan, Panthenol", howto: "Gunakan 2-3 tetes sebelum moisturizer." },
    // ============================== SERUM - SENSITIVE ==============================
    { id: "sensitive-serum-centella", name: "Sensitive Centella Serum", category: "serum", concerns: ["sensitive"], price: 44000, rating: 4.9, sold: 690, badge: "Serum", image: "https://i.pinimg.com/1200x/f5/77/10/f5771071ea95351bde59636e1ddfde3b.jpg", desc: "Serum centella yang menenangkan kulit sensitif.", ingredients: "Centella, Niacinamade, Hyaluronic Acid", howto: "Gunakan 2-3 tetes sebelum moisturizer." },
    { id: "sensitive-serum-panthenol", name: "Sensitive Panthenol Serum", category: "serum", concerns: ["sensitive"], price: 46000, rating: 4.8, sold: 510, badge: "Serum", image: "https://i.pinimg.com/1200x/8e/d9/c1/8ed9c1a77c1126f6da0e4ac08897d95b.jpg", desc: "Serum pemulih untuk kulit sensitif.", ingredients: "Panthenol, Allantoin", howto: "Gunakan 2-3 tetes sebelum moisturizer." },
    // ============================== SERUM - ANTI AGING ==============================
    { id: "antiaging-serum-peptide", name: "Anti Aging Peptide Serum", category: "serum", concerns: ["antiaging"], price: 155000, rating: 4.9, sold: 720, badge: "Serum", image: "https://maukskincare.com/cdn/shop/files/KkY2OCiuPMqVVpTpWQdsCNMAyvERPHCd.jpg?v=1764519964&width=3840", desc: "Serum peptide untuk menjaga elastisitas kulit.", ingredients: "Peptides, Bakuchiol", howto: "Gunakan 2-3 tetes sebelum moisturizer." },

    // ============================== MOISTURIZER - ACNE ==============================
    { id: "acne-moisturizer-gel", name: "Acne Gel Moisturizer", category: "moisturizer", concerns: ["acne"], price: 120000, rating: 4.8, sold: 610, badge: "Moisturizer", image: "https://peaceoutskincare.com/cdn/shop/files/ACNE_GEL_MOISTURIZER_STYLIZED_1_US.jpg?v=1723153316&width=1946", desc: "Gel moisturizer ringan untuk kulit berjerawat.", ingredients: "Niacinamide, Centella", howto: "Oleskan setelah serum." },
    // ============================== MOISTURIZER - BRIGHTENING ==============================
    { id: "brightening-moisturizer-vitamin-c", name: "Brightening Vitamin C Moisturizer", category: "moisturizer", concerns: ["brightening"], price: 37000, rating: 4.8, sold: 570, badge: "Moisturizer", image: "https://glownglee.com/cdn/shop/files/vitamincbright2.jpg?v=1752483790", desc: "Moisturizer untuk merawat kulit tampak cerah.", ingredients: "Vitamin C, Niacinamide", howto: "Oleskan setelah serum." },
    { id: "brightening-moisturizer-rice", name: "Brightening Rice Moisturizer", category: "moisturizer", concerns: ["brightening"], price: 32000, rating: 4.7, sold: 460, badge: "Moisturizer", image: "https://i.pinimg.com/736x/75/fe/85/75fe85cccc4669bfe54a364990802250.jpg", desc: "Pelembap rice untuk glow sehat.", ingredients: "Rice Extract, Ceramide", howto: "Oleskan setelah serum." },
    // ============================== MOISTURIZER - HYDRATION ==============================
    { id: "hydrating-moisturizer-ceramide", name: "Hydrating Ceramide Moisturizer", category: "moisturizer", concerns: ["hydration"], price: 33000, rating: 4.9, sold: 890, badge: "Moisturizer", image: "https://www.chalure.lt/cdn/shop/products/DREKINANTIS_KERAMIDU_VEIDO_KREMAS_SU_HIALURONO_RUGSTIMI_IR_SKVALENU_3_800x.jpg?v=1646567382", desc: "Moisturizer ceramide untuk hidrasi skin barrier.", ingredients: "Ceramide, Squalane", howto: "Oleskan setelah serum." },
    { id: "hydrating-moisturizer-aqua", name: "Hydrating Aqua Moisturizer", category: "moisturizer", concerns: ["hydration"], price: 35000, rating: 4.8, sold: 620, badge: "Moisturizer", image: "https://i.pinimg.com/736x/00/4b/bd/004bbdf977ec962aea0a18f3ac26d5a8.jpg", desc: "Pelembap aqua dengan tekstur ringan.", ingredients: "Hyaluronic Acid, Glycerin", howto: "Oleskan setelah serum." },
    { id: "hydrating-moisturizer-squalane", name: "Hydrating Squalane Moisturizer", category: "moisturizer", concerns: ["hydration"], price: 35000, rating: 4.9, sold: 660, badge: "Moisturizer", image: "https://i.pinimg.com/1200x/19/5d/f1/195df1b1ba97f823a38700e2b7108759.jpg", desc: "Pelembap squalane untuk kelembapan tahan lama.", ingredients: "Squalane, Panthenol", howto: "Oleskan setelah serum." },
    // ============================== MOISTURIZER - SENSITIVE ==============================
    { id: "sensitive-moisturizer-oat", name: "Sensitive Oat Moisturizer", category: "moisturizer", concerns: ["sensitive"], price: 127000, rating: 4.9, sold: 730, badge: "Moisturizer", image: "https://images.ctfassets.net/su0jtqat2bh5/7rpBcnPNiEeRDs8VPG3zTg/55db01f227bf7ecc7b2d3153ab63e8b9/soothing-moisturizer-senistive-2.png", desc: "Pelembap oat untuk kulit sensitif.", ingredients: "Oat, Allantoin", howto: "Oleskan setelah serum." },
    { id: "sensitive-moisturizer-cica", name: "Sensitive Cica Moisturizer", category: "moisturizer", concerns: ["sensitive"], price: 129000, rating: 4.8, sold: 550, badge: "Moisturizer", image: "https://pro.norel.pl/images/product/pk-293-sensitive-krem-a.jpg", desc: "Moisturizer cica yang nyaman untuk kulit sensitif.", ingredients: "Centella, Panthenol", howto: "Oleskan setelah serum." },
    // ============================== MOISTURIZER - ANTI AGING ==============================
    { id: "antiaging-moisturizer-peptide", name: "Anti Aging Peptide Moisturizer", category: "moisturizer", concerns: ["antiaging"], price: 38000, rating: 4.9, sold: 680, badge: "Moisturizer", image: "https://i.pinimg.com/1200x/eb/43/05/eb4305ee906372675c02e1a86aa25ee0.jpgs", desc: "Pelembap peptide untuk perawatan anti aging.", ingredients: "Peptides, Bakuchiol", howto: "Oleskan setelah serum." },

    // ============================== SUNSCREEN - SUN ==============================
    { id: "sun-sunscreen-spf50", name: "Sun Protection SPF 50 Sunscreen", category: "sunscreen", concerns: ["sun"], price: 135000, rating: 4.9, sold: 940, badge: "Sunscreen", image: "https://www.letu.ru/common/img/pim/2024/12/TL_8bbb708a-9149-4f5e-b60f-6319bac6fc23.jpg", desc: "Sunscreen SPF 50 untuk perlindungan harian.", ingredients: "UV Filters, Vitamin E", howto: "Gunakan dua ruas jari dan reapply setiap 2-3 jam." },
    { id: "sun-sunscreen-aqua", name: "Sun Aqua Sunscreen SPF 50", category: "sunscreen", concerns: ["sun"], price: 132000, rating: 4.8, sold: 710, badge: "Sunscreen", image: "https://cafe24img.poxo.com/dmck1144/web/product/big/201905/cde9cf92a89c77d33b4c713fddb1375f.jpg", desc: "Sunscreen aqua yang ringan untuk perlindungan UV.", ingredients: "UV Filters, Hyaluronic Acid", howto: "Gunakan dua ruas jari dan reapply setiap 2-3 jam." },
    { id: "sun-sunscreen-mineral", name: "Sun Mineral Sunscreen SPF 50", category: "sunscreen", concerns: ["sun"], price: 140000, rating: 4.8, sold: 580, badge: "Sunscreen", image: "https://www.geoderm.es/893-thickbox_default/protector-solar-natural-spf50-organico-bio-y-vegano.jpg", desc: "Sunscreen mineral untuk aktivitas harian.", ingredients: "Zinc Oxide, Titanium Dioxide", howto: "Gunakan dua ruas jari dan reapply setiap 2-3 jam." },
    { id: "sun-sunscreen-dewy", name: "Sun Dewy Sunscreen SPF 50", category: "sunscreen", concerns: ["sun"], price: 138000, rating: 4.7, sold: 490, badge: "Sunscreen", image: "https://smytten-image.gumlet.io/shop_item/ASY0029AB51.jpg", desc: "Sunscreen dengan hasil akhir dewy.", ingredients: "UV Filters, Glycerin", howto: "Gunakan dua ruas jari dan reapply setiap 2-3 jam." },
    // ============================== SUNSCREEN - ACNE ==============================
    { id: "acne-sunscreen-gel", name: "Acne Sunscreen Gel SPF 50", category: "sunscreen", concerns: ["acne", "sun"], price: 137000, rating: 4.9, sold: 760, badge: "Sunscreen", image: "https://sknbiome.com/cdn/shop/files/1_9807c838-4639-4175-b8cc-65d4dabd7506.jpg?v=1727070969", desc: "Sunscreen gel untuk kulit acne prone.", ingredients: "UV Filters, Niacinamide", howto: "Gunakan dua ruas jari dan reapply setiap 2-3 jam." },
    { id: "acne-sunscreen-matte", name: "Acne Matte Sunscreen SPF 50", category: "sunscreen", concerns: ["acne", "sun"], price: 139000, rating: 4.8, sold: 630, badge: "Sunscreen", image: "https://cdn.beautybooth.qa/uploads/all/lZRJGV9MOiwG651qoTMow7MsfAasuyVUoapn5IsQ.jpg", desc: "Sunscreen matte untuk membantu mengontrol kilap.", ingredients: "UV Filters, Zinc PCA", howto: "Gunakan dua ruas jari dan reapply setiap 2-3 jam." },
    // ============================== SUNSCREEN - BRIGHTENING ==============================
    { id: "brightening-sunscreen-tone-up", name: "Brightening Tone Up Sunscreen SPF 50", category: "sunscreen", concerns: ["brightening", "sun"], price: 142000, rating: 4.8, sold: 550, badge: "Sunscreen", image: "https://down-my.img.susercontent.com/file/my-11134207-820l5-moqq2jp1gfls5d", desc: "Sunscreen tone up dengan manfaat brightening.", ingredients: "UV Filters, Niacinamide", howto: "Gunakan dua ruas jari dan reapply setiap 2-3 jam." },
    // ============================== SUNSCREEN - SENSITIVE ==============================
    { id: "sensitive-sunscreen-cica", name: "Sensitive Cica Sunscreen SPF 50", category: "sunscreen", concerns: ["sensitive", "sun"], price: 145000, rating: 4.9, sold: 670, badge: "Sunscreen", image: "https://cosibella.sk/hpeciai/e1ab1a4a460b9ee7b3e82685c2a66e6b/slo_pl_Mary-May-Cica-Soothing-Sun-Cream-SPF50-PA-Upokojujuci-a-hydratacny-pletovy-SPF-krem-50ml-13119_2.webp", desc: "Sunscreen cica untuk kulit sensitif.", ingredients: "UV Filters, Centella", howto: "Gunakan dua ruas jari dan reapply setiap 2-3 jam." },

    // ============================== FACE MASK - ACNE ==============================
    { id: "acne-face-mask-clay", name: "Acne Clay Face Mask", category: "mask", concerns: ["acne"], price: 120000, rating: 4.8, sold: 520, badge: "Face Mask", image: "https://i.pinimg.com/736x/16/10/a2/1610a2c238f045b7d0bee101d42661ee.jpg", desc: "Clay mask untuk kulit berjerawat.", ingredients: "Kaolin, Salicylic Acid", howto: "Diamkan 10-15 menit lalu bilas." },
    { id: "acne-face-mask-tea-tree", name: "Acne Tea Tree Face Mask", category: "mask", concerns: ["acne"], price: 15000, rating: 4.7, sold: 410, badge: "Face Mask", image: "https://i.pinimg.com/736x/61/29/80/612980e335a5d51b7abc4980acb13ef5.jpg", desc: "Face mask tea tree untuk acne care.", ingredients: "Tea Tree, Centella", howto: "Diamkan 10-15 menit lalu bilas." },
    // ============================== FACE MASK - BRIGHTENING ==============================
    { id: "brightening-face-mask-vitamin-c", name: "Brightening Vitamin C Face Mask", category: "mask", concerns: ["brightening"], price: 5000, rating: 4.8, sold: 480, badge: "Face Mask", image: "https://i.pinimg.com/736x/47/13/37/471337edd8a2352b9b6d42a3746ce2e9.jpg", desc: "Face mask vitamin C untuk kulit lebih cerah.", ingredients: "Vitamin C, Niacinamide", howto: "Diamkan 10-15 menit lalu bilas." },
    { id: "brightening-face-mask-rice", name: "Brightening Rice Face Mask", category: "mask", concerns: ["brightening"], price: 25000, rating: 4.9, sold: 590, badge: "Face Mask", image: "https://i.pinimg.com/736x/1c/0b/eb/1c0bebd589abf849d7b21a2dfa2ad02c.jpg", desc: "Face mask rice untuk glow alami.", ingredients: "Rice Extract, Licorice", howto: "Diamkan 10-15 menit lalu bilas." },
    // ============================== FACE MASK - HYDRATION ==============================
    { id: "hydrating-face-mask-hyaluronic", name: "Hydrating Hyaluronic Face Mask", category: "mask", concerns: ["hydration"], price: 35000, rating: 4.9, sold: 650, badge: "Face Mask", image: "https://i.pinimg.com/1200x/8d/c2/08/8dc208f58f78d8c931990a7eb91c0339.jpg", desc: "Face mask untuk hidrasi kulit intensif.", ingredients: "Hyaluronic Acid, Glycerin", howto: "Diamkan 10-15 menit lalu bilas." },
    { id: "hydrating-face-mask-ceramide", name: "Hydrating Ceramide Face Mask", category: "mask", concerns: ["hydration"], price: 4000, rating: 4.8, sold: 500, badge: "Face Mask", image: "https://i.pinimg.com/1200x/14/3e/ab/143eabd7b15982e4c2f4ff68d6378588.jpg", desc: "Face mask ceramide untuk kulit lembap.", ingredients: "Ceramide, Panthenol", howto: "Diamkan 10-15 menit lalu bilas." },
    // ============================== FACE MASK - SENSITIVE ==============================
    { id: "sensitive-face-mask-oat", name: "Sensitive Oat Face Mask", category: "mask", concerns: ["sensitive"], price: 116000, rating: 4.9, sold: 540, badge: "Face Mask", image: "https://www.seasonsmexico.com/cdn/shop/files/FAC2703_hash_escaped_3.jpg?v=1761839399", desc: "Face mask oat yang menenangkan kulit sensitif.", ingredients: "Oat, Allantoin", howto: "Diamkan 10-15 menit lalu bilas." },
    // ============================== FACE MASK - ANTI AGING ==============================
    { id: "antiaging-face-mask-peptide", name: "Anti Aging Peptide Face Mask", category: "mask", concerns: ["antiaging"], price: 5000, rating: 4.9, sold: 610, badge: "Face Mask", image: "https://i.pinimg.com/1200x/46/03/31/460331b5525f63a723bc2924fb8e0a79.jpg", desc: "Face mask peptide untuk perawatan anti aging.", ingredients: "Peptides, Bakuchiol", howto: "Diamkan 10-15 menit lalu bilas." }
  ];

  const categories = [
  ["cleanser", "Cleanser", "Pembersih wajah", "images/home-sections/categories/cleanser.png"],
  ["toner", "Toner", "Penyegar wajah", "images/home-sections/categories/toner.png"],
  ["serum", "Serum", "Perawatan intensif", "images/home-sections/categories/serum.png"],
  ["moisturizer", "Moisturizer", "Pelembap kulit", "images/home-sections/categories/moisturizer.png"],
  ["sunscreen", "Sunscreen", "Perlindungan kulit", "images/home-sections/categories/sunscreen.png"],
  ["mask", "Mask", "Perawatan ekstra", "images/home-sections/categories/mask.png"]
];

const concerns = [
  ["acne", "images/home-sections/concerns/acne.png", "Acne Care", "Kulit berjerawat"],
  ["brightening", "images/home-sections/concerns/brightening.png", "Brightening", "Kulit lebih cerah"],
  ["hydration", "images/home-sections/concerns/hydration.png", "Hydration", "Kulit lebih lembap"],
  ["sensitive", "images/home-sections/concerns/sensitive.png", "Sensitive Skin", "Kulit sensitif"],
  ["antiaging", "images/home-sections/concerns/antiaging.png", "Anti Aging", "Tanda penuaan dini"],
  ["sun", "images/home-sections/concerns/sun.png", "Sun Protection", "Perlindungan UV"]
];

/* =========================================================
   STATE APLIKASI
   Cart, wishlist, dan voucher disimpan di localStorage.
========================================================= */
const app = {
  route: "home",
  selectedProduct: products[0],
  category: "all",
  concern: "",
  search: "",
  maxPrice: Math.max(...products.map((product) => product.price)),
  sort: "best",
  cart: JSON.parse(localStorage.getItem("glowcare_cart") || "[]"),
  wishlist: JSON.parse(localStorage.getItem("glowcare_wishlist") || "[]"),
  voucher: localStorage.getItem("glowcare_voucher") || "",
  lastOrder: JSON.parse(localStorage.getItem("glowcare_last_order") || "null")
};

const rupiah = (value) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(value);

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

/* =========================================================
   HELPER UI
========================================================= */
function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2200);
}

function saveState() {
  localStorage.setItem("glowcare_cart", JSON.stringify(app.cart));
  localStorage.setItem("glowcare_wishlist", JSON.stringify(app.wishlist));
  localStorage.setItem("glowcare_voucher", app.voucher);
}

function updateCounters() {
  const cartCount = app.cart.reduce((sum, item) => sum + item.qty, 0);
  $("#cartCount").textContent = cartCount;
  $("#wishlistCount").textContent = app.wishlist.length;
}

function cartTotals() {
  const subtotal = app.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const discount = app.voucher === "GLOW15" ? Math.round(subtotal * 0.15) : 0;
  const shipping = subtotal > 0 ? 10000 : 0;
  return {
    subtotal,
    discount,
    shipping,
    total: Math.max(subtotal - discount + shipping, 0)
  };
}

function setRoute(route) {
  app.route = route;
  $$(".page-view").forEach((view) => view.classList.remove("active"));
  $(`#${route}View`)?.classList.add("active");
  $$("#navLinks a").forEach((link) => link.classList.toggle("active", link.dataset.route === route));
  window.scrollTo({ top: 0, behavior: "smooth" });

  if (route === "shop") renderShop();
  if (route === "product") renderProductDetail(app.selectedProduct);
  if (route === "cart") renderCart();
  if (route === "checkout") renderCheckout();
  if (route === "success") renderSuccess();
  revealVisibleElements();
}

/* =========================================================
   RENDER PRODUCT CARD
========================================================= */
function productCard(product) {
  const isWishlisted = app.wishlist.includes(product.id);
  return `
    <article class="product-card">
      <div class="product-image">
        <span class="product-badge">${product.badge}</span>
        <button class="heart-btn ${isWishlisted ? "active" : ""}" type="button" data-wishlist="${product.id}" aria-label="Wishlist">♡</button>
        <img src="${product.image}" alt="${product.name}" />
      </div>
      <div class="product-body">
        <h3>${product.name}</h3>
        <p class="product-desc">${product.desc}</p>
        <div class="rating">★★★★★ <span>${product.rating}</span></div>
        <div class="product-meta">
          <strong class="price">${rupiah(product.price)}</strong>
          <span class="sold">${product.sold} sold</span>
        </div>
        <div class="product-actions">
          <button class="btn btn-secondary" type="button" data-add-cart="${product.id}">Add Cart</button>
          <button class="btn btn-primary" type="button" data-detail="${product.id}">Detail</button>
        </div>
      </div>
    </article>
  `;
}

function bindProductButtons(scope = document) {
  scope.querySelectorAll("[data-add-cart]").forEach((button) => {
    button.addEventListener("click", () => addToCart(button.dataset.addCart, 1));
  });

  scope.querySelectorAll("[data-detail]").forEach((button) => {
    button.addEventListener("click", () => {
      const product = products.find((item) => item.id === button.dataset.detail);
      app.selectedProduct = product;
      setRoute("product");
    });
  });

  scope.querySelectorAll("[data-wishlist]").forEach((button) => {
    button.addEventListener("click", () => toggleWishlist(button.dataset.wishlist, button));
  });
}

/* =========================================================
   HOME CONTENT
========================================================= */
function renderHomeSections() {
  $("#categoryGrid").innerHTML = categories
  .map(([id, title, desc, image]) => `
    <button class="category-card glass-card" type="button" data-category-shortcut="${id}">
      <div class="category-image">
        <img src="${image}" alt="${title}">
      </div>

      <div class="category-content">
        <strong>${title}</strong>
        <small>${desc}</small>
      </div>
    </button>
  `)
  .join("");

  $("#concernGrid").innerHTML = concerns
    .map(([id, icon, title, desc]) => `
      <button class="concern-card glass-card" type="button" data-concern-shortcut="${id}">
        <img class="concern-icon" src="${icon}" alt="" aria-hidden="true">
        <strong>${title}</strong>
        <small>${desc}</small>
      </button>
    `)
    .join("");

  $("#bestSellerGrid").innerHTML = products
    .slice()
    .sort((a, b) => b.sold - a.sold)
    .slice(0, 4)
    .map(productCard)
    .join("");

  bindProductButtons($("#bestSellerGrid"));

  $$("[data-category-shortcut]").forEach((button) => {
    button.addEventListener("click", () => {
      app.category = button.dataset.categoryShortcut;
      setRoute("shop");
    });
  });

  $$("[data-concern-shortcut]").forEach((button) => {
    button.addEventListener("click", () => {
      app.concern = button.dataset.concernShortcut;
      setRoute("shop");
    });
  });
}

/* =========================================================
   SHOP FILTER DAN RENDER
========================================================= */
function renderShop() {
  const filtered = products
    .filter((product) => app.category === "all" || product.category === app.category)
    .filter((product) => !app.concern || product.concerns.includes(app.concern))
    .filter((product) => product.price <= app.maxPrice)
    .filter((product) => {
      const keyword = app.search.toLowerCase();
      return !keyword || product.name.toLowerCase().includes(keyword) || product.category.toLowerCase().includes(keyword);
    })
    .sort((a, b) => {
      if (app.sort === "low") return a.price - b.price;
      if (app.sort === "high") return b.price - a.price;
      if (app.sort === "rating") return b.rating - a.rating;
      return b.sold - a.sold;
    });

  $("#shopResultTitle").textContent = app.category === "all" ? "Semua Produk" : app.category.charAt(0).toUpperCase() + app.category.slice(1);
  $("#shopGrid").innerHTML = filtered.length ? filtered.map(productCard).join("") : `<div class="empty-state">Produk tidak ditemukan.</div>`;
  $("#shopSearch").value = app.search;
  $("#priceRange").value = app.maxPrice;
  $("#priceLabel").textContent = `Maks ${rupiah(app.maxPrice)}`;
  $("#sortSelect").value = app.sort;

  $$("[data-filter-category]").forEach((button) => {
    button.classList.toggle("active", button.dataset.filterCategory === app.category);
  });

  $$("[data-filter-concern]").forEach((button) => {
    button.classList.toggle("active", button.dataset.filterConcern === app.concern);
  });

  bindProductButtons($("#shopGrid"));
}

/* =========================================================
   PRODUCT DETAIL
========================================================= */
function renderProductDetail(product) {
  let qty = 1;
  const gallery = [product.image];

  $("#productDetail").innerHTML = `
    <section class="gallery-panel glass-card reveal">
      <div class="main-product-img">
        <img id="mainDetailImage" src="${product.image}" alt="${product.name}" />
      </div>
      <div class="thumb-row">
        ${gallery.map((image, index) => `
          <button class="${index === 0 ? "active" : ""}" type="button" data-thumb="${image}">
            <img src="${image}" alt="${product.name} thumbnail ${index + 1}" />
          </button>
        `).join("")}
      </div>
    </section>

    <section class="detail-info glass-card reveal">
      <p class="section-kicker">${product.badge}</p>
      <h1>${product.name}</h1>
      <div class="rating">★★★★★ ${product.rating} · ${product.sold} sold</div>
      <p class="detail-price">${rupiah(product.price)}</p>
      <p>${product.desc}</p>
      <div class="qty-control">
        <button type="button" id="minusQty">-</button>
        <span id="detailQty">1</span>
        <button type="button" id="plusQty">+</button>
      </div>
      <div class="hero-actions">
        <button class="btn btn-primary" type="button" id="detailAddCart">Add Cart</button>
        <button class="btn btn-secondary" type="button" id="detailBuyNow">Buy Now</button>
      </div>
      <div class="tabs">
        <button class="tab-btn active" type="button" data-tab-text="${product.desc}">Deskripsi</button>
        <button class="tab-btn" type="button" data-tab-text="${product.ingredients}">Ingredients</button>
        <button class="tab-btn" type="button" data-tab-text="${product.howto}">Cara Pakai</button>
      </div>
      <p class="tab-content" id="tabContent">${product.desc}</p>
    </section>
  `;

  $("#minusQty").addEventListener("click", () => {
    qty = Math.max(1, qty - 1);
    $("#detailQty").textContent = qty;
  });

  $("#plusQty").addEventListener("click", () => {
    qty += 1;
    $("#detailQty").textContent = qty;
  });

  $("#detailAddCart").addEventListener("click", () => addToCart(product.id, qty));
  $("#detailBuyNow").addEventListener("click", () => {
    addToCart(product.id, qty);
    setRoute("cart");
  });

  $$(".tab-btn").forEach((button) => {
    button.addEventListener("click", () => {
      $$(".tab-btn").forEach((tab) => tab.classList.remove("active"));
      button.classList.add("active");
      $("#tabContent").textContent = button.dataset.tabText;
    });
  });

  $$(".thumb-row button").forEach((button) => {
    button.addEventListener("click", () => {
      $$(".thumb-row button").forEach((thumb) => thumb.classList.remove("active"));
      button.classList.add("active");
      $("#mainDetailImage").src = button.dataset.thumb;
    });
  });
}

/* =========================================================
   CART
========================================================= */
function addToCart(productId, qty) {
  const product = products.find((item) => item.id === productId);
  const existing = app.cart.find((item) => item.id === productId);

  if (existing) {
    existing.qty += qty;
  } else {
    app.cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      qty
    });
  }

  saveState();
  updateCounters();
  showToast("Produk ditambahkan ke cart");
}

function toggleWishlist(productId, button) {
  if (app.wishlist.includes(productId)) {
    app.wishlist = app.wishlist.filter((id) => id !== productId);
    button?.classList.remove("active");
    showToast("Produk dihapus dari wishlist");
  } else {
    app.wishlist.push(productId);
    button?.classList.add("active");
    showToast("Produk masuk wishlist");
  }
  saveState();
  updateCounters();
}

function renderCart() {
  if (!app.cart.length) {
    $("#cartList").innerHTML = `<div class="empty-state">Keranjang masih kosong. Yuk belanja dulu.</div>`;
  } else {
    $("#cartList").innerHTML = app.cart
      .map((item) => `
        <div class="cart-row">
          <img src="${item.image}" alt="${item.name}" />
          <div>
            <h3>${item.name}</h3>
            <span class="sold">${rupiah(item.price)} per item</span>
          </div>
          <div class="cart-controls">
            <button type="button" data-cart-minus="${item.id}">-</button>
            <strong>${item.qty}</strong>
            <button type="button" data-cart-plus="${item.id}">+</button>
            <button type="button" data-cart-remove="${item.id}">×</button>
            <strong>${rupiah(item.price * item.qty)}</strong>
          </div>
        </div>
      `)
      .join("");
  }

  $("#voucherInput").value = app.voucher;
  renderCartSummary();

  $$("[data-cart-plus]").forEach((button) => {
    button.addEventListener("click", () => changeCartQty(button.dataset.cartPlus, 1));
  });
  $$("[data-cart-minus]").forEach((button) => {
    button.addEventListener("click", () => changeCartQty(button.dataset.cartMinus, -1));
  });
  $$("[data-cart-remove]").forEach((button) => {
    button.addEventListener("click", () => removeCartItem(button.dataset.cartRemove));
  });
}

function changeCartQty(id, amount) {
  app.cart = app.cart.map((item) => item.id === id ? { ...item, qty: Math.max(1, item.qty + amount) } : item);
  saveState();
  updateCounters();
  renderCart();
}

function removeCartItem(id) {
  app.cart = app.cart.filter((item) => item.id !== id);
  saveState();
  updateCounters();
  renderCart();
}

function renderCartSummary() {
  const totals = cartTotals();
  $("#cartSummary").innerHTML = `
    <div class="summary-line"><span>Subtotal</span><strong>${rupiah(totals.subtotal)}</strong></div>
    <div class="summary-line"><span>Diskon</span><strong>-${rupiah(totals.discount)}</strong></div>
    <div class="summary-line"><span>Ongkir</span><strong>${rupiah(totals.shipping)}</strong></div>
    <div class="summary-line total"><span>Total</span><strong>${rupiah(totals.total)}</strong></div>
  `;
}

/* =========================================================
   CHECKOUT DAN SUCCESS
========================================================= */
function renderCheckout() {
  const totals = cartTotals();
  $("#checkoutSummary").innerHTML = app.cart.length
    ? `
      ${app.cart.map((item) => `
        <div class="summary-line"><span>${item.name} x${item.qty}</span><strong>${rupiah(item.price * item.qty)}</strong></div>
      `).join("")}
      <div class="summary-line"><span>Ongkir</span><strong>${rupiah(totals.shipping)}</strong></div>
      <div class="summary-line"><span>Diskon</span><strong>-${rupiah(totals.discount)}</strong></div>
      <div class="summary-line total"><span>Total</span><strong>${rupiah(totals.total)}</strong></div>
    `
    : `<div class="empty-state">Belum ada produk di cart.</div>`;
}

function renderSuccess() {
  const order = app.lastOrder;
  $("#successCard").innerHTML = order
    ? `
      <div class="success-icon">✓</div>
      <p class="section-kicker">Order Success</p>
      <h1>Pesanan berhasil dibuat</h1>
      <p>Terima kasih, <strong>${order.name}</strong>. Nomor pesanan kamu adalah <strong>${order.number}</strong>.</p>
      <h2>${rupiah(order.total)}</h2>
      <p>Metode pembayaran: <strong>${order.payment}</strong></p>
      <p>${order.payment === "QRIS" ? "Scan QRIS simulasi untuk menyelesaikan pembayaran." : order.payment === "DANA" ? "Transfer DANA ke 0812-3456-7890." : "Bayar cash saat pesanan sampai."}</p>
      <button class="btn btn-primary" type="button" data-route="shop">Belanja Lagi</button>
    `
    : `
      <div class="success-icon">✓</div>
      <h1>Order Success</h1>
      <p>Belum ada detail pesanan.</p>
      <button class="btn btn-primary" type="button" data-route="shop">Belanja Sekarang</button>
    `;

  bindRouteButtons($("#successCard"));
}

/* =========================================================
   ANIMASI SCROLL
========================================================= */
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("visible");
    });
  },
  { threshold: 0.12 }
);

function revealVisibleElements() {
  $$(".reveal").forEach((element) => observer.observe(element));
}

/* =========================================================
   EVENT LISTENER
========================================================= */
function bindRouteButtons(scope = document) {
  scope.querySelectorAll("[data-route]").forEach((element) => {
    element.addEventListener("click", (event) => {
      event.preventDefault();
      if (element.dataset.route === "shop" && !element.dataset.category) {
        app.category = "all";
        app.concern = "";
      }
      if (element.dataset.category) app.category = element.dataset.category;
      if (element.dataset.sort) app.sort = element.dataset.sort;
      setRoute(element.dataset.route);
    });
  });
}

function bindScrollButtons() {
  $$("[data-scroll]").forEach((element) => {
    element.addEventListener("click", (event) => {
      event.preventDefault();
      setRoute("home");
      setTimeout(() => {
        document.getElementById(element.dataset.scroll)?.scrollIntoView({ behavior: "smooth" });
      }, 80);
    });
  });
}

function bindShopFilters() {
  $("#shopSearch").addEventListener("input", (event) => {
    app.search = event.target.value.trim();
    renderShop();
  });

  $("#globalSearch").addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      app.search = event.target.value.trim();
      setRoute("shop");
    }
  });

  $$("[data-filter-category]").forEach((button) => {
    button.addEventListener("click", () => {
      app.category = button.dataset.filterCategory;
      renderShop();
    });
  });

  $$("[data-filter-concern]").forEach((button) => {
    button.addEventListener("click", () => {
      app.concern = app.concern === button.dataset.filterConcern ? "" : button.dataset.filterConcern;
      renderShop();
    });
  });

  $("#priceRange").addEventListener("input", (event) => {
    app.maxPrice = Number(event.target.value);
    renderShop();
  });

  $("#sortSelect").addEventListener("change", (event) => {
    app.sort = event.target.value;
    renderShop();
  });
}

function bindCartCheckout() {
  $("#claimVoucher").addEventListener("click", () => {
    app.voucher = "GLOW15";
    saveState();
    showToast("Voucher GLOW15 berhasil diklaim");
  });

  $("#applyVoucher").addEventListener("click", () => {
    const code = $("#voucherInput").value.trim().toUpperCase();
    if (code === "GLOW15") {
      app.voucher = "GLOW15";
      showToast("Voucher GLOW15 aktif");
    } else {
      app.voucher = "";
      showToast("Voucher tidak tersedia");
    }
    saveState();
    renderCart();
  });

  $("#checkoutButton").addEventListener("click", () => {
    if (!app.cart.length) {
      showToast("Cart masih kosong");
      return;
    }
    setRoute("checkout");
  });

  $("#checkoutForm").addEventListener("submit", (event) => {
    event.preventDefault();
    if (!app.cart.length) {
      showToast("Cart masih kosong");
      return;
    }

    const formData = new FormData(event.target);
    app.lastOrder = {
      number: `GC-${Date.now().toString().slice(-6)}`,
      name: formData.get("name"),
      payment: formData.get("payment"),
      total: cartTotals().total,
      items: app.cart
    };

    localStorage.setItem("glowcare_last_order", JSON.stringify(app.lastOrder));
    app.cart = [];
    saveState();
    updateCounters();
    setRoute("success");
  });

  $("#newsletterForm").addEventListener("submit", (event) => {
    event.preventDefault();
    showToast("Terima kasih sudah subscribe newsletter GlowCare");
    event.target.reset();
  });
}

function bindNavbar() {
  window.addEventListener("scroll", () => {
    $("#topbar").classList.toggle("scrolled", window.scrollY > 14);
  });

  $("#profileButton").addEventListener("click", () => {
    showToast("Profile simulasi: Halo, Anisa");
  });

  $("#wishlistButton").addEventListener("click", () => {
    const names = app.wishlist
      .map((id) => products.find((product) => product.id === id)?.name)
      .filter(Boolean);
    showToast(names.length ? `Wishlist: ${names.join(", ")}` : "Wishlist masih kosong");
  });
}

/* =========================================================
   INISIALISASI WEBSITE
========================================================= */
function init() {
  renderHomeSections();
  renderShop();
  renderCart();
  updateCounters();
  bindRouteButtons();
  bindScrollButtons();
  bindShopFilters();
  bindCartCheckout();
  bindNavbar();
  revealVisibleElements();
}

document.addEventListener("DOMContentLoaded", init);
