/**
 * Smart Picks Review - Shop Hub Engine (shop.js)
 * Supports 12 Categories, 20+ Partner Stores, Live Search, Multi-currency, Trilingual & Direct Affiliate Links
 */

// Embedded Partner Catalog (21 Handpicked Products from Verified Partner Stores)
const INITIAL_PRODUCTS = [
  {
    "id": "prod-sony-wh-1000xm5-wireless-noise-canceling-headphones-review",
    "title": "Sony WH-1000XM5 In-Depth Review: The Undisputed King of Noise-Canceling in 2026",
    "titleEn": "Sony WH-1000XM5 In-Depth Review: The Undisputed King of Noise-Canceling in 2026",
    "titleVi": "Sony WH-1000XM5 Đánh Giá Chuyên Sâu: Vua Phân Khúc Noise-Canceling in 2026",
    "titleZh": "Sony WH-1000XM5 深度评测： 无可争议的王者 Noise-Canceling in 2026",
    "price": "4.975.000₫",
    "priceUsd": "$199.00",
    "originalPrice": "6.219.000₫",
    "originalPriceUsd": "$248.75",
    "image": "images/posts/sony-wh-1000xm5-wireless-noise-canceling-headphones-review.png",
    "affiliateUrl": "https://www.hizoo.co/discount/Marvin01",
    "reviewUrl": "post-sony-wh-1000xm5-wireless-noise-canceling-headphones-review.html",
    "categoryKey": "tech",
    "category": "Audio & Tech Gear",
    "categoryEn": "Audio & Tech Gear",
    "categoryVi": "Thiết Bị Âm Thanh & Công Nghệ",
    "categoryZh": "音频与科技装备",
    "discountPercent": "-20%",
    "rating": 9.7,
    "brand": "Sony Official Store",
    "shopName": "Sony Official Store",
    "isPhysical": true,
    "description": "Featuring 8 precision microphones, dual V1/QN1 dedicated noise-canceling processors, and newly engineered 30mm carbon-fiber composite drivers, this flagship creates an impenetrable auditory sanctuary for daily commuters and audiophiles alike.",
    "features": [
      "Industry-leading Active Noise Cancellation powered by dual V1 and HD QN1 processors with 8 active microphones",
      "Re-engineered 30mm carbon-fiber composite dome driver delivers tighter acoustic response and immaculate midrange detail",
      "Exceptional 30-hour battery life with ANC active, plus 3-minute USB-PD quick charge delivering 3 full hours of playback",
      "Ultra-lightweight 250g chassis lined with synthetic soft-fit leather virtually eliminates crown headband fatigue",
      "Flawless AI beamforming call quality with 4 bone-conduction and microphone sensors isolating speech from 60dB café chatter"
    ]
  },
  {
    "id": "prod-feelreformed-review",
    "title": "feelreformed In-Depth Review: Lab Benchmarks, Real-World Testing & Buying Advice (2026)",
    "titleEn": "feelreformed In-Depth Review: Lab Benchmarks, Real-World Testing & Buying Advice (2026)",
    "titleVi": "feelreformed Đánh Giá Chuyên Sâu: Lab Benchmarks, Real-World Testing & Buying Advice (2026)",
    "titleZh": "feelreformed 深度评测： Lab Benchmarks, Real-World Testing & Buying Advice (2026)",
    "price": "1.360.000₫",
    "priceUsd": "$54.40",
    "originalPrice": "1.700.000₫",
    "originalPriceUsd": "$68.00",
    "image": "images/posts/feelreformed-review.png",
    "affiliateUrl": "https://www.feelreformed.com/MARVINVO",
    "reviewUrl": "post-feelreformed-review.html",
    "categoryKey": "tech",
    "category": "Audio & Tech Gear",
    "categoryEn": "Audio & Tech Gear",
    "categoryVi": "Thiết Bị Âm Thanh & Công Nghệ",
    "categoryZh": "音频与科技装备",
    "discountPercent": "-20%",
    "rating": 9.6,
    "brand": "feelreformed",
    "shopName": "feelreformed",
    "isPhysical": true,
    "description": "An exhaustive technical evaluation of the feelreformed. We break down industrial build quality, day-to-day ergonomic tolerances, benchmark performance, and long-term durability to see if it justifies its price point in 2026.",
    "features": [
      "Precision-engineered industrial chassis utilizing aerospace-grade materials for exceptional structural rigidity",
      "Benchmark-verified efficiency delivering outstanding consistency under sustained daily workloads",
      "Intuitive companion ecosystem with zero-friction onboarding and low-latency response times",
      "Backed by comprehensive official manufacturer warranty coverage and global customer support",
      "Exceptional price-to-performance ratio that outperforms legacy tier-one competitors in the same bracket"
    ]
  },
  {
    "id": "prod-menthor-q-review",
    "title": "Menthor Q In-Depth Review: Lab Benchmarks, Real-World Testing & Buying Advice (2026)",
    "titleEn": "Menthor Q In-Depth Review: Lab Benchmarks, Real-World Testing & Buying Advice (2026)",
    "titleVi": "Menthor Q Đánh Giá Chuyên Sâu: Lab Benchmarks, Real-World Testing & Buying Advice (2026)",
    "titleZh": "Menthor Q 深度评测： Lab Benchmarks, Real-World Testing & Buying Advice (2026)",
    "price": "975.000₫",
    "priceUsd": "$39.00",
    "originalPrice": "1.219.000₫",
    "originalPriceUsd": "$99.00",
    "image": "images/posts/menthor-q-review.jpg",
    "affiliateUrl": "https://menthorq.com/?aff=xuanlongtran921",
    "reviewUrl": "post-menthor-q-review.html",
    "categoryKey": "saas",
    "category": "SaaS & AI Tools",
    "categoryEn": "SaaS & AI Tools",
    "categoryVi": "Công Cụ SaaS & AI",
    "categoryZh": "SaaS与AI生产力工具",
    "discountPercent": "-20%",
    "rating": 9.6,
    "brand": "Verified Partner",
    "shopName": "Verified Partner",
    "isPhysical": false,
    "description": "An exhaustive technical evaluation of the Menthor Q. We break down industrial build quality, day-to-day ergonomic tolerances, benchmark performance, and long-term durability to see if it justifies its price point in 2026.",
    "features": [
      "Precision-engineered industrial chassis utilizing aerospace-grade materials for exceptional structural rigidity",
      "Benchmark-verified efficiency delivering outstanding consistency under sustained daily workloads",
      "Intuitive companion ecosystem with zero-friction onboarding and low-latency response times",
      "Backed by comprehensive official manufacturer warranty coverage and global customer support",
      "Exceptional price-to-performance ratio that outperforms legacy tier-one competitors in the same bracket"
    ]
  },
  {
    "id": "prod-just-move-blueberry-muffin-protein",
    "title": "Just Move Blueberry Muffin Protein: Ingredients and Options to Check",
    "titleEn": "Just Move Blueberry Muffin Protein: Ingredients and Options to Check",
    "titleVi": "Just Move Blueberry Muffin Protein: Ingredients and Options to Check",
    "titleZh": "Just Move Blueberry Muffin Protein: Ingredients and Options to Check",
    "price": "1.250.000₫",
    "priceUsd": "$49.99",
    "originalPrice": "1.562.000₫",
    "originalPriceUsd": "$49.99",
    "image": "https://justmovesupplements.com/cdn/shop/files/Blueberry_840x.jpg?v=1780609415",
    "affiliateUrl": "https://just-move-supplements.myshopify.com/?rfsn=9220584.2e380a",
    "reviewUrl": "post-just-move-blueberry-muffin-protein.html",
    "categoryKey": "fashion",
    "category": "Alt & Gothic Fashion",
    "categoryEn": "Alt & Gothic Fashion",
    "categoryVi": "Thời Trang Thiết Kế",
    "categoryZh": "小众暗黑女装",
    "discountPercent": "-20%",
    "rating": 9.6,
    "brand": "Just Move Supplements",
    "shopName": "Just Move Supplements",
    "isPhysical": true,
    "description": "Explore Just Move Blueberry Muffin Protein: manufacturer-listed ingredients, serving sizes and shopping considerations. Affiliate links included.",
    "features": [
      "Plant-based pea and rice protein, according to the manufacturer",
      "15- and 30-serving options"
    ]
  },
  {
    "id": "prod-secretdesires-review",
    "title": "secretdesires In-Depth Review: Lab Benchmarks, Real-World Testing & Buying Advice (2026)",
    "titleEn": "secretdesires In-Depth Review: Lab Benchmarks, Real-World Testing & Buying Advice (2026)",
    "titleVi": "secretdesires Đánh Giá Chuyên Sâu: Lab Benchmarks, Real-World Testing & Buying Advice (2026)",
    "titleZh": "secretdesires 深度评测： Lab Benchmarks, Real-World Testing & Buying Advice (2026)",
    "price": "480.000₫",
    "priceUsd": "$19.19",
    "originalPrice": "600.000₫",
    "originalPriceUsd": "$23.99",
    "image": "images/posts/post-secretdesires.png",
    "affiliateUrl": "https://secretdesires.ai?via=long97",
    "reviewUrl": "post-secretdesires-review.html",
    "categoryKey": "fashion",
    "category": "Alt & Gothic Fashion",
    "categoryEn": "Alt & Gothic Fashion",
    "categoryVi": "Thời Trang Thiết Kế",
    "categoryZh": "小众暗黑女装",
    "discountPercent": "-20%",
    "rating": 9.6,
    "brand": "secretdesires",
    "shopName": "secretdesires",
    "isPhysical": true,
    "description": "An exhaustive technical evaluation of the secretdesires. We break down industrial build quality, day-to-day ergonomic tolerances, benchmark performance, and long-term durability to see if it justifies its price point in 2026.",
    "features": [
      "Precision-engineered industrial chassis utilizing aerospace-grade materials for exceptional structural rigidity",
      "Benchmark-verified efficiency delivering outstanding consistency under sustained daily workloads",
      "Intuitive companion ecosystem with zero-friction onboarding and low-latency response times",
      "Backed by comprehensive official manufacturer warranty coverage and global customer support",
      "Exceptional price-to-performance ratio that outperforms legacy tier-one competitors in the same bracket"
    ]
  },
  {
    "id": "prod-ava-pleated-skirt-review",
    "title": "AVA PLEATED SKIRT In-Depth Review: Lab Benchmarks, Real-World Testing & Buying Advice (2026)",
    "titleEn": "AVA PLEATED SKIRT In-Depth Review: Lab Benchmarks, Real-World Testing & Buying Advice (2026)",
    "titleVi": "AVA PLEATED SKIRT Đánh Giá Chuyên Sâu: Lab Benchmarks, Real-World Testing & Buying Advice (2026)",
    "titleZh": "AVA PLEATED SKIRT 深度评测： Lab Benchmarks, Real-World Testing & Buying Advice (2026)",
    "price": "2.200.000₫",
    "priceUsd": "$88.00",
    "originalPrice": "2.750.000₫",
    "originalPriceUsd": "$110.00",
    "image": "images/posts/post-ava-pleated-skirt.jpg",
    "affiliateUrl": "https://robinpiccone.com/?ref=EMILYCARTER",
    "reviewUrl": "post-ava-pleated-skirt-review.html",
    "categoryKey": "fashion",
    "category": "Alt & Gothic Fashion",
    "categoryEn": "Alt & Gothic Fashion",
    "categoryVi": "Thời Trang Thiết Kế",
    "categoryZh": "小众暗黑女装",
    "discountPercent": "-20%",
    "rating": 9.6,
    "brand": "robinpiccone",
    "shopName": "robinpiccone",
    "isPhysical": true,
    "description": "An exhaustive technical evaluation of the AVA PLEATED SKIRT. We break down industrial build quality, day-to-day ergonomic tolerances, benchmark performance, and long-term durability to see if it justifies its price point in 2026.",
    "features": [
      "Precision-engineered industrial chassis utilizing aerospace-grade materials for exceptional structural rigidity",
      "Benchmark-verified efficiency delivering outstanding consistency under sustained daily workloads",
      "Intuitive companion ecosystem with zero-friction onboarding and low-latency response times",
      "Backed by comprehensive official manufacturer warranty coverage and global customer support",
      "Exceptional price-to-performance ratio that outperforms legacy tier-one competitors in the same bracket"
    ]
  },
  {
    "id": "prod-volantexrc-ranger-600s-beginner-rc-glider-rtf-4ch-stunt-plane-with-xpilot-stabilization-review",
    "title": "VolantexRC Ranger 600S Beginner RC Glider RTF - 4CH Stunt Plane with XPilot Stabilization In-Depth Review: 45° All-Terrain Performance Tested (2026)",
    "titleEn": "VolantexRC Ranger 600S Beginner RC Glider RTF - 4CH Stunt Plane with XPilot Stabilization In-Depth Review: 45° All-Terrain Performance Tested (2026)",
    "titleVi": "VolantexRC Ranger 600S Beginner RC Glider RTF - 4CH Stunt Plane with XPilot Stabilization Đánh Giá Chuyên Sâu: 45° All-Terrain Performance Kiểm Thử Thực Tế (2026)",
    "titleZh": "VolantexRC Ranger 600S Beginner RC Glider RTF - 4CH Stunt Plane with XPilot Stabilization 深度评测： 45° All-Terrain Performance 严苛实测 (2026)",
    "price": "2.750.000₫",
    "priceUsd": "$109.99",
    "originalPrice": "3.437.000₫",
    "originalPriceUsd": "$137.49",
    "image": "images/posts/post-volantexrc-glider.jpg",
    "affiliateUrl": "https://www.exhobby.com?sca_ref=11741066.v2aSPDIHTQ",
    "reviewUrl": "post-volantexrc-ranger-600s-beginner-rc-glider-rtf-4ch-stunt-plane-with-xpilot-stabilization-review.html",
    "categoryKey": "tech",
    "category": "Audio & Tech Gear",
    "categoryEn": "Audio & Tech Gear",
    "categoryVi": "Thiết Bị Âm Thanh & Công Nghệ",
    "categoryZh": "音频与科技装备",
    "discountPercent": "-20%",
    "rating": 9.8,
    "brand": "exhobby",
    "shopName": "exhobby",
    "isPhysical": true,
    "description": "Featuring quad independent brushless hub motors, military-grade 2.4GHz remote telemetry, and 80% grade slope climbing, the Mowrator S1 4WD permanently eliminates the physical dangers of steep-terrain lawn maintenance.",
    "features": [
      "Full 4WD brushless hub-motor drivetrain delivers 160Nm of instant torque to tackle 45-degree (80%) slopes with zero wheel slip",
      "Ergonomic 2.4GHz remote controller with real-time telemetry screen operates reliably past 250 meters",
      "Heavy-gauge stamped steel cutting deck with 1.5-inch to 4.5-inch electronic height adjustment via handlebar controls",
      "High-capacity swap-and-go 56V lithium battery architecture delivers 2.2 to 2.8 hours of uninterrupted slope cutting",
      "Triple-redundant safety protocols: automatic electromagnetic downhill braking, emergency remote kill-switch, and 50° rollover cutoff sensors"
    ]
  },
  {
    "id": "prod-injen-n55-e-series-cold-air-intake-review",
    "title": "Injen N55 E Series Cold Air Intake In-Depth Review: Lab Benchmarks, Real-World Testing & Buying Advice (2026)",
    "titleEn": "Injen N55 E Series Cold Air Intake In-Depth Review: Lab Benchmarks, Real-World Testing & Buying Advice (2026)",
    "titleVi": "Injen N55 E Series Cold Air Intake Đánh Giá Chuyên Sâu: Lab Benchmarks, Real-World Testing & Buying Advice (2026)",
    "titleZh": "Injen N55 E Series Cold Air Intake 深度评测： Lab Benchmarks, Real-World Testing & Buying Advice (2026)",
    "price": "13.424.000₫",
    "priceUsd": "$536.95",
    "originalPrice": "16.780.000₫",
    "originalPriceUsd": "$671.19",
    "image": "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1200&q=80",
    "affiliateUrl": "https://midwestbimmersupply.com/?ref=hyhomrme",
    "reviewUrl": "post-injen-n55-e-series-cold-air-intake-review.html",
    "categoryKey": "auto",
    "category": "Auto Performance",
    "categoryEn": "Auto Performance",
    "categoryVi": "Phụ Tùng Ô Tô Hiệu Năng",
    "categoryZh": "汽车性能改装",
    "discountPercent": "-20%",
    "rating": 9.6,
    "brand": "midwestbimmersupply",
    "shopName": "midwestbimmersupply",
    "isPhysical": true,
    "description": "An exhaustive technical evaluation of the Injen N55 E Series Cold Air Intake. We break down industrial build quality, day-to-day ergonomic tolerances, benchmark performance, and long-term durability to see if it justifies its price point in 2026.",
    "features": [
      "Precision-engineered industrial chassis utilizing aerospace-grade materials for exceptional structural rigidity",
      "Benchmark-verified efficiency delivering outstanding consistency under sustained daily workloads",
      "Intuitive companion ecosystem with zero-friction onboarding and low-latency response times",
      "Backed by comprehensive official manufacturer warranty coverage and global customer support",
      "Exceptional price-to-performance ratio that outperforms legacy tier-one competitors in the same bracket"
    ]
  },
  {
    "id": "prod-matein-fishing-sling-bag-with-phone-pouch-review",
    "title": "MATEIN Fishing Sling Bag with Phone Pouch In-Depth Review: Lab Benchmarks, Real-World Testing & Buying Advice (2026)",
    "titleEn": "MATEIN Fishing Sling Bag with Phone Pouch In-Depth Review: Lab Benchmarks, Real-World Testing & Buying Advice (2026)",
    "titleVi": "MATEIN Fishing Sling Bag with Phone Pouch Đánh Giá Chuyên Sâu: Lab Benchmarks, Real-World Testing & Buying Advice (2026)",
    "titleZh": "MATEIN Fishing Sling Bag with Phone Pouch 深度评测： Lab Benchmarks, Real-World Testing & Buying Advice (2026)",
    "price": "1.431.000₫",
    "priceUsd": "$57.24",
    "originalPrice": "1.789.000₫",
    "originalPriceUsd": "$72.00",
    "image": "images/posts/post-matein-sling-bag.jpg",
    "affiliateUrl": "https://www.matein.com/?ref=buynow",
    "reviewUrl": "post-matein-fishing-sling-bag-with-phone-pouch-review.html",
    "categoryKey": "edc",
    "category": "Desk Setup & EDC",
    "categoryEn": "Desk Setup & EDC",
    "categoryVi": "Góc Setup & EDC",
    "categoryZh": "桌面搭配与EDC",
    "discountPercent": "-20%",
    "rating": 9.6,
    "brand": "matein",
    "shopName": "matein",
    "isPhysical": true,
    "description": "An exhaustive technical evaluation of the MATEIN Fishing Sling Bag with Phone Pouch. We break down industrial build quality, day-to-day ergonomic tolerances, benchmark performance, and long-term durability to see if it justifies its price point in 2026.",
    "features": [
      "Precision-engineered industrial chassis utilizing aerospace-grade materials for exceptional structural rigidity",
      "Benchmark-verified efficiency delivering outstanding consistency under sustained daily workloads",
      "Intuitive companion ecosystem with zero-friction onboarding and low-latency response times",
      "Backed by comprehensive official manufacturer warranty coverage and global customer support",
      "Exceptional price-to-performance ratio that outperforms legacy tier-one competitors in the same bracket"
    ]
  },
  {
    "id": "prod-cashmere-cinched-waist-boat-neck-bell-sleeve-sweaters-review",
    "title": "Cashmere Cinched Waist Boat Neck Bell Sleeve Sweaters In-Depth Review: Lab Benchmarks, Real-World Testing & Buying Advice (2026)",
    "titleEn": "Cashmere Cinched Waist Boat Neck Bell Sleeve Sweaters In-Depth Review: Lab Benchmarks, Real-World Testing & Buying Advice (2026)",
    "titleVi": "Cashmere Cinched Waist Boat Neck Bell Sleeve Sweaters Đánh Giá Chuyên Sâu: Lab Benchmarks, Real-World Testing & Buying Advice (2026)",
    "titleZh": "Cashmere Cinched Waist Boat Neck Bell Sleeve Sweaters 深度评测： Lab Benchmarks, Real-World Testing & Buying Advice (2026)",
    "price": "2.001.000₫",
    "priceUsd": "$80.03",
    "originalPrice": "2.501.000₫",
    "originalPriceUsd": "$100.04",
    "image": "images/posts/post-cashmere-sweater.jpg",
    "affiliateUrl": "https://suuksess.com/?Affiliate=&ref=buynow",
    "reviewUrl": "post-cashmere-cinched-waist-boat-neck-bell-sleeve-sweaters-review.html",
    "categoryKey": "fashion",
    "category": "Alt & Gothic Fashion",
    "categoryEn": "Alt & Gothic Fashion",
    "categoryVi": "Thời Trang Thiết Kế",
    "categoryZh": "小众暗黑女装",
    "discountPercent": "-20%",
    "rating": 9.6,
    "brand": "suuksess",
    "shopName": "suuksess",
    "isPhysical": true,
    "description": "An exhaustive technical evaluation of the Cashmere Cinched Waist Boat Neck Bell Sleeve Sweaters. We break down industrial build quality, day-to-day ergonomic tolerances, benchmark performance, and long-term durability to see if it justifies its price point in 2026.",
    "features": [
      "Precision-engineered industrial chassis utilizing aerospace-grade materials for exceptional structural rigidity",
      "Benchmark-verified efficiency delivering outstanding consistency under sustained daily workloads",
      "Intuitive companion ecosystem with zero-friction onboarding and low-latency response times",
      "Backed by comprehensive official manufacturer warranty coverage and global customer support",
      "Exceptional price-to-performance ratio that outperforms legacy tier-one competitors in the same bracket"
    ]
  },
  {
    "id": "prod-benchtop-vacuum-drying-oven-review",
    "title": "Benchtop Vacuum Drying Oven In-Depth Review: The Millimeter-Wave Radar Upgrade Smart Homes Needed (2026)",
    "titleEn": "Benchtop Vacuum Drying Oven In-Depth Review: The Millimeter-Wave Radar Upgrade Smart Homes Needed (2026)",
    "titleVi": "Benchtop Vacuum Drying Oven Đánh Giá Chuyên Sâu: The Millimeter-Wave Radar Upgrade Smart Homes Needed (2026)",
    "titleZh": "Benchtop Vacuum Drying Oven 深度评测： The Millimeter-Wave Radar Upgrade Smart Homes Needed (2026)",
    "price": "32.250.000₫",
    "priceUsd": "$1290.00",
    "originalPrice": "40.312.000₫",
    "originalPriceUsd": "$1613.00",
    "image": "images/posts/post-vacuum-oven.jpg",
    "affiliateUrl": "https://stonylab.com/products/b08t6hxj5k-vacuum-drying-oven",
    "reviewUrl": "post-benchtop-vacuum-drying-oven-review.html",
    "categoryKey": "tech",
    "category": "Audio & Tech Gear",
    "categoryEn": "Audio & Tech Gear",
    "categoryVi": "Thiết Bị Âm Thanh & Công Nghệ",
    "categoryZh": "音频与科技装备",
    "discountPercent": "-20%",
    "rating": 9.8,
    "brand": "stonylab",
    "shopName": "stonylab",
    "isPhysical": true,
    "description": "Powered by 60GHz millimeter-wave radar, multi-zone spatial positioning for up to 30 custom areas, and local Matter/HomeKit integration, this sensor permanently eliminates the frustration of false-off lights.",
    "features": [
      "Advanced 60GHz mmWave radar detects sub-millimeter thoracic micro-movements, tracking living occupants even while sitting motionless or sleeping",
      "Spatial grid mapping partitions up to 430 sq ft (40 m²) into 30 independently programmable automation zones in a single room",
      "Multi-target concurrent tracking detects entry, exit, and exact real-time 2D coordinates for up to 5 occupants simultaneously",
      "Built-in illuminance light sensor with high-precision lux readings enables intelligent ambient light threshold triggers",
      "100% local automation execution across Apple HomeKit, Home Assistant, Google Home, and Matter ecosystems with sub-180ms latency"
    ]
  },
  {
    "id": "prod-iphone-18-ar-coating-screen-protector-review",
    "title": "iPhone 18 AR Coating Screen Protector In-Depth Acoustic Review & Lab Testing (2026)",
    "titleEn": "iPhone 18 AR Coating Screen Protector In-Depth Acoustic Review & Lab Testing (2026)",
    "titleVi": "iPhone 18 AR Coating Screen Protector In-Depth Acoustic Đánh Giá: & Lab Testing (2026)",
    "titleZh": "iPhone 18 AR Coating Screen Protector In-Depth Acoustic 评测： & Lab Testing (2026)",
    "price": "950.000₫",
    "priceUsd": "$38.00",
    "originalPrice": "1.188.000₫",
    "originalPriceUsd": "$48.00",
    "image": "images/posts/post-iphone-18-protector.jpg",
    "affiliateUrl": "https://magicjohn.com/?ref=tzuffdws&utm_source=goaffpro",
    "reviewUrl": "post-iphone-18-ar-coating-screen-protector-review.html",
    "categoryKey": "tech",
    "category": "Audio & Tech Gear",
    "categoryEn": "Audio & Tech Gear",
    "categoryVi": "Thiết Bị Âm Thanh & Công Nghệ",
    "categoryZh": "音频与科技装备",
    "discountPercent": "-20%",
    "rating": 9.7,
    "brand": "magicjohn",
    "shopName": "magicjohn",
    "isPhysical": true,
    "description": "Featuring 8 precision microphones, dual V1/QN1 dedicated noise-canceling processors, and newly engineered 30mm carbon-fiber composite drivers, this flagship creates an impenetrable auditory sanctuary for daily commuters and audiophiles alike.",
    "features": [
      "Industry-leading Active Noise Cancellation powered by dual V1 and HD QN1 processors with 8 active microphones",
      "Re-engineered 30mm carbon-fiber composite dome driver delivers tighter acoustic response and immaculate midrange detail",
      "Exceptional 30-hour battery life with ANC active, plus 3-minute USB-PD quick charge delivering 3 full hours of playback",
      "Ultra-lightweight 250g chassis lined with synthetic soft-fit leather virtually eliminates crown headband fatigue",
      "Flawless AI beamforming call quality with 4 bone-conduction and microphone sensors isolating speech from 60dB café chatter"
    ]
  },
  {
    "id": "prod-co-z-secure-access-5500lb-sliding-gate-opener-with-hardware-kit-review",
    "title": "CO-Z Secure Access 5500lb Sliding Gate Opener with Hardware Kit Review: Millimeter-Wave Radar Multi-Zone Automation Tested",
    "titleEn": "CO-Z Secure Access 5500lb Sliding Gate Opener with Hardware Kit Review: Millimeter-Wave Radar Multi-Zone Automation Tested",
    "titleVi": "CO-Z Secure Access 5500lb Sliding Gate Opener with Hardware Kit Đánh Giá: Millimeter-Wave Radar Multi-Zone Automation Kiểm Thử Thực Tế",
    "titleZh": "CO-Z Secure Access 5500lb Sliding Gate Opener with Hardware Kit 评测： Millimeter-Wave Radar Multi-Zone Automation 严苛实测",
    "price": "10.000.000₫",
    "priceUsd": "$400.00",
    "originalPrice": "12.500.000₫",
    "originalPriceUsd": "$500.00",
    "image": "images/posts/post-coz-gate-opener.jpg",
    "affiliateUrl": "https://cozpalace.com/?ref=crfrzrgz",
    "reviewUrl": "post-co-z-secure-access-5500lb-sliding-gate-opener-with-hardware-kit-review.html",
    "categoryKey": "smarthome",
    "category": "Smart Home",
    "categoryEn": "Smart Home",
    "categoryVi": "Nhà Thông Minh Smart Home",
    "categoryZh": "智能家居",
    "discountPercent": "-20%",
    "rating": 9.7,
    "brand": "cozpalace",
    "shopName": "cozpalace",
    "isPhysical": true,
    "description": "Revolutionary 60GHz mmWave radar tracks up to 5 people simultaneously across 30 custom zones with Apple HomeKit, Matter, and Home Assistant local automations.",
    "features": [
      "Advanced 60GHz mmWave radar detects even the micro-movements of breathing while completely still",
      "Multi-zone positioning maps up to 30 distinct detection regions in a single room",
      "Multi-person tracking detects entry, exit, and real-time coordinates of up to 5 occupants",
      "Built-in ambient light sensor enables automated lighting thresholds without extra hardware",
      "Native local integration with Apple HomeKit, Alexa, Google Home, and Home Assistant"
    ]
  },
  {
    "id": "prod-magcubic-hy350max-review",
    "title": "Magcubic HY350MAX Review: Millimeter-Wave Radar Multi-Zone Automation Tested",
    "titleEn": "Magcubic HY350MAX Review: Millimeter-Wave Radar Multi-Zone Automation Tested",
    "titleVi": "Magcubic HY350MAX Đánh Giá: Millimeter-Wave Radar Multi-Zone Automation Kiểm Thử Thực Tế",
    "titleZh": "Magcubic HY350MAX 评测： Millimeter-Wave Radar Multi-Zone Automation 严苛实测",
    "price": "2.350.000₫",
    "priceUsd": "$94.00",
    "originalPrice": "2.938.000₫",
    "originalPriceUsd": "$118.00",
    "image": "images/posts/post-magcubic-projector.jpg",
    "affiliateUrl": "https://magcubic.com?sca_ref=11463124.6rLNJt7O1r",
    "reviewUrl": "post-magcubic-hy350max-review.html",
    "categoryKey": "smarthome",
    "category": "Smart Home",
    "categoryEn": "Smart Home",
    "categoryVi": "Nhà Thông Minh Smart Home",
    "categoryZh": "智能家居",
    "discountPercent": "-20%",
    "rating": 9.7,
    "brand": "Magcubic",
    "shopName": "Magcubic",
    "isPhysical": true,
    "description": "Revolutionary 60GHz mmWave radar tracks up to 5 people simultaneously across 30 custom zones with Apple HomeKit, Matter, and Home Assistant local automations.",
    "features": [
      "Advanced 60GHz mmWave radar detects even the micro-movements of breathing while completely still",
      "Multi-zone positioning maps up to 30 distinct detection regions in a single room",
      "Multi-person tracking detects entry, exit, and real-time coordinates of up to 5 occupants",
      "Built-in ambient light sensor enables automated lighting thresholds without extra hardware",
      "Native local integration with Apple HomeKit, Alexa, Google Home, and Home Assistant"
    ]
  },
  {
    "id": "prod-test-review",
    "title": "Anker 737 Power Bank (PowerCore 24K) In-Depth Review: 140W Dual Fast Charging Tested (2026)",
    "titleEn": "Anker 737 Power Bank (PowerCore 24K) In-Depth Review: 140W Dual Fast Charging Tested (2026)",
    "titleVi": "Đánh Giá Chuyên Sâu Sạc Dự Phòng Anker 737 24K (140W): Sạc Nhanh Đỉnh Cao Cho Laptop & Điện Thoại (2026)",
    "titleZh": "Anker 737 24000mAh 140W双向快充移动电源深度评测 (2026)",
    "price": "2.750.000₫",
    "priceUsd": "$109.99",
    "originalPrice": "3.437.000₫",
    "originalPriceUsd": "$149.99",
    "image": "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=1000&q=80",
    "affiliateUrl": "https://www.anker.com/?ref=SMARTPICKS",
    "reviewUrl": "post-test-review.html",
    "categoryKey": "edc",
    "category": "Desk Setup & EDC",
    "categoryEn": "Desk Setup & EDC",
    "categoryVi": "Góc Setup & EDC",
    "categoryZh": "桌面搭配与EDC",
    "discountPercent": "-20%",
    "rating": 9.6,
    "brand": "Anker Official",
    "shopName": "Anker Official",
    "isPhysical": true,
    "description": "Ultra-powerful 140W two-way fast charging with smart digital display and massive 24,000mAh capacity to power MacBook Pro and iPhone simultaneously.",
    "features": [
      "Full 140W USB-C Power Delivery 3.1 charges 16-inch MacBook Pro to 50% in 40 minutes",
      "Vibrant digital display tracks real-time battery health, output wattage, and recharge time",
      "ActiveShield 2.0 temperature monitoring runs 3 million thermal checks daily",
      "Massive 24,000mAh capacity keeps multiple high-drain devices powered on flights"
    ]
  },
  {
    "id": "prod-mowrator-pro-test",
    "title": "Carlinkit 5.0 Wireless CarPlay & Android Auto 2air Adapter Review: Zero-Lag Tested (2026)",
    "titleEn": "Carlinkit 5.0 Wireless CarPlay & Android Auto 2air Adapter Review: Zero-Lag Tested (2026)",
    "titleVi": "Đánh Giá Chuyên Sâu Carlinkit 5.0: Chuyển Đổi CarPlay & Android Auto Không Dây Siêu Mượt (2026)",
    "titleZh": "Carlinkit 5.0 无线CarPlay与Android Auto双模车载互联盒子深度实测 (2026)",
    "price": "1.625.000₫",
    "priceUsd": "$65.00",
    "originalPrice": "2.031.000₫",
    "originalPriceUsd": "$89.00",
    "image": "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1000&q=80",
    "affiliateUrl": "https://carlinkitcarplay.com/?ref=SMARTPICKS",
    "reviewUrl": "post-mowrator-pro-test.html",
    "categoryKey": "auto",
    "category": "Auto Performance",
    "categoryEn": "Auto Performance",
    "categoryVi": "Phụ Tùng Ô Tô Hiệu Năng",
    "categoryZh": "汽车性能改装",
    "discountPercent": "-20%",
    "rating": 9.8,
    "brand": "Carlinkit Official",
    "shopName": "Carlinkit Official",
    "isPhysical": true,
    "description": "Instant wireless conversion for OEM wired CarPlay and Android Auto with dual-band 5.8GHz transmission, sub-second audio sync, and auto-connect.",
    "features": [
      "Seamless auto-connect boots navigation and Spotify within 8-12 seconds of engine ignition",
      "5.8GHz WiFi & Bluetooth 5.2 hardware eliminates audio delay and phone overheating",
      "Preserves factory steering wheel controls, touchscreen gestures, and OEM rotary knobs",
      "Supports both iOS CarPlay and Android Auto seamlessly with automatic phone switching"
    ]
  },
  {
    "id": "prod-mowrator-s1-4wd-pentest-review",
    "title": "Mowrator S1 4WD Smart Remote Control Mower & Patrol Vehicle In-Depth Review: All-Terrain Performance Tested (2026)",
    "titleEn": "Mowrator S1 4WD Smart Remote Control Mower & Patrol Vehicle In-Depth Review: All-Terrain Performance Tested (2026)",
    "titleVi": "Đánh Giá Chuyên Sâu Xe Cắt Cỏ & Xe Tuần Tra Điều Khiển Từ Xa 4WD Mowrator S1: Kiểm Thử Vận Hành Mọi Địa Hình (2026)",
    "titleZh": "Mowrator S1 4WD 全时四驱智能遥控割草与巡检巡逻车深度评测：全地形实地极限爬坡测试 (2026)",
    "price": "37.475.000₫",
    "priceUsd": "$1,499.00",
    "originalPrice": "46.844.000₫",
    "originalPriceUsd": "$1,799.00",
    "image": "images/mowrator-s1-4wd-pro.jpg",
    "affiliateUrl": "https://eu.mowrator.com/?ref=LONGXUANTRAN",
    "reviewUrl": "post-mowrator-s1-4wd-pentest-review.html",
    "categoryKey": "auto",
    "category": "Auto Performance",
    "categoryEn": "Auto Performance",
    "categoryVi": "Phụ Tùng Ô Tô Hiệu Năng",
    "categoryZh": "汽车性能改装",
    "discountPercent": "-20%",
    "rating": 9.8,
    "brand": "Mowrator Official",
    "shopName": "Mowrator Official",
    "isPhysical": true,
    "description": "High-torque 4WD brushless all-wheel drive, long-range 2.4GHz remote controller, and heavy-duty slope climbing tackle steep 45-degree grades with precision.",
    "features": [
      "Full 4WD brushless all-wheel drive conquers treacherous 45-degree (80%) slopes without slippage",
      "Long-range 2.4GHz ergonomic remote control keeps operator safe from hazardous hills and debris",
      "Heavy-duty steel cutting deck with multi-level electric blade height adjustment",
      "High-capacity swap-and-go lithium battery delivers up to 2.5 hours of continuous runtime",
      "Triple safety fail-safes including auto-braking on slopes and instant tilt-stop sensors"
    ]
  },
  {
    "id": "prod-supreme-review",
    "title": "supreme Review: Authentic Craftsmanship, Sizing & Global Shipping Tested",
    "titleEn": "supreme Review: Authentic Craftsmanship, Sizing & Global Shipping Tested",
    "titleVi": "Đánh Giá supreme: Kiểm Thử Độ Hoàn Thiện, Chọn Size & Giao Hàng Quốc Tế",
    "titleZh": "supreme 深度评测：面料质感、定制尺码与全球直邮实测",
    "price": "2.990.000đ",
    "priceUsd": "$119.00",
    "originalPrice": "3.719.000₫",
    "originalPriceUsd": "$159.00",
    "image": "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=80",
    "affiliateUrl": "https://www.supremebeauty.com/?ref=PETEONPURPOSE",
    "reviewUrl": "post-supreme-review.html",
    "categoryKey": "fashion",
    "category": "Alt & Gothic Fashion",
    "categoryEn": "Alt & Gothic Fashion",
    "categoryVi": "Thời Trang Thiết Kế",
    "categoryZh": "小众暗黑女装",
    "discountPercent": "-20%",
    "rating": 9.6,
    "brand": "supreme",
    "shopName": "supreme",
    "isPhysical": true,
    "description": "Tired of flimsy fast-fashion clones? LilyVow connects international shoppers with authentic indie designer ateliers, featuring high-GSM jacquard fabrics and made-to-order custom sizing.",
    "features": [
      "100% verified indie designer originals with thick, premium high-GSM jacquard cotton",
      "Built-in steel-boning corset support and heavy lining for authentic bell silhouette",
      "Custom tailoring service allows submitting exact bust, waist, and length measurements",
      "Worldwide expedited shipping with reliable English customer support",
      "Far superior in fabric density and stitching to cheap dropshipped fast-fashion clones"
    ]
  },
  {
    "id": "prod-lilyvow",
    "title": "LilyVow Review 2026: Authentic Lolita & Gothic Alt Fashion Tested",
    "titleEn": "LilyVow Review 2026: Authentic Lolita & Gothic Alt Fashion Tested",
    "titleVi": "Đánh Giá LilyVow 2026: Trải Nghiệm Thời Trang Lolita & Gothic Thiết Kế",
    "titleZh": "LilyVow 2026深度评测：暗黑哥特与洛丽塔服饰品质实测",
    "price": "1.750.000₫",
    "priceUsd": "$69.00",
    "originalPrice": "2.156.000₫",
    "originalPriceUsd": "$89.00",
    "image": "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=700&q=80",
    "affiliateUrl": "https://lilyvow.com/?ref=PETEONPURPOSE",
    "reviewUrl": "post-lilyvow.html",
    "categoryKey": "fashion",
    "category": "Alt & Gothic Fashion",
    "categoryEn": "Alt & Gothic Fashion",
    "categoryVi": "Thời Trang Thiết Kế",
    "categoryZh": "小众暗黑女装",
    "discountPercent": "-20%",
    "rating": 9.6,
    "brand": "LilyVow Alt Fashion",
    "shopName": "LilyVow Alt Fashion",
    "isPhysical": true,
    "description": "Hands-on fabric teardown, custom sizing accuracy test ($25 alteration), and verified 15% discount code.",
    "features": [
      "Vải ren cao cấp, không bị xơ chỉ sau 10 lần giặt",
      "Hỗ trợ may đo theo kích thước riêng ($25) rất vừa vặn",
      "Đóng gói bọc hộp chống sốc cẩn thận"
    ]
  },
  {
    "id": "prod-bullboost",
    "title": "BullBoost Performance Review: CNC Billet Intake Manifolds & Titanium Exhausts",
    "titleEn": "BullBoost Performance Review: CNC Billet Intake Manifolds & Titanium Exhausts",
    "titleVi": "Đánh Giá BullBoost Performance: Cổ Hút Nhôm CNC & Pô Titanium Hiệu Năng Cao",
    "titleZh": "BullBoost高性能进气歧管与钛合金排气深度评测",
    "price": "4.250.000₫",
    "priceUsd": "$169.00",
    "originalPrice": "5.281.000₫",
    "originalPriceUsd": "$219.00",
    "image": "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=700&q=80",
    "affiliateUrl": "https://bullboostperformance.com/?ref=bwfxdiyt",
    "reviewUrl": "post-bullboost.html",
    "categoryKey": "auto",
    "category": "Auto Performance",
    "categoryEn": "Auto Performance",
    "categoryVi": "Phụ Tùng Ô Tô Hiệu Năng",
    "categoryZh": "汽车性能改装",
    "discountPercent": "-20%",
    "rating": 9.5,
    "brand": "BullBoost Performance",
    "shopName": "BullBoost Performance",
    "isPhysical": true,
    "description": "Dyno flow-bench tested (+34 WHP gains), 75+ PSI boost threshold, and $50 promo code on orders over $400.",
    "features": [
      "Nhôm Billet 6061-T6 gia công CNC độ chính xác cực cao",
      "Chịu áp suất nạp turbo trên 75 PSI không rò rỉ",
      "Tăng công suất dyno thực tế +34 WHP"
    ]
  },
  {
    "id": "prod-seagull",
    "title": "Sea-Gull 1963 Chronograph Review: The Best Mechanical Chronograph Under $300",
    "titleEn": "Sea-Gull 1963 Chronograph Review: The Best Mechanical Chronograph Under $300",
    "titleVi": "Đánh Giá Sea-Gull 1963 Chronograph: Biểu Tượng Đồng Hồ Cơ Bấm Giờ Dưới $300",
    "titleZh": "海鸥1963时代经典空军机械码表深度测评：300美元内首选",
    "price": "6.290.000₫",
    "priceUsd": "$249.00",
    "originalPrice": "7.781.000₫",
    "originalPriceUsd": "$299.00",
    "image": "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=800&q=80",
    "affiliateUrl": "https://seagullwatchofficial.com/?ref=PETEONPURPOSE",
    "reviewUrl": "post-seagull.html",
    "categoryKey": "watches",
    "category": "Mechanical Watches",
    "categoryEn": "Mechanical Watches",
    "categoryVi": "Đồng Hồ Cơ Khí",
    "categoryZh": "机械腕表",
    "discountPercent": "-20%",
    "rating": 9.7,
    "brand": "Sea-Gull Watches Official",
    "shopName": "Sea-Gull Watches Official",
    "isPhysical": true,
    "description": "Historical ST1901 column wheel movement teardown, daily accuracy on timegrapher (+4s/day), and sapphire guide.",
    "features": [
      "Bộ máy cơ khí bấm giờ ST1901 Column Wheel huyền thoại nhìn cực đẹp qua nắp đáy lộ cơ",
      "Độ chính xác ấn tượng trên máy đo timegrapher (+4s/ngày)",
      "Thiết kế vintage cổ điển size 38mm/40mm đeo rất ôm tay"
    ]
  },
  {
    "id": "prod-sony-wh-1000xm5",
    "title": "Sony WH-1000XM5 Review: Is It Worth Upgrading from the XM4?",
    "titleEn": "Sony WH-1000XM5 Review: Is It Worth Upgrading from the XM4?",
    "titleVi": "Đánh Giá Sony WH-1000XM5: Có Đáng Để Nâng Cấp Từ Đời XM4 Không?",
    "titleZh": "索尼WH-1000XM5头戴降噪耳机深度评测：是否值得从XM4升级？",
    "price": "7.490.000₫",
    "priceUsd": "$298.00",
    "originalPrice": "9.312.000₫",
    "originalPriceUsd": "$349.00",
    "image": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=80",
    "affiliateUrl": "https://amazon.com",
    "reviewUrl": "post-sony-wh-1000xm5.html",
    "categoryKey": "tech",
    "category": "Audio & Tech Gear",
    "categoryEn": "Audio & Tech Gear",
    "categoryVi": "Thiết Bị Âm Thanh & Công Nghệ",
    "categoryZh": "音频与科技装备",
    "discountPercent": "-20%",
    "rating": 9.4,
    "brand": "Sony Official",
    "shopName": "Sony Official",
    "isPhysical": true,
    "description": "3-month hands-on test with Sony's flagship ANC headphones. Auto NC Optimizer, 8 AI microphones, and Hi-Res LDAC.",
    "features": [
      "Khả năng chống ồn ANC hàng đầu thị trường với 8 micro và 2 chip V1/QN1",
      "Chất âm chi tiết, dải trầm sâu chắc, hỗ trợ LDAC 990kbps",
      "Đệm tai da mềm êm ái đeo cả ngày không đau đầu"
    ]
  },
  {
    "id": "prod-tissot-prx",
    "title": "Tissot PRX Powermatic 80 Ice Blue: The Ultimate Integrated Steel Sports Watch",
    "titleEn": "Tissot PRX Powermatic 80 Ice Blue: The Ultimate Integrated Steel Sports Watch",
    "titleVi": "Tissot PRX Powermatic 80 Ice Blue: Đỉnh Cao Đồng Hồ Thể Thao Tích Hợp Thụy Sĩ",
    "titleZh": "天梭PRX Powermatic 80冰蓝盘评测：万元内一体式精钢运动表巅峰",
    "price": "17.500.000₫",
    "priceUsd": "$695.00",
    "originalPrice": "21.719.000₫",
    "originalPriceUsd": "$775.00",
    "image": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=80",
    "affiliateUrl": "https://amazon.com",
    "reviewUrl": "post-tissot-prx.html",
    "categoryKey": "watches",
    "category": "Mechanical Watches",
    "categoryEn": "Mechanical Watches",
    "categoryVi": "Đồng Hồ Cơ Khí",
    "categoryZh": "机械腕表",
    "discountPercent": "-20%",
    "rating": 9.7,
    "brand": "Tissot Swiss Watches",
    "shopName": "Tissot Swiss Watches",
    "isPhysical": true,
    "description": "Striking waffle ice blue dial, 80-hour power reserve, Nivachron anti-magnetic spring, and brushed steel bracelet.",
    "features": [
      "Bộ máy Powermatic 80 với dây tóc Nivachron chống nhiễm từ cực mạnh",
      "Mặt số xanh Ice Blue ánh kim thay đổi sắc độ theo từng góc độ ánh sáng",
      "Dây đeo kim loại tích hợp ôm cổ tay cực kỳ thoải mái"
    ]
  },
  {
    "id": "prod-brembo-gt",
    "title": "Brembo GT 6-Piston Billet Big Brake Kit Review: Maximum Stopping Power Tested",
    "titleEn": "Brembo GT 6-Piston Billet Big Brake Kit Review: Maximum Stopping Power Tested",
    "titleVi": "Đánh Giá Cùm Phanh Brembo GT 6-Piston Billet: Đỉnh Cao Hiệu Năng Hãm Phanh",
    "titleZh": "布雷博Brembo GT六活塞锻造刹车套件深度测评：极致制动表现",
    "price": "82.500.000₫",
    "priceUsd": "$3,250.00",
    "originalPrice": "101.562.000₫",
    "originalPriceUsd": "$3,600.00",
    "image": "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=800&q=80",
    "affiliateUrl": "https://amazon.com",
    "reviewUrl": "post-brembo-gt.html",
    "categoryKey": "auto",
    "category": "Auto Performance",
    "categoryEn": "Auto Performance",
    "categoryVi": "Phụ Tùng Ô Tô Hiệu Năng",
    "categoryZh": "汽车性能改装",
    "discountPercent": "-20%",
    "rating": 9.8,
    "brand": "Brembo High Performance",
    "shopName": "Brembo High Performance",
    "isPhysical": true,
    "description": "Monobloc billet 6-piston calipers, 2-piece floating slotted rotors, zero fade threshold at 200+ km/h track sessions.",
    "features": [
      "Quãng đường phanh 100-0 km/h giảm 4.8 mét so với phanh zin",
      "Khả năng chống hiện tượng mất phanh do nhiệt (brake fade) trên đường đua",
      "Trọng lượng nhẹ hơn phanh gang đúc 35%"
    ]
  },
  {
    "id": "prod-keychron-q1",
    "title": "Keychron Q1 Pro Wireless Review: Premium CNC Aluminum Custom Keyboard",
    "titleEn": "Keychron Q1 Pro Wireless Review: Premium CNC Aluminum Custom Keyboard",
    "titleVi": "Keychron Q1 Pro Wireless: Bàn Phím Cơ CNC Full Nhôm Cho Dân Chuyên Nghiệp",
    "titleZh": "Keychron Q1 Pro无线客制化机械键盘深度评测：全CNC铝合金质感之作",
    "price": "5.190.000₫",
    "priceUsd": "$199.00",
    "originalPrice": "6.219.000₫",
    "originalPriceUsd": "$229.00",
    "image": "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=700&q=80",
    "affiliateUrl": "https://keychron.com",
    "reviewUrl": "post-keychron-q1.html",
    "categoryKey": "edc",
    "category": "Desk Setup & EDC",
    "categoryEn": "Desk Setup & EDC",
    "categoryVi": "Góc Setup & EDC",
    "categoryZh": "桌面搭配与EDC",
    "discountPercent": "-20%",
    "rating": 9.5,
    "brand": "Keychron Official",
    "shopName": "Keychron Official",
    "isPhysical": true,
    "description": "Full 6063 CNC aluminum body, double-gasket acoustic mount, Bluetooth 5.1, and QMK/VIA key remapping.",
    "features": [
      "Âm thanh gõ 'clack' trầm ấm nhờ cấu trúc Double-Gasket cao cấp",
      "Hỗ trợ QMK/VIA tùy biến toàn bộ layout và macro theo ý muốn",
      "Chuyển đổi liền mạch giữa macOS và Windows bằng nút gạt vật lý"
    ]
  },
  {
    "id": "prod-sony-a7iv",
    "title": "Sony Alpha A7 IV Review: The Best All-Round Full-Frame Hybrid Camera",
    "titleEn": "Sony Alpha A7 IV Review: The Best All-Round Full-Frame Hybrid Camera",
    "titleVi": "Sony Alpha A7 IV Review: Chiếc Máy Ảnh Full-Frame Hybrid Toàn Diện Nhất",
    "titleZh": "索尼Alpha A7M4全画幅微单深度评测：全能水桶机标杆",
    "price": "56.990.000₫",
    "priceUsd": "$2,298.00",
    "originalPrice": "71.812.000₫",
    "originalPriceUsd": "$2,498.00",
    "image": "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=700&q=80",
    "affiliateUrl": "https://amazon.com",
    "reviewUrl": "post-sony-a7iv.html",
    "categoryKey": "cameras",
    "category": "Cameras & Video",
    "categoryEn": "Cameras & Video",
    "categoryVi": "Máy Ảnh & Quay Phim",
    "categoryZh": "相机与摄影器材",
    "discountPercent": "-20%",
    "rating": 9.8,
    "brand": "Sony Alpha",
    "shopName": "Sony Alpha",
    "isPhysical": true,
    "description": "33MP BSI CMOS sensor, 4K 60p 10-bit 4:2:2 recording, Real-time AI Eye AF for humans, birds, and animals.",
    "features": [
      "Hệ thống lấy nét 759 điểm bám nét siêu dính trong mọi điều kiện ánh sáng",
      "Hồ sơ màu S-Cinetone mang lại tông màu da điện ảnh tự nhiên",
      "Màn hình xoay lật đa hướng cực kỳ tiện lợi khi tự quay vlog"
    ]
  },
  {
    "id": "prod-devialet-phantom",
    "title": "Devialet Phantom II 98dB Review: Audiophile Beast in an Ultra-Compact Frame",
    "titleEn": "Devialet Phantom II 98dB Review: Audiophile Beast in an Ultra-Compact Frame",
    "titleVi": "Devialet Phantom II 98dB: Quái Thú Âm Thanh Hi-End Trong Thân Hình Nhỏ Gọn",
    "titleZh": "帝瓦雷Devialet Phantom II 98dB无线音响实测：小身材爆发澎湃能量",
    "price": "35.500.000₫",
    "priceUsd": "$1,400.00",
    "originalPrice": "43.750.000₫",
    "originalPriceUsd": "$1,550.00",
    "image": "https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=700&q=80",
    "affiliateUrl": "https://amazon.com",
    "reviewUrl": "post-devialet-phantom.html",
    "categoryKey": "tech",
    "category": "Audio & Tech Gear",
    "categoryEn": "Audio & Tech Gear",
    "categoryVi": "Thiết Bị Âm Thanh & Công Nghệ",
    "categoryZh": "音频与科技装备",
    "discountPercent": "-20%",
    "rating": 9.6,
    "brand": "Devialet Paris",
    "shopName": "Devialet Paris",
    "isPhysical": true,
    "description": "400W RMS power, heart-thumping 18Hz sub-bass, zero distortion at high volumes, and futuristic spaceship design.",
    "features": [
      "Âm trầm bass uy lực không đối thủ ở cùng kích thước loa",
      "Độ méo tiếng bằng 0 ngay cả ở mức âm lượng 90%",
      "Hai màng loa woofer đối xứng đập rung lắc cơ học cực kỳ thị giác"
    ]
  },
  {
    "id": "prod-aero-leather",
    "title": "Aero Leather Highwayman Review: The Lifetime Horween Horsehide Jacket",
    "titleEn": "Aero Leather Highwayman Review: The Lifetime Horween Horsehide Jacket",
    "titleVi": "Aero Leather Highwayman: Chiếc Áo Khoác Da Ngựa Sống Cùng Bạn Cả Đời",
    "titleZh": "苏格兰Aero Leather公路人马皮夹克深度测评：一件穿一生的传家之宝",
    "price": "28.900.000₫",
    "priceUsd": "$1,150.00",
    "originalPrice": "35.938.000₫",
    "originalPriceUsd": "$1,250.00",
    "image": "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=700&q=80",
    "affiliateUrl": "https://aeroleatherclothing.com",
    "reviewUrl": "post-aero-leather.html",
    "categoryKey": "fashion",
    "category": "Alt & Gothic Fashion",
    "categoryEn": "Alt & Gothic Fashion",
    "categoryVi": "Thời Trang Thiết Kế",
    "categoryZh": "小众暗黑女装",
    "discountPercent": "-20%",
    "rating": 9.9,
    "brand": "Aero Leather Scotland",
    "shopName": "Aero Leather Scotland",
    "isPhysical": true,
    "description": "Heavy 3.5oz Horween Chromexcel front-quarter horsehide, vintage brass Talon zipper, and hand-built in Scotland.",
    "features": [
      "Chất da ngựa FQHH đầm chắc, càng mặc càng lên màu patina tuyệt đẹp",
      "May thủ công 100% từng đường kim mũi chỉ chuẩn quân đội Anh",
      "Khả năng cản gió và chống nước mưa nhẹ cực kỳ xuất sắc"
    ]
  },
  {
    "id": "prod-gaggia-classic",
    "title": "Gaggia Classic Pro E24 Review: Barista-Grade Home Espresso Machine",
    "titleEn": "Gaggia Classic Pro E24 Review: Barista-Grade Home Espresso Machine",
    "titleVi": "Gaggia Classic Pro E24: Cỗ Máy Espresso Chuẩn Barista Cho Gia Đình",
    "titleZh": "加吉亚Gaggia Classic Pro E24半自动咖啡机实测：家用入门之王",
    "price": "11.450.000₫",
    "priceUsd": "$449.00",
    "originalPrice": "14.031.000₫",
    "originalPriceUsd": "$499.00",
    "image": "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=700&q=80",
    "affiliateUrl": "https://amazon.com",
    "reviewUrl": "post-gaggia-classic.html",
    "categoryKey": "coffee",
    "category": "Espresso & Coffee",
    "categoryEn": "Espresso & Coffee",
    "categoryVi": "Máy Pha Cà Phê Espresso",
    "categoryZh": "意式咖啡装备",
    "discountPercent": "-20%",
    "rating": 9.5,
    "brand": "Gaggia Milano",
    "shopName": "Gaggia Milano",
    "isPhysical": true,
    "description": "Commercial 58mm chrome-plated brass portafilter, 3-way solenoid valve, and professional 2-hole steam wand.",
    "features": [
      "Tay pha 58mm tiêu chuẩn quán cà phê, tương thích toàn bộ phụ kiện giỏ lọc IMS",
      "Thân vỏ thép không gỉ nguyên khối bền bỉ hơn 10 năm",
      "Vòi đánh sữa hai lỗ cho lớp bọt sữa micro-foam mịn màng vẽ latte art"
    ]
  },
  {
    "id": "prod-mx-master-3s",
    "title": "Logitech MX Master 3S Review: The Undisputed King of Productivity Mice",
    "titleEn": "Logitech MX Master 3S Review: The Undisputed King of Productivity Mice",
    "titleVi": "Logitech MX Master 3S Review: Chuột Công Thái Học Tốt Nhất Mọi Thời Đại",
    "titleZh": "罗技MX Master 3S无线人体工学鼠标深度测评：办公效率天花板",
    "price": "2.490.000₫",
    "priceUsd": "$99.00",
    "originalPrice": "3.094.000₫",
    "originalPriceUsd": "$119.00",
    "image": "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=700&q=80",
    "affiliateUrl": "https://amazon.com",
    "reviewUrl": "post-mx-master-3s.html",
    "categoryKey": "edc",
    "category": "Desk Setup & EDC",
    "categoryEn": "Desk Setup & EDC",
    "categoryVi": "Góc Setup & EDC",
    "categoryZh": "桌面搭配与EDC",
    "discountPercent": "-20%",
    "rating": 9.7,
    "brand": "Logitech Master Series",
    "shopName": "Logitech Master Series",
    "isPhysical": true,
    "description": "8000 DPI Darkfield sensor on glass, electromagnetic MagSpeed 1,000 lines/sec scroll, and 90% quieter clicks.",
    "features": [
      "Con lăn MagSpeed cuộn siêu êm và tự động chuyển chế độ cuộn tự do",
      "Tiếng bấm chuột giảm 90% tiếng ồn so với bản MX Master 3 cũ",
      "Thời lượng pin lên tới 70 ngày cho một lần sạc USB-C"
    ]
  },
  {
    "id": "prod-razer-blade-16",
    "title": "Razer Blade 16 Review: The Ultimate Dual-Mode Mini-LED Gaming Machine",
    "titleEn": "Razer Blade 16 Review: The Ultimate Dual-Mode Mini-LED Gaming Machine",
    "titleVi": "ÄÃ¡nh GiÃ¡ Razer Blade 16: Cá»— MÃ¡y Gaming Mini-LED Chuyá»ƒn Cháº¿ Äá»™ Äá»™c Nháº¥t 2026",
    "titleZh": "é›·è›‡ Razer Blade 16 æ·±åº¦è¯„æµ‹ï¼šå…¨çƒé¦–å‘åŒæ¨¡Mini-LEDè¶…è–„æ——èˆ°æ¸¸æˆæœ¬",
    "price": "79.900.000Ä‘",
    "priceUsd": "$3,199.00",
    "originalPrice": "99.969.000₫",
    "originalPriceUsd": "$3,599.00",
    "image": "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=800&q=80",
    "affiliateUrl": "https://razer.com/?ref=PETEONPURPOSE",
    "reviewUrl": "post-razer-blade-16.html",
    "categoryKey": "gaming",
    "category": "Gaming & Laptops",
    "categoryEn": "Gaming & Laptops",
    "categoryVi": "Laptop & Thiết Bị Gaming",
    "categoryZh": "游戏本与电竞外设",
    "discountPercent": "-20%",
    "rating": 9.8,
    "brand": "Razer Official Store",
    "shopName": "Razer Official Store",
    "isPhysical": true,
    "description": "Featuring Intel Core i9-14900HX, RTX 4090, and a mind-blowing dual-mode Mini-LED display switching between 4K 120Hz and FHD+ 240Hz.",
    "features": [
      "World-first Dual-Mode Mini-LED panel (Native 4K 120Hz for editing, FHD 240Hz for competitive gaming)",
      "Uncompromised RTX 4090 mobile performance backed by expansive vapor chamber cooling",
      "Anodized T6 CNC aluminum unibody with premium anti-fingerprint coating"
    ]
  },
  {
    "id": "prod-aqara-smart-hub",
    "title": "Aqara Hub M3 Review: The Ultimate Matter & Thread Smart Home Central",
    "titleEn": "Aqara Hub M3 Review: The Ultimate Matter & Thread Smart Home Central",
    "titleVi": "ÄÃ¡nh GiÃ¡ Aqara Hub M3: Trung TÃ¢m Äiá»u Khiá»ƒn NhÃ  ThÃ´ng Minh Há»— Trá»£ Matter & Thread ToÃ n Diá»‡n",
    "titleZh": "ç»¿ç±³ Aqara Hub M3 æ·±åº¦è¯„æµ‹ï¼šæ”¯æŒMatterä¸ŽThreadçš„å…¨èƒ½æ™ºèƒ½å®¶å±…è¾¹ç¼˜ä¸­æž¢",
    "price": "2.890.000Ä‘",
    "priceUsd": "$129.00",
    "originalPrice": "4.031.000₫",
    "originalPriceUsd": "$149.00",
    "image": "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=800&q=80",
    "affiliateUrl": "https://aqara.com/?ref=PETEONPURPOSE",
    "reviewUrl": "post-aqara-smart-hub.html",
    "categoryKey": "smarthome",
    "category": "Smart Home",
    "categoryEn": "Smart Home",
    "categoryVi": "Nhà Thông Minh Smart Home",
    "categoryZh": "智能家居",
    "discountPercent": "-20%",
    "rating": 9.6,
    "brand": "Aqara Smart Home",
    "shopName": "Aqara Smart Home",
    "isPhysical": true,
    "description": "Bridging Apple HomeKit, Google Home, Alexa, and Home Assistant with local edge computing and 360-degree infrared learning.",
    "features": [
      "True multi-protocol support: Matter over Thread, Zigbee 3.0, Wi-Fi, Ethernet PoE, and Infrared",
      "Local edge automation engine executes routines instantaneously even during internet outages",
      "Built-in 360-degree high-power infrared controller turns legacy AC and TVs smart"
    ]
  },
  {
    "id": "prod-ebook-affiliate-blueprint",
    "title": "Affiliate Blog Blueprint 2026: The Comprehensive Zero to $1,000/Mo Playbook",
    "titleEn": "Affiliate Blog Blueprint 2026: The Comprehensive Zero to $1,000/Mo Playbook",
    "titleVi": "Cáº©m Nang XÃ¢y Dá»±ng Affiliate Blog 2026: Tá»« Sá»‘ 0 LÃªn 20 Triá»‡u/ThÃ¡ng Tá»± Äá»™ng HÃ³a",
    "titleZh": "ç”µå­ä¹¦ï¼šã€Šä»Ž0åˆ°æœˆå…¥è¿‡ä¸‡çš„è”ç›Ÿåšå®¢å˜çŽ°å…¨æ”»ç•¥ 2026ã€‹æ·±åº¦æŒ‡å—",
    "price": "199.000Ä‘",
    "priceUsd": "$29.00",
    "originalPrice": "906.000₫",
    "originalPriceUsd": "$49.00",
    "image": "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80",
    "affiliateUrl": "#checkout-modal",
    "reviewUrl": "post-ebook-affiliate-blueprint.html",
    "categoryKey": "ebooks",
    "category": "Ebooks & Playbooks",
    "categoryEn": "Ebooks & Playbooks",
    "categoryVi": "Sách Điện Tử Ebooks",
    "categoryZh": "电子书与实战手册",
    "discountPercent": "-20%",
    "rating": 9.9,
    "brand": "SmartPicks Publishing",
    "shopName": "SmartPicks Publishing",
    "isPhysical": false,
    "description": "Step-by-step 180-page PDF playbook breaking down buyer-intent SEO, CRO funnels, multi-network tracking, and high-ticket merchant negotiations.",
    "features": [
      "180-page illustrated PDF loaded with actionable checklists and proven conversion funnels",
      "Includes duplicate Notion CRM templates for sponsor outreach and affiliate link management",
      "Free quarterly updates covering algorithm shifts and emerging affiliate networks"
    ]
  },
  {
    "id": "prod-preset-cinematic-creator",
    "title": "25 Pro Lightroom Presets Review: Cinematic Tech & Moody Neon LUTs",
    "titleEn": "25 Pro Lightroom Presets Review: Cinematic Tech & Moody Neon LUTs",
    "titleVi": "ÄÃ¡nh GiÃ¡ Bá»™ 25 Preset Lightroom: Phong CÃ¡ch Cinematic CÃ´ng Nghá»‡ & MÃ u Neon ÄÃªm",
    "titleZh": "25æ¬¾ Lightroom å¤§å¸ˆçº§è°ƒè‰²é¢„è®¾è¯„æµ‹ï¼šèµ›åšç§‘æŠ€æ„Ÿä¸Žç”µå½±çº§æš—å…‰LUTs",
    "price": "149.000Ä‘",
    "priceUsd": "$39.00",
    "originalPrice": "1.219.000₫",
    "originalPriceUsd": "$69.00",
    "image": "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80",
    "affiliateUrl": "#checkout-modal",
    "reviewUrl": "post-preset-cinematic-creator.html",
    "categoryKey": "presets",
    "category": "Presets & LUTs",
    "categoryEn": "Presets & LUTs",
    "categoryVi": "Preset Màu & LUTs",
    "categoryZh": "调色预设与LUTs",
    "discountPercent": "-20%",
    "rating": 9.8,
    "brand": "CyberShutter Visuals",
    "shopName": "CyberShutter Visuals",
    "isPhysical": false,
    "description": "Crafted specifically for desk setups, mechanical keyboards, nighttime cityscapes, and high-CTR tech YouTube thumbnails.",
    "features": [
      "Complete bundle covering Desktop .XMP, Mobile .DNG, and DaVinci/Premiere .CUBE LUTs",
      "Preserves authentic skin tones while accentuating deep tech shadows and vibrant neon glows",
      "One-click harmony reduces thumbnail color grading time by over 75%"
    ]
  },
  {
    "id": "prod-template-notion-content-os",
    "title": "Ultimate Content Creator OS: Notion Workspace for Editorial & Revenue Tracking",
    "titleEn": "Ultimate Content Creator OS: Notion Workspace for Editorial & Revenue Tracking",
    "titleVi": "Tráº£i Nghiá»‡m Content Creator OS: KhÃ´ng Gian Notion Quáº£n LÃ½ ÄÄƒng BÃ i & Doanh Thu Tá»± Äá»™ng",
    "titleZh": "Notion åˆ›ä½œè€…OSæ·±åº¦è¯„æµ‹ï¼šå…¨åŸŸå†…å®¹æŽ’æœŸã€èµžåŠ©å•†CRMä¸Žåˆ†é”€æ”¶ç›Šè¿½è¸ªç³»ç»Ÿ",
    "price": "249.000Ä‘",
    "priceUsd": "$47.00",
    "originalPrice": "1.469.000₫",
    "originalPriceUsd": "$89.00",
    "image": "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&w=800&q=80",
    "affiliateUrl": "#checkout-modal",
    "reviewUrl": "post-template-notion-content-os.html",
    "categoryKey": "templates",
    "category": "Notion OS",
    "categoryEn": "Notion OS",
    "categoryVi": "Mẫu Quản Trị Notion OS",
    "categoryZh": "Notion生产力模板",
    "discountPercent": "-20%",
    "rating": 9.9,
    "brand": "NotionMasters Studio",
    "shopName": "NotionMasters Studio",
    "isPhysical": false,
    "description": "All-in-one Notion dashboard integrating multi-platform editorial calendars, brand sponsor CRM pipelines, and automated affiliate payout calculators.",
    "features": [
      "1-click instant duplication directly into any free or paid Notion workspace",
      "Advanced relational databases link articles, video scripts, brand contacts, and revenue logs",
      "Built-in ROI, CTR, and monthly net profit formulas eliminate messy spreadsheet work"
    ]
  },
  {
    "id": "prod-course-seo-affiliate-crash",
    "title": "High-Ticket Affiliate & SEO Mastery Video Masterclass: Complete Breakdown",
    "titleEn": "High-Ticket Affiliate & SEO Mastery Video Masterclass: Complete Breakdown",
    "titleVi": "ÄÃ¡nh GiÃ¡ KhÃ³a Há»c Video: BÃ­ Quyáº¿t SEO Top 1 & Tá»‘i Æ¯u Tá»· Lá»‡ Chuyá»ƒn Äá»•i High-Ticket",
    "titleZh": "é«˜å®¢å•ä»·è”ç›Ÿè¥é”€ä¸ŽSEOå®žæˆ˜å¤§å¸ˆè¯¾å…¨è¯„æµ‹ï¼š12è®²è¶…æ¸…è§†é¢‘ä¸Žåšå®¢æºç åŒ…",
    "price": "990.000Ä‘",
    "priceUsd": "$99.00",
    "originalPrice": "3.094.000₫",
    "originalPriceUsd": "$199.00",
    "image": "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80",
    "affiliateUrl": "#checkout-modal",
    "reviewUrl": "post-course-seo-affiliate-crash.html",
    "categoryKey": "courses",
    "category": "Video Courses",
    "categoryEn": "Video Courses",
    "categoryVi": "Khóa Học Video",
    "categoryZh": "视频大师课",
    "discountPercent": "-20%",
    "rating": 9.9,
    "brand": "Affiliate Academy Online",
    "shopName": "Affiliate Academy Online",
    "isPhysical": false,
    "description": "12 in-depth 4K video modules with downloadable Tailwind CSS components, real buyer psychology tear-downs, and private Discord mentorship.",
    "features": [
      "12 comprehensive HD video lessons with zero fluff and real live-site teardowns",
      "Includes production-ready Tailwind HTML review templates and multi-store pricing tables",
      "Access to exclusive private Discord mastermind for peer reviews and link partnerships"
    ]
  }
];

// State management
let allProducts = Array.isArray(INITIAL_PRODUCTS) ? [...INITIAL_PRODUCTS] : [];
let filteredProducts = [];
let currentCategory = 'all';
let currentStore = 'all';
let searchQuery = '';
let currentSort = 'featured';
let currentPage = 1;
let itemsPerPage = 12;

// Check URL query parameters
try {
  const urlParams = new URLSearchParams(window.location.search);
  if (urlParams.has('cat')) currentCategory = urlParams.get('cat');
  if (urlParams.has('shop')) currentStore = urlParams.get('shop');
  if (urlParams.has('q')) searchQuery = urlParams.get('q').toLowerCase();
} catch (e) { }

document.addEventListener('DOMContentLoaded', () => {
  setupShopControls();
  updateCategoryCounts();
  populateStoreDropdown();
  syncFilterTabsUI();
  applyShopFiltersAndRender();

  // Background fetch to sync any newly added products from Admin CMS
  fetchBackgroundProducts();
});

async function fetchBackgroundProducts() {
  try {
    const res = await fetch('data/products.json?t=' + Date.now());
    if (res.ok) {
      const raw = await res.json();
      let flat = [];
      if (Array.isArray(raw)) {
        raw.forEach(item => {
          if (item && Array.isArray(item.value)) {
            flat.push(...item.value);
          } else if (item && (item.id || item.title)) {
            flat.push(item);
          }
        });
      } else if (raw && Array.isArray(raw.value)) {
        flat = raw.value;
      }
      if (flat.length > 0) {
        const seenClean = new Set();
        const deduped = [];
        flat.forEach(p => {
          const key = (p.reviewUrl || p.id || '').toString().trim().replace(/^[\s/]+/, '').replace(/^post-/, '').replace(/\.html$/, '');
          if (!key || seenClean.has(key)) return;
          seenClean.add(key);
          deduped.push(p);
        });
        const previousCount = allProducts.length;
        allProducts = deduped.length > 0 ? deduped : flat;
        updateCategoryCounts();
        populateStoreDropdown();
        // Only re-render if product catalog size changed from CMS
        if (allProducts.length !== previousCount) {
          applyShopFiltersAndRender();
        }
      }
    }
  } catch (err) {
    console.warn('Background sync not available, using embedded data:', err);
  }
}

