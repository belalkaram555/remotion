export const JSON_TEMPLATES = [
  {
    name: "Travel Ad",
    description: "Arabic, vertical, 15s, RTL",
    json: `{
  "title": "Dubai Travel Promo",
  "format": "vertical",
  "durationSeconds": 15,
  "scenes": [
    {
      "id": "intro",
      "type": "TitleWithBackground",
      "duration": 5,
      "props": {
        "text": "اكتشف دبي",
        "rtl": true,
        "backgroundUrl": "https://example.com/dubai.jpg",
        "textColor": "#FFFFFF"
      }
    },
    {
      "id": "offer",
      "type": "SplitTextScreen",
      "duration": 5,
      "props": {
        "heading": "عروض مذهلة",
        "subheading": "ابتداءً من ١٠٠٠ درهم",
        "rtl": true,
        "backgroundColor": "#07111F"
      }
    },
    {
      "id": "outro",
      "type": "LogoReveal",
      "duration": 5,
      "props": {
        "logoUrl": "https://example.com/logo.png",
        "tagline": "احجز الآن",
        "rtl": true
      }
    }
  ]
}`
  },
  {
    name: "Product Promo",
    description: "English, landscape, 10s",
    json: `{
  "title": "New Tech Gadget Promo",
  "format": "landscape",
  "durationSeconds": 10,
  "scenes": [
    {
      "id": "reveal",
      "type": "ProductShowcase",
      "duration": 5,
      "props": {
        "productName": "NextGen Watch",
        "productImageUrl": "https://example.com/watch.png",
        "accentColor": "#00D4FF"
      }
    },
    {
      "id": "cta",
      "type": "CallToAction",
      "duration": 5,
      "props": {
        "text": "Available Now",
        "subtext": "Link in description",
        "buttonColor": "#35F2A1"
      }
    }
  ]
}`
  },
  {
    name: "Corporate Announcement",
    description: "English, square, 20s",
    json: `{
  "title": "Q3 Results",
  "format": "square",
  "durationSeconds": 20,
  "scenes": [
    {
      "id": "header",
      "type": "MinimalText",
      "duration": 6,
      "props": {
        "title": "Q3 Financial Results",
        "subtitle": "Strong growth across all sectors"
      }
    },
    {
      "id": "stats",
      "type": "AnimatedChart",
      "duration": 8,
      "props": {
        "metricName": "Revenue",
        "value": "+24%",
        "chartType": "bar"
      }
    },
    {
      "id": "closing",
      "type": "LogoReveal",
      "duration": 6,
      "props": {
        "logoUrl": "https://example.com/corp-logo.png",
        "tagline": "Building the future"
      }
    }
  ]
}`
  },
  {
    name: "Social Media Offer",
    description: "Arabic, vertical, 8s",
    json: `{
  "title": "Flash Sale Offer",
  "format": "vertical",
  "durationSeconds": 8,
  "scenes": [
    {
      "id": "flash",
      "type": "FlashText",
      "duration": 4,
      "props": {
        "text": "خصم ٥٠٪",
        "rtl": true,
        "color": "#FF0000"
      }
    },
    {
      "id": "details",
      "type": "TextWithTimer",
      "duration": 4,
      "props": {
        "text": "ينتهي العرض قريباً",
        "rtl": true,
        "timerSeconds": 24
      }
    }
  ]
}`
  },
  {
    name: "Educational Explainer",
    description: "English, landscape, 30s",
    json: `{
  "title": "What is an API?",
  "format": "landscape",
  "durationSeconds": 30,
  "scenes": [
    {
      "id": "question",
      "type": "TypingText",
      "duration": 10,
      "props": {
        "text": "What is an API?",
        "speed": "medium"
      }
    },
    {
      "id": "diagram",
      "type": "AnimatedDiagram",
      "duration": 15,
      "props": {
        "nodes": ["Client", "Server", "Database"],
        "edges": [
          {"from": "Client", "to": "Server", "label": "Request"},
          {"from": "Server", "to": "Database", "label": "Query"}
        ]
      }
    },
    {
      "id": "summary",
      "type": "BulletPoints",
      "duration": 5,
      "props": {
        "title": "Key Takeaways",
        "points": ["APIs connect systems", "Data exchange", "Standard protocols"]
      }
    }
  ]
}`
  }
];