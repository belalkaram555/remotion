export const JSON_TEMPLATES = [
  {
    name: "Travel Ad (Arabic RTL)",
    description: "Arabic, vertical, 15s, RTL",
    json: JSON.stringify({
      title: "Egypt Travel Ad",
      format: "vertical",
      fps: 30,
      durationSeconds: 15,
      style: "travel_ad",
      language: "ar",
      direction: "rtl",
      brand: {
        logoUrl: null,
        primaryColor: "#00D4FF",
        secondaryColor: "#35F2A1",
        accentColor: "#FFD700",
        backgroundColor: "#07111F",
        phone: "+20 100 123 4567",
        website: "www.egypttours.com",
        ctaText: "احجز رحلتك الآن"
      },
      audio: { backgroundMusicUrl: null, voiceoverUrl: null, volume: 0.5 },
      voiceover: { enabled: false, script: "" },
      scenes: [
        {
          id: "scene-1",
          durationSeconds: 5,
          headline: "اكتشف مصر الخالدة",
          subheadline: "رحلات سياحية فاخرة",
          onScreenText: "من القاهرة إلى الأقصر",
          visualType: "gradient",
          backgroundUrl: null,
          imageUrl: null,
          videoUrl: null,
          animation: "fade",
          layout: "center",
          elements: []
        },
        {
          id: "scene-2",
          durationSeconds: 5,
          headline: "الأهرامات في انتظارك",
          subheadline: "تجربة لا تُنسى",
          onScreenText: "حجز مبكر بخصم 30%",
          visualType: "abstract",
          backgroundUrl: null,
          imageUrl: null,
          videoUrl: null,
          animation: "zoom",
          layout: "center",
          elements: []
        },
        {
          id: "scene-3",
          durationSeconds: 5,
          headline: "احجز الآن",
          subheadline: "عروض محدودة",
          onScreenText: "+20 100 123 4567",
          visualType: "cta",
          backgroundUrl: null,
          imageUrl: null,
          videoUrl: null,
          animation: "slide",
          layout: "center",
          elements: []
        }
      ]
    }, null, 2)
  },
  {
    name: "Product Promo (English)",
    description: "English, landscape, 10s",
    json: JSON.stringify({
      title: "Product Launch 2025",
      format: "landscape",
      fps: 30,
      durationSeconds: 10,
      style: "product_promo",
      language: "en",
      direction: "ltr",
      brand: {
        logoUrl: null,
        primaryColor: "#00D4FF",
        secondaryColor: "#35F2A1",
        accentColor: "#FF6B6B",
        backgroundColor: "#0F1B2D",
        phone: null,
        website: "www.myproduct.io",
        ctaText: "Shop Now — Limited Time"
      },
      audio: { backgroundMusicUrl: null, voiceoverUrl: null, volume: 0.6 },
      voiceover: { enabled: false, script: "" },
      scenes: [
        {
          id: "s1",
          durationSeconds: 4,
          headline: "Introducing ProMax X1",
          subheadline: "The future of productivity",
          onScreenText: "Available Now",
          visualType: "product",
          backgroundUrl: null,
          imageUrl: null,
          videoUrl: null,
          animation: "zoom",
          layout: "center",
          elements: []
        },
        {
          id: "s2",
          durationSeconds: 3,
          headline: "$199 Launch Price",
          subheadline: "Save 40% — Today Only",
          onScreenText: "Only 500 units left",
          visualType: "statistics",
          backgroundUrl: null,
          imageUrl: null,
          videoUrl: null,
          animation: "pop",
          layout: "center",
          elements: []
        },
        {
          id: "s3",
          durationSeconds: 3,
          headline: "Order Today",
          subheadline: "Free shipping worldwide",
          onScreenText: "www.myproduct.io",
          visualType: "cta",
          backgroundUrl: null,
          imageUrl: null,
          videoUrl: null,
          animation: "fade",
          layout: "center",
          elements: []
        }
      ]
    }, null, 2)
  },
  {
    name: "Corporate Announcement",
    description: "English, square, 20s",
    json: JSON.stringify({
      title: "Q4 Company Announcement",
      format: "square",
      fps: 30,
      durationSeconds: 20,
      style: "corporate",
      language: "en",
      direction: "ltr",
      brand: {
        logoUrl: null,
        primaryColor: "#1A73E8",
        secondaryColor: "#34A853",
        accentColor: "#FBBC04",
        backgroundColor: "#0A0A1A",
        phone: null,
        website: "www.acmecorp.com",
        ctaText: "Learn More"
      },
      audio: { backgroundMusicUrl: null, voiceoverUrl: null, volume: 0.4 },
      voiceover: { enabled: false, script: "" },
      scenes: [
        {
          id: "s1",
          durationSeconds: 7,
          headline: "Record Growth in 2025",
          subheadline: "200% YoY Revenue Increase",
          onScreenText: "Acme Corp Annual Report",
          visualType: "statistics",
          backgroundUrl: null,
          imageUrl: null,
          videoUrl: null,
          animation: "fade",
          layout: "center",
          elements: []
        },
        {
          id: "s2",
          durationSeconds: 7,
          headline: "Expanding to 15 New Markets",
          subheadline: "Global presence, local expertise",
          onScreenText: "Asia, Europe, MENA",
          visualType: "abstract",
          backgroundUrl: null,
          imageUrl: null,
          videoUrl: null,
          animation: "slide",
          layout: "center",
          elements: []
        },
        {
          id: "s3",
          durationSeconds: 6,
          headline: "The Future Is Now",
          subheadline: "Join us on the journey",
          onScreenText: "www.acmecorp.com",
          visualType: "cta",
          backgroundUrl: null,
          imageUrl: null,
          videoUrl: null,
          animation: "zoom",
          layout: "center",
          elements: []
        }
      ]
    }, null, 2)
  },
  {
    name: "Social Media Offer (Arabic)",
    description: "Arabic, vertical, 8s",
    json: JSON.stringify({
      title: "Flash Sale Offer",
      format: "vertical",
      fps: 30,
      durationSeconds: 8,
      style: "social_media",
      language: "ar",
      direction: "rtl",
      brand: {
        logoUrl: null,
        primaryColor: "#FF3366",
        secondaryColor: "#FFD700",
        accentColor: "#00D4FF",
        backgroundColor: "#07111F",
        phone: null,
        website: null,
        ctaText: "اشترِ الآن"
      },
      audio: { backgroundMusicUrl: null, voiceoverUrl: null, volume: 0.5 },
      voiceover: { enabled: false, script: "" },
      scenes: [
        {
          id: "s1",
          durationSeconds: 4,
          headline: "تخفيض 50%",
          subheadline: "عرض لا يُفوَّت",
          onScreenText: "اليوم فقط",
          visualType: "abstract",
          backgroundUrl: null,
          imageUrl: null,
          videoUrl: null,
          animation: "pop",
          layout: "center",
          elements: []
        },
        {
          id: "s2",
          durationSeconds: 4,
          headline: "اشترِ الآن",
          subheadline: "ينتهي العرض قريباً",
          onScreenText: "الكمية محدودة",
          visualType: "cta",
          backgroundUrl: null,
          imageUrl: null,
          videoUrl: null,
          animation: "slide",
          layout: "center",
          elements: []
        }
      ]
    }, null, 2)
  },
  {
    name: "Educational Explainer",
    description: "English, landscape, 30s",
    json: JSON.stringify({
      title: "What is an API?",
      format: "landscape",
      fps: 30,
      durationSeconds: 30,
      style: "educational",
      language: "en",
      direction: "ltr",
      brand: {
        logoUrl: null,
        primaryColor: "#7C3AED",
        secondaryColor: "#06B6D4",
        accentColor: "#F59E0B",
        backgroundColor: "#0F172A",
        phone: null,
        website: null,
        ctaText: "Learn More"
      },
      audio: { backgroundMusicUrl: null, voiceoverUrl: null, volume: 0.3 },
      voiceover: { enabled: false, script: "An API is a bridge between applications. It allows different software to communicate with each other." },
      scenes: [
        {
          id: "s1",
          durationSeconds: 10,
          headline: "What is an API?",
          subheadline: "Application Programming Interface",
          onScreenText: "The bridge between software systems",
          visualType: "abstract",
          backgroundUrl: null,
          imageUrl: null,
          videoUrl: null,
          animation: "fade",
          layout: "center",
          elements: []
        },
        {
          id: "s2",
          durationSeconds: 15,
          headline: "How It Works",
          subheadline: "Client sends request → Server responds",
          onScreenText: "REST, GraphQL, WebSocket",
          visualType: "icons",
          backgroundUrl: null,
          imageUrl: null,
          videoUrl: null,
          animation: "slide",
          layout: "center",
          elements: []
        },
        {
          id: "s3",
          durationSeconds: 5,
          headline: "Key Takeaways",
          subheadline: "APIs power the modern web",
          onScreenText: "Every app you use relies on APIs",
          visualType: "cta",
          backgroundUrl: null,
          imageUrl: null,
          videoUrl: null,
          animation: "zoom",
          layout: "center",
          elements: []
        }
      ]
    }, null, 2)
  }
];