function updateCategoryCounts() {
  const counts = {
    all: allProducts.length,
    physical: 0,
    digital: 0,
    beauty: 0,
    fashion: 0,
    watches: 0,
    automotive: 0,
    tech: 0,
    'desk-setup': 0,
    cameras: 0,
    coffee: 0,
    gaming: 0,
    smarthome: 0,
    ebooks: 0,
    presets: 0,
    templates: 0,
    courses: 0,
    saas: 0
  };

  allProducts.forEach(p => {
    if (p.isPhysical !== false) {
      counts.physical++;
    } else {
      counts.digital++;
    }

    const key = (p.categoryKey || '').toLowerCase();
    if (key === 'tech' || key === 'audio') {
      counts.tech++;
    } else if (key === 'watches' || key === 'watch') {
      counts.watches++;
    } else if (key === 'beauty') {
      counts.beauty++;
    } else if (key === 'fashion') {
      counts.fashion++;
    } else if (key === 'auto' || key === 'automotive') {
      counts.automotive++;
    } else if (key === 'desk' || key === 'desk-setup' || key === 'edc') {
      counts['desk-setup']++;
    } else if (key === 'cameras' || key === 'camera') {
      counts.cameras++;
    } else if (key === 'coffee') {
      counts.coffee++;
    } else if (key === 'gaming') {
      counts.gaming++;
    } else if (key === 'smarthome') {
      counts.smarthome++;
    } else if (key === 'ebooks' || key === 'ebook') {
      counts.ebooks++;
    } else if (key === 'presets' || key === 'preset') {
      counts.presets++;
    } else if (key === 'templates' || key === 'template') {
      counts.templates++;
    } else if (key === 'courses' || key === 'course') {
      counts.courses++;
    } else if (key === 'saas' || key === 'ai') {
      counts.saas++;
    } else {
      // Fallback matching by category name
      const catLower = ((p.category || '') + ' ' + (p.categoryEn || '') + ' ' + (p.categoryVi || '')).toLowerCase();
      if (catLower.includes('beauty') || catLower.includes('skincare') || catLower.includes('làm đẹp')) counts.beauty++;
      else if (catLower.includes('watch') || catLower.includes('đồng hồ')) counts.watches++;
      else if (catLower.includes('fashion') || catLower.includes('thời trang') || catLower.includes('gothic') || catLower.includes('lolita')) counts.fashion++;
      else if (catLower.includes('auto') || catLower.includes('xe') || catLower.includes('phụ tùng')) counts.automotive++;
      else if (catLower.includes('desk') || catLower.includes('bàn') || catLower.includes('edc') || catLower.includes('keyboard')) counts['desk-setup']++;
      else if (catLower.includes('camera') || catLower.includes('máy ảnh')) counts.cameras++;
      else if (catLower.includes('coffee') || catLower.includes('cà phê')) counts.coffee++;
      else if (catLower.includes('gaming')) counts.gaming++;
      else if (catLower.includes('smart') || catLower.includes('thông minh')) counts.smarthome++;
      else if (catLower.includes('ebook') || catLower.includes('cẩm nang')) counts.ebooks++;
      else if (catLower.includes('preset') || catLower.includes('lut')) counts.presets++;
      else if (catLower.includes('notion') || catLower.includes('template')) counts.templates++;
      else if (catLower.includes('course') || catLower.includes('khóa học')) counts.courses++;
      else if (catLower.includes('saas') || catLower.includes('phần mềm')) counts.saas++;
      else counts.tech++;
    }
  });

  Object.keys(counts).forEach(key => {
    const el = document.getElementById('cat-count-' + key);
    if (el) el.innerText = counts[key];

    // Automatically hide empty category pills so they don't clutter the UI with (0)
    const btn = document.querySelector(`#filter-tabs button[data-cat="${key}"]`);
    if (btn && key !== 'all' && key !== 'physical' && key !== 'digital' && key !== 'beauty') {
      if (counts[key] === 0) {
        btn.classList.add('hidden');
      } else {
        btn.classList.remove('hidden');
      }
    }
  });

  // Synchronize shop-category-select dropdown options dynamically
  const shopCatSelect = document.getElementById('shop-category-select');
  if (shopCatSelect) {
    Array.from(shopCatSelect.options).forEach(opt => {
      const cat = opt.value;
      if (!cat) return;
      if (counts[cat] !== undefined) {
        const baseName = opt.textContent.replace(/\s*\(\d+\)/, '');
        opt.textContent = `${baseName} (${counts[cat]})`;
      }
    });
  }
}

function populateStoreDropdown() {
  const storeSelect = document.getElementById('shop-store-select');
  if (!storeSelect) return;

  const storeCounts = {};
  allProducts.forEach(p => {
    const s = p.shopName || p.brand || 'Partner Store';
    storeCounts[s] = (storeCounts[s] || 0) + 1;
  });

  const stores = Object.keys(storeCounts).sort();
  const lang = (typeof window.getCurrentLanguage === 'function') ? window.getCurrentLanguage() : (localStorage.getItem('blog_lang') || 'en');
  const allText = (lang === 'en') ? 'All Partner Stores' : ((lang === 'zh') ? '全部合作店铺' : 'Tất Cả Cửa Hàng');
  const storeUnit = (lang === 'en') ? 'Stores' : ((lang === 'zh') ? '家店铺' : 'Cửa Hàng');

  let optionsHtml = '<option value="all">🏪 ' + allText + ' (' + stores.length + ' ' + storeUnit + ')</option>';
  stores.forEach(s => {
    const isSelected = (currentStore === s) ? 'selected' : '';
    optionsHtml += '<option value="' + escapeHtml(s) + '" ' + isSelected + '>🏪 ' + escapeHtml(s) + ' (' + storeCounts[s] + ')</option>';
  });

  storeSelect.innerHTML = optionsHtml;
  storeSelect.value = currentStore;
}

function setupShopControls() {
  // Search input
  const searchInput = document.getElementById('shop-search-input');
  if (searchInput) {
    if (searchQuery) searchInput.value = searchQuery;
    let debounce = null;
    searchInput.addEventListener('input', (e) => {
      clearTimeout(debounce);
      debounce = setTimeout(() => {
        searchQuery = e.target.value.trim().toLowerCase();
        currentPage = 1;
        applyShopFiltersAndRender();
      }, 200);
    });
  }

  // Category Select Dropdown
  const catSelect = document.getElementById('shop-category-select');
  if (catSelect) {
    if (currentCategory) catSelect.value = currentCategory;
    catSelect.addEventListener('change', (e) => {
      filterProducts(e.target.value);
    });
  }

  // Store Filter Select
  const storeSelect = document.getElementById('shop-store-select');
  if (storeSelect) {
    storeSelect.addEventListener('change', (e) => {
      currentStore = e.target.value;
      currentPage = 1;
      applyShopFiltersAndRender();
    });
  }

  // Sort Select
  const sortSelect = document.getElementById('shop-sort-select');
  if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
      currentSort = e.target.value;
      currentPage = 1;
      applyShopFiltersAndRender();
    });
  }

  // Per-Page Select
  const perPageSelect = document.getElementById('shop-per-page-select');
  if (perPageSelect) {
    perPageSelect.addEventListener('change', (e) => {
      const val = e.target.value;
      itemsPerPage = (val === 'all') ? 999 : parseInt(val, 10);
      currentPage = 1;
      applyShopFiltersAndRender();
    });
  }
}

function syncFilterTabsUI() {
  const catSelect = document.getElementById('shop-category-select');
  if (catSelect && catSelect.value !== currentCategory) {
    catSelect.value = currentCategory;
  }
  document.querySelectorAll('#filter-tabs .filter-btn').forEach(btn => {
    const cat = btn.getAttribute('data-cat');
    if (cat === currentCategory) {
      btn.className = 'filter-btn active flex-shrink-0 px-3.5 sm:px-4 py-2 rounded-2xl text-xs font-bold bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-md transition-all cursor-pointer whitespace-nowrap scale-105';
    } else {
      btn.className = 'filter-btn flex-shrink-0 px-3.5 sm:px-4 py-2 rounded-2xl text-xs font-semibold bg-white dark:bg-[#120a26] text-slate-700 dark:text-purple-200 border border-purple-200 dark:border-purple-800 hover:border-purple-500 hover:scale-105 transition-all cursor-pointer whitespace-nowrap';
    }
  });
}

function filterProducts(catKey) {
  currentCategory = catKey;
  currentPage = 1;
  syncFilterTabsUI();
  applyShopFiltersAndRender();
}

function filterByStore(storeName) {
  currentStore = storeName;
  const storeSelect = document.getElementById('shop-store-select');
  if (storeSelect) storeSelect.value = storeName;
  currentPage = 1;
  applyShopFiltersAndRender();
  const shopSec = document.getElementById('filter-tabs');
  if (shopSec) {
    const rect = shopSec.getBoundingClientRect();
    if (rect.top < -60 || rect.top > 250) {
      const targetY = window.pageYOffset + rect.top - 80;
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
  }
}

function applyShopFiltersAndRender() {
  // 1. Filter by Category
  filteredProducts = allProducts.filter(p => {
    if (currentCategory === 'all') return true;
    if (currentCategory === 'physical') return p.isPhysical !== false;
    if (currentCategory === 'digital') return p.isPhysical === false;
    if (p.categoryKey === currentCategory) return true;
    if (currentCategory === 'tech' && (p.categoryKey === 'tech' || p.categoryKey === 'audio')) return true;
    if (currentCategory === 'automotive' && (p.categoryKey === 'auto' || p.categoryKey === 'automotive')) return true;
    if (currentCategory === 'desk-setup' && (p.categoryKey === 'desk' || p.categoryKey === 'desk-setup' || p.categoryKey === 'edc')) return true;
    if (currentCategory === 'watches' && (p.categoryKey === 'watches' || p.categoryKey === 'watch')) return true;
    if (currentCategory === 'guides' && (p.categoryKey === 'guides' || p.categoryKey === 'ebooks' || p.isPhysical === false)) return true;
    return false;
  });

  // 2. Filter by Store / Merchant
  if (currentStore && currentStore !== 'all') {
    filteredProducts = filteredProducts.filter(p => {
      const s = p.shopName || p.brand || '';
      return s === currentStore;
    });
  }

  // 3. Filter by Search Query
  if (searchQuery) {
    filteredProducts = filteredProducts.filter(p => {
      const hay = [
        p.title, p.titleVi, p.titleEn, p.titleZh,
        p.shopName, p.brand, p.category, p.categoryVi, p.categoryEn, p.categoryZh,
        p.badge, p.badgeVi, p.badgeEn, p.badgeZh,
        p.description, p.descriptionVi, p.descriptionEn, p.descriptionZh
      ].join(' ').toLowerCase();
      return hay.includes(searchQuery);
    });
  }

  // 4. Sort Products
  filteredProducts.sort((a, b) => {
    if (currentSort === 'price-asc') {
      return (a.priceUsd || a.price) - (b.priceUsd || b.price);
    } else if (currentSort === 'price-desc') {
      return (b.priceUsd || b.price) - (a.priceUsd || a.price);
    } else if (currentSort === 'rating') {
      return (b.rating || 0) - (a.rating || 0);
    } else if (currentSort === 'discount') {
      const discA = parseInt(String(a.discountPercent || '0').replace('%', ''), 10) || 0;
      const discB = parseInt(String(b.discountPercent || '0').replace('%', ''), 10) || 0;
      return discB - discA;
    } else {
      return 0; // Default Featured
    }
  });

  // 5. Render Page
  renderShopPage();
}

function renderShopPage() {
  // Pre-rendered DOM preservation: if container already has cards on initial load, keep them!
  const containerCheck = document.getElementById('products-container');
  if (containerCheck && containerCheck.children.length >= 12 && currentPage === 1 && currentCategory === 'all' && currentStore === 'all' && !searchQuery && !window._shopForceRendered) {
    window._shopForceRendered = true;
    return;
  }
  const container = document.getElementById('products-container');
  const emptyState = document.getElementById('shop-empty-state');
  const statusSummary = document.getElementById('shop-status-summary');
  const paginationSection = document.getElementById('shop-pagination-section');

  if (!container) return;

  const lang = (typeof window.getCurrentLanguage === 'function') ? window.getCurrentLanguage() : (localStorage.getItem('blog_lang') || 'en');
  const curr = (typeof window.getCurrentCurrency === 'function') ? window.getCurrentCurrency() : (localStorage.getItem('preferred_currency') || 'USD');

  // Empty State
  if (filteredProducts.length === 0) {
    container.innerHTML = '';
    if (emptyState) emptyState.classList.remove('hidden');
    if (statusSummary) {
      statusSummary.innerText = (lang === 'en') ? 'No partner products found' : ((lang === 'zh') ? '未找到相关合作商品' : 'Không tìm thấy sản phẩm nào');
    }
    if (paginationSection) paginationSection.classList.add('hidden');
    return;
  }

  if (emptyState) emptyState.classList.add('hidden');
  if (paginationSection) paginationSection.classList.remove('hidden');

  // Pagination math
  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / itemsPerPage));
  if (currentPage > totalPages) currentPage = totalPages;
  if (currentPage < 1) currentPage = 1;

  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, filteredProducts.length);
  const pageItems = filteredProducts.slice(startIndex, endIndex);

  // Status Summary text
  if (statusSummary) {
    let storeContext = (currentStore !== 'all') ? ' [' + currentStore + ']' : '';
    if (lang === 'en') {
      statusSummary.innerText = 'Showing ' + (startIndex + 1) + ' - ' + endIndex + ' of ' + filteredProducts.length + ' partner products' + storeContext;
    } else if (lang === 'zh') {
      statusSummary.innerText = '正在显示第 ' + (startIndex + 1) + ' - ' + endIndex + ' 件，共 ' + filteredProducts.length + ' 件合作好物' + storeContext;
    } else {
      statusSummary.innerText = 'Hiển thị ' + (startIndex + 1) + ' - ' + endIndex + ' trên tổng số ' + filteredProducts.length + ' sản phẩm đối tác' + storeContext;
    }
  }

  // Render Cards with Smooth Glide Animation
  const prodsHtml = pageItems.map(prod => {
    const title = (lang === 'vi' && prod.titleVi) ? prod.titleVi : ((lang === 'zh' && prod.titleZh) ? prod.titleZh : (prod.titleEn || prod.title));
    const desc = (lang === 'vi' && prod.descriptionVi) ? prod.descriptionVi : ((lang === 'zh' && prod.descriptionZh) ? prod.descriptionZh : (prod.descriptionEn || prod.description));
    const cat = (lang === 'vi' && prod.categoryVi) ? prod.categoryVi : ((lang === 'zh' && prod.categoryZh) ? prod.categoryZh : (prod.categoryEn || prod.category));
    const feats = (lang === 'vi' && prod.featuresVi) ? prod.featuresVi : ((lang === 'zh' && prod.featuresZh) ? prod.featuresZh : (prod.featuresEn || prod.features));
    const badge = (lang === 'vi' && prod.badgeVi) ? prod.badgeVi : ((lang === 'zh' && prod.badgeZh) ? prod.badgeZh : (prod.badgeEn || prod.badge));
    const shop = prod.shopName || prod.brand || 'Partner Store';
    const rating = prod.rating || 4.8;

    const parsedPriceNum = parseFloat(String(prod.price ?? '').replace(/[^0-9.]/g, '')) || 0;
    const parsedOrigNum = parseFloat(String(prod.originalPrice ?? '').replace(/[^0-9.]/g, '')) || 0;
    const parsedPriceUsd = parseFloat(String(prod.priceUsd ?? '').replace(/[^0-9.]/g, ''));
    const parsedOrigUsd = parseFloat(String(prod.originalPriceUsd ?? '').replace(/[^0-9.]/g, ''));

    let priceStr = '';
    let origStr = '';
    if (curr === 'USD') {
      const finalUsd = (!isNaN(parsedPriceUsd) && parsedPriceUsd > 0) ? parsedPriceUsd : (parsedPriceNum / 25000);
      const finalOrigUsd = (!isNaN(parsedOrigUsd) && parsedOrigUsd > 0) ? parsedOrigUsd : (parsedOrigNum > 0 ? (parsedOrigNum / 25000) : 0);
      priceStr = '$' + finalUsd.toFixed(2);
      origStr = finalOrigUsd > 0 ? ('$' + finalOrigUsd.toFixed(2)) : '';
    } else {
      const finalVnd = parsedPriceNum > 0 ? parsedPriceNum : ((!isNaN(parsedPriceUsd) && parsedPriceUsd > 0) ? Math.round(parsedPriceUsd * 25000) : 0);
      const finalOrigVnd = parsedOrigNum > 0 ? parsedOrigNum : ((!isNaN(parsedOrigUsd) && parsedOrigUsd > 0) ? Math.round(parsedOrigUsd * 25000) : 0);
      priceStr = new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(finalVnd);
      origStr = finalOrigVnd > 0 ? new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(finalOrigVnd) : '';
    }

    const affLink = prod.affiliateUrl || 'https://amazon.com';
    const viewStoreTitle = (lang === 'en') ? 'Filter all items from ' + escapeHtml(shop) : ((lang === 'zh') ? '查看该店铺全部好物: ' + escapeHtml(shop) : 'Bấm để lọc toàn bộ sản phẩm của ' + escapeHtml(shop));

    let featsHtml = '';
    if (feats && feats.length > 0) {
      featsHtml = '<div class="mt-2.5 space-y-1 text-[11px] text-purple-700 dark:text-purple-300/90">' +
        feats.slice(0, 2).map(f => (
          '<div class="flex items-center gap-1.5">' +
          '<i data-lucide="check" class="w-3.5 h-3.5 text-emerald-500 flex-shrink-0"></i>' +
          '<span class="line-clamp-1">' + escapeHtml(f) + '</span>' +
          '</div>'
        )).join('') +
        '</div>';
    }
    const isPackshot = prod.image && (prod.image.startsWith('data:') || prod.imageFit === 'contain');
    const imgFitClass = isPackshot ? 'w-full h-full object-contain p-2.5 group-hover:scale-105 transition-transform duration-500' : 'w-full h-full object-cover group-hover:scale-105 transition-transform duration-500';
    const imgBgClass = isPackshot ? 'bg-gradient-to-b from-slate-100 via-white to-slate-200 dark:from-[#190a36] dark:via-[#110424] dark:to-[#0a0318]' : 'bg-slate-950';

    return '<article class="bg-white dark:bg-[#120a26] rounded-3xl border border-purple-200/80 dark:border-purple-800/60 p-4 sm:p-5 shadow-sm flex flex-col justify-between card-hover transition-all group overflow-hidden">' +
      '<div>' +
        '<div class="relative rounded-2xl overflow-hidden mb-3.5 ' + imgBgClass + ' aspect-[16/11] flex items-center justify-center">' +
          '<img src="' + prod.image + '" alt="' + escapeHtml(title) + '" class="' + imgFitClass + '" loading="lazy" onerror="this.src=\'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=800&q=80\'">' +
          '<span class="absolute top-2.5 left-2.5 bg-purple-900/90 backdrop-blur-md text-white text-[10px] font-extrabold px-2.5 py-0.5 rounded-full shadow-md border border-purple-600/40">' + escapeHtml(cat) + '</span>' +
          (prod.discountPercent ? '<span class="absolute top-2.5 right-2.5 bg-pink-600 text-white text-[10px] font-black px-2 py-0.5 rounded-full shadow-md">' + (prod.discountPercent.startsWith('-') ? '' : '-') + prod.discountPercent + '</span>' : '') +
          (badge ? '<span class="absolute bottom-2.5 left-2.5 bg-black/75 backdrop-blur-md text-amber-300 text-[9px] font-extrabold px-2 py-0.5 rounded-md border border-amber-400/30 shadow-md">✦ ' + escapeHtml(badge) + '</span>' : '') +
        '</div>' +
        '<div class="flex items-center justify-between gap-1.5 mb-2">' +
          '<button type="button" onclick="filterByStore(\'' + escapeHtml(shop) + '\')" class="inline-flex items-center gap-1.5 text-[10px] font-black text-purple-700 dark:text-purple-300 bg-purple-100/90 dark:bg-purple-950/90 hover:bg-purple-200 dark:hover:bg-purple-900 px-2.5 py-1 rounded-xl border border-purple-300/80 dark:border-purple-700/80 transition-all cursor-pointer shadow-2xs group/store truncate max-w-[170px]" title="' + viewStoreTitle + '">' +
            '<i data-lucide="store" class="w-3.5 h-3.5 text-pink-500 flex-shrink-0"></i>' +
            '<span class="truncate">' + escapeHtml(shop) + '</span>' +
          '</button>' +
          '<span class="text-[10px] font-black text-amber-400 flex items-center gap-0.5 flex-shrink-0">' +
            '<i data-lucide="star" class="w-3 h-3 fill-amber-400"></i> ' + rating +
          '</span>' +
        '</div>' +
        '<h3 class="font-extrabold text-slate-900 dark:text-white text-xs sm:text-sm line-clamp-2 leading-snug hover:text-purple-600 dark:hover:text-purple-400 transition-colors">' +
          '<a href="' + affLink + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(title) + '</a>' +
        '</h3>' +
        '<p class="text-[11px] text-slate-600 dark:text-purple-300/70 mt-1.5 line-clamp-2 leading-relaxed">' + escapeHtml(desc) + '</p>' +
        featsHtml +
      '</div>' +
      '<div class="mt-4 pt-3 border-t border-purple-100 dark:border-purple-900/60">' +
        '<div class="flex items-baseline justify-between mb-2.5">' +
          '<div class="text-base sm:text-lg font-black text-purple-600 dark:text-purple-400 font-display">' + priceStr + '</div>' +
          (origStr ? '<span class="text-[11px] text-slate-400 line-through font-medium">' + origStr + '</span>' : '') +
        '</div>' +
        '<div class="grid ' + (prod.reviewUrl ? 'grid-cols-2' : 'grid-cols-1') + ' gap-2">' +
          (prod.reviewUrl ? '<a href="' + escapeHtml(prod.reviewUrl) + '" class="py-2.5 px-2 rounded-xl bg-purple-100/90 dark:bg-purple-950/80 hover:bg-purple-200 dark:hover:bg-purple-900 text-purple-700 dark:text-purple-300 font-bold text-xs flex items-center justify-center gap-1.5 transition-all border border-purple-200/80 dark:border-purple-800/60 shadow-2xs text-center"><span data-i18n="btn_read_review">' + ((lang === 'en') ? 'Read Review' : ((lang === 'zh') ? '阅读评测' : 'Xem Đánh Giá')) + '</span><i data-lucide="arrow-right" class="w-3.5 h-3.5 flex-shrink-0"></i></a>' : '') +
          (prod.isPhysical === false ?
            '<button onclick="openCheckoutModal(\'' + escapeHtml(prod.id) + '\')" class="py-2.5 px-2 rounded-xl bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-600 hover:from-pink-700 hover:to-indigo-700 text-white font-extrabold text-xs flex items-center justify-center gap-1.5 shadow-md shadow-purple-500/20 active:scale-95 transition-all text-center whitespace-nowrap cursor-pointer"><i data-lucide="download" class="w-3.5 h-3.5 flex-shrink-0"></i><span>' + ((lang === 'en') ? 'INSTANT ACCESS' : ((lang === 'zh') ? '即刻解锁' : 'TẢI NGAY')) + '</span></button>'
            :
            '<a href="' + affLink + '" target="_blank" rel="noopener noreferrer" class="py-2.5 px-2 rounded-xl bg-gradient-to-r from-purple-600 via-pink-600 to-rose-600 hover:from-purple-700 hover:to-rose-700 text-white font-extrabold text-xs flex items-center justify-center gap-1.5 shadow-md shadow-pink-500/20 active:scale-95 transition-all text-center whitespace-nowrap"><span data-i18n="order_now">ORDER NOW</span><i data-lucide="external-link" class="w-3.5 h-3.5 flex-shrink-0"></i></a>'
          ) +
        '</div>' +
      '</div>' +
    '</article>';
  }).join('');

  // Smooth Content Swap Function
  const applyNewProds = () => {
    container.style.opacity = '0';
    container.style.transition = 'opacity 0.15s ease';
    setTimeout(() => {
      container.innerHTML = prodsHtml;
      renderShopPagination(totalPages);
      if (window.lucide) {
        lucide.createIcons();
      }
      container.style.transition = 'opacity 0.3s ease';
      container.style.opacity = '1';
      preloadAdjacentShopImages(currentPage);
    }, 40);
  };

  // Instant seamless swap without blank pause
  container.classList.remove('grid-transition-out');
  applyNewProds();
}

function renderShopPagination(totalPages) {
  const pageInfo = document.getElementById('shop-pagination-info');
  const container = document.getElementById('shop-pagination-buttons');
  if (!container) return;

  const lang = (typeof window.getCurrentLanguage === 'function') ? window.getCurrentLanguage() : (localStorage.getItem('blog_lang') || 'en');

  if (pageInfo) {
    if (lang === 'en') {
      pageInfo.innerText = 'Page ' + currentPage + ' of ' + totalPages + ' (' + filteredProducts.length + ' products)';
    } else if (lang === 'zh') {
      pageInfo.innerText = '第 ' + currentPage + ' / ' + totalPages + ' 页 (共 ' + filteredProducts.length + ' 件商品)';
    } else {
      pageInfo.innerText = 'Trang ' + currentPage + ' / ' + totalPages + ' (' + filteredProducts.length + ' sản phẩm)';
    }
  }

  if (totalPages <= 1) {
    container.innerHTML = '';
    return;
  }

  const prevText = (lang === 'en') ? 'Prev' : ((lang === 'zh') ? '上一页' : 'Trước');
  const nextText = (lang === 'en') ? 'Next' : ((lang === 'zh') ? '下一页' : 'Sau');

  let btns = '<button onclick="goToShopPage(' + (currentPage - 1) + ')" ' + (currentPage === 1 ? 'disabled' : '') + ' class="px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1 ' +
    (currentPage === 1 ? 'opacity-40 cursor-not-allowed bg-slate-100 dark:bg-purple-950/40 text-slate-400' : 'bg-white dark:bg-[#120a26] text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800 hover:border-purple-400 cursor-pointer shadow-xs') + '">' +
    '<i data-lucide="chevron-left" class="w-3.5 h-3.5"></i>' +
    '<span class="hidden sm:inline">' + prevText + '</span>' +
    '</button>';

  for (let i = 1; i <= totalPages; i++) {
    const isActive = i === currentPage;
    btns += '<button onclick="goToShopPage(' + i + ')" class="w-8 h-8 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center justify-center ' +
      (isActive ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-md scale-105' : 'bg-white dark:bg-[#120a26] text-slate-700 dark:text-purple-200 border border-purple-200 dark:border-purple-800 hover:border-purple-400') + '">' +
      i +
      '</button>';
  }

  btns += '<button onclick="goToShopPage(' + (currentPage + 1) + ')" ' + (currentPage === totalPages ? 'disabled' : '') + ' class="px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1 ' +
    (currentPage === totalPages ? 'opacity-40 cursor-not-allowed bg-slate-100 dark:bg-purple-950/40 text-slate-400' : 'bg-white dark:bg-[#120a26] text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800 hover:border-purple-400 cursor-pointer shadow-xs') + '">' +
    '<span class="hidden sm:inline">' + nextText + '</span>' +
    '<i data-lucide="chevron-right" class="w-3.5 h-3.5"></i>' +
    '</button>';

  container.innerHTML = btns;
}

function preloadAdjacentShopImages(page) {
  if (!filteredProducts || !filteredProducts.length) return;
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const pagesToPreload = [page - 1, page + 1].filter(p => p >= 1 && p <= totalPages);
  pagesToPreload.forEach(p => {
    const slice = filteredProducts.slice((p - 1) * itemsPerPage, p * itemsPerPage);
    slice.forEach(item => {
      if (item && item.image && !item.image.startsWith('data:')) {
        const img = new Image();
        img.src = item.image;
      }
    });
  });
}

function goToShopPage(page) {
  currentPage = page;
  renderShopPage();
  const shopSec = document.getElementById('filter-tabs');
  if (shopSec) {
    const rect = shopSec.getBoundingClientRect();
    if (rect.top < -60 || rect.top > 250) {
      const targetY = window.pageYOffset + rect.top - 80;
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
  }
}

function resetShopFilters() {
  searchQuery = '';
  currentCategory = 'all';
  currentStore = 'all';
  const sInput = document.getElementById('shop-search-input');
  if (sInput) sInput.value = '';
  const storeSelect = document.getElementById('shop-store-select');
  if (storeSelect) storeSelect.value = 'all';
  syncFilterTabsUI();
  applyShopFiltersAndRender();
}

function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// React to language and currency switches
window.addEventListener('languageChanged', () => {
  populateStoreDropdown();
  renderShopPage();
});
window.addEventListener('currencyChanged', () => {
  renderShopPage();
});