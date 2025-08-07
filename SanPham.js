
  const productList = document.getElementById("product-list");
const products1 = [
  {
    id: "1",
    name: "4997/200R - Calatrava",
    name1: "CALATRAVA",
    image: "anh/bn4.mp4",
    description: "The Flyback Nautilus automatic chronograph watch now debuts in a fresh white gold version, accompanied by an alluring opaline gray-blue dial. This refined hue is harmoniously echoed on the denim-patterned gray-blue calfskin strap, complemented by an elegant white gold Nautilus fold-over clasp. Notably, the watch also features an additional strap made from a unique gray composite material with a distinctive fabric pattern.",
    type: "Self-Winding Watch",
    movement: "Ultra-thin self-winding mechanical movement, Caliber 240",
    dial: "Sunburst blue with gold applied faceted baton-style hour markers.",
    case: "Rose gold. Diameter: 42 mm. Height: 14.03 mm.",
    gemsetting: "76 diamonds: 0.55 ct. (bezel)",
    strap: "Calfskin, satin finish, purple. Prong buckle.",
    image1: "anh/sp1.png",
    models: "41 MODELS",
    ref: "5320G-011",
    price: 1198123000
  },
  {
    id: "2",
    name: "5204G-001 - Grand Complications",
    name1: "GRAND COMPLIC",
    image: "anh/bn4.mp4",
    description: "The stainless steel version of the Nautilus, featuring an Annual Calendar and moon phase display, now unveils a new look with a blue dial that recalls the original color of the Nautilus from 1976. The embossed horizontal stripes and the blue hue that gradually transitions to black at the outer edge of the dial create a striking yet refined aesthetic, beautifully highlighting the shine of the metal.",
    type: "Perpetual Calendar Chronograph",
    movement: "Manual-winding mechanical movement, Caliber CH 29-535 PS Q",
    dial: "Blue sunburst, applied gold hour markers",
    case: "White gold. Diameter: 40mm. Height: 8.8mm...",
    gemsetting: "52 diamonds: 0.78 ct. (bezel)",
    strap: "Alligator leather, black. Fold-over clasp.",
    image1: "anh/sp2.png",
    models: "31 MODELS",
    ref: "5905R-010",
    price: 1320000000
  },
  {
    id: "3",
    name: "5328G-001 - Calatrava 8-Day",
    name1: "COMPLICATIONS",
    image: "anh/bn4.mp4",
    description: "Patek Philippe has launched a new Haute Joaillerie watch in white gold, skillfully combining various gemstone cuts to celebrate the iconic Nautilus design. This exquisite piece showcases the brand's commitment to craftsmanship and luxury, enhancing the Nautilus's distinctive aesthetic with a dazzling array of sparkling jewels.",
    type: "Manual-Winding Watch",
    movement: "Manual-winding mechanical movement, Caliber 31-260 PS QA LU",
    dial: "Gray guilloché, hand-engraved pattern",
    case: "White gold. Diameter: 42mm. Height: 9.2mm...",
    gemsetting: "60 diamonds: 0.65 ct. (bezel)",
    strap: "Alligator leather, brown. Fold-over clasp.",
    image1: "anh/sp3.png",
    models: "14 MODELS",
    ref: "5226G-001",
    price: 1050000000
  },
  {
    id: "4",
    name: "5524R-001 - Travel Time",
    name1: "GONDOLO",
    image: "anh/bn4.mp4",
    description: "To celebrate the launch of the new Cubitus collection, embodying a unique blend of boldness and elegance, Patek Philippe introduces an entirely new model featuring distinctive displays. This watch combines an instantaneous large date, day, and moon phase indicators, showcasing the brand's innovative approach to watchmaking while maintaining its signature sophistication.",
    type: "Self-Winding Travel Watch",
    movement: "Self-winding mechanical movement, Caliber 324 S C FUS",
    dial: "Brown, applied gold hour markers",
    case: "Rose gold. Diameter: 42.2mm. Height: 10.7mm...",
    gemsetting: "48 diamonds: 0.52 ct. (bezel)",
    strap: "Calfskin, brown. Prong buckle.",
    image1: "anh/sp4.png",
    models: "4 MODELS",
    ref: "4962/200R-001",
    price: 1140000000
  },
  {
    id: "5",
    name: "5270P-001 - Perpetual Calendar Chronograph",
    name1: "GOLDEN ELLIPSE",
    image: "anh/bn4.mp4",
    description: "The Gondolo Serata, a jewelry watch radiating unique style and timeless beauty, makes its return to the current Patek Philippe collection in a new, slightly larger rose gold version. This exquisite piece captures the essence of elegance while showcasing the brand's dedication to craftsmanship and luxury.",
    type: "Perpetual Calendar Chronograph",
    movement: "Manual-winding mechanical movement, Caliber CH 29-535 PS Q",
    dial: "Black, applied gold hour markers",
    case: "Platinum. Diameter: 41mm. Height: 9.3mm...",
    gemsetting: "50 diamonds: 0.60 ct. (bezel)",
    strap: "Alligator leather, black. Fold-over clasp.",
    image1: "anh/sp5.png",
    models: "4 MODELS",
    ref: "5738R-001",
    price: 1250000000
  },
  {
    id: "6",
    name: "7118/1450R-001 - Aquanaut Luce",
    name1: "NAUTILUS",
    image: "anh/bn4.mp4",
    description: "The Gondolo Serata, a jewelry watch that radiates unique style and timeless beauty, has returned to the current Patek Philippe collection in a new, slightly larger rose gold version. This exquisite timepiece captures the essence of elegance and showcases the brand's commitment to exceptional craftsmanship.",
    type: "Self-Winding Watch",
    movement: "Self-winding mechanical movement, Caliber 324 S C",
    dial: "Purple embossed, diamond-set bezel",
    case: "Rose gold. Diameter: 35.6mm. Height: 8.1mm...",
    gemsetting: "80 diamonds: 0.70 ct. (bezel)",
    strap: "Composite material, purple. Folding clasp.",
    image1: "anh/sp6.png",
    models: "5 MODELS",
    ref: "5822P-001",
    price: 1015000000
  },
  {
    id: "7",
    name: "6300/200G - World Time",
    name1: "AQUANAUT",
    image: "anh/bn4.mp4",
    description: "To celebrate the 25th anniversary of the Twenty~4 collection for women, which has become an icon of timeless elegance, Patek Philippe introduces a new version of the bracelet-style quartz watch featuring a finely crafted dial. The dial is embossed with a concentric wave pattern, then layered with dozens of coats of translucent purple lacquer, followed by a clear lacquer. When polished, it creates a subtle light effect and stunning depth, enhancing the watch's exquisite beauty.",
    type: "Self-Winding World Time Watch",
    movement: "Self-winding mechanical movement, Caliber 240 HU",
    dial: "Blue, world time indicators",
    case: "White gold. Diameter: 40.5mm. Height: 8.9mm...",
    gemsetting: "55 diamonds: 0.58 ct. (bezel)",
    strap: "Alligator leather, blue. Fold-over clasp.",
    image1: "anh/sp7.png",
    ref: "5712/1R-001",
    models: "11 MODELS",
    price: 1389000000
  },
  {
    id: "8",
    name: "5905R - Complications",
    name1: "SELF-WINDING",
    image: "anh/bn4.mp4",
    description: "Representing a combination of two popular Patek Philippe complications, the self-winding flyback chronograph with Annual Calendar, Reference 5905, comes in a new rose gold version with a sunburst blue dial – a modern and elegant color accentuating the timeless style of this flagship model.The patented Annual Calendar automatically takes into account 30- and 31-day months, thus requiring only one correction per year, at the end of February.The rose gold case is distinguished by its sophisticated construction, with a concave bezel and hollowed flanks.",
    type: "Self-Winding Watch",
    movement: "Ultra-thin self-winding mechanical movement, Caliber 240",
    dial: "Embossed pattern and lacquered purple, rose-gilt powdered hour markers",
    case: "Rose gold. Diameter: 35mm. Height: 7.4mm...",
    gemsetting: "76 diamonds: 0.55 ct. (bezel)",
    strap: "Calfskin, satin finish, purple. Prong buckle.",
    image1: "anh/sp8.png",
    models: "41 MODELS",
    ref: "5320G-011",
    price: 1559990000
  }
];
  const h1 = document.querySelector('h1');
  const productGrid = document.querySelector('.product-grid');
  productGrid.prepend(h1);
  products1.forEach(product => {
    const productDiv = document.createElement("div");
    productDiv.className = "product-card";
    productDiv.innerHTML = `
      <img src="${product.image1}" alt="${product.name1}" onclick="viewDetails()">
      <div class="product-title">${product.name1}</div><br>
      <div class="model-btn" onclick="viewDetails('${product.id}')">${product.models}</div><br>
      <div class="product-ref">${product.ref}</div>
    `;
    productList.appendChild(productDiv);
  });
  function viewDetails(id) {
  const product = products1.find(p => p.id === id);
  if (product) {
    localStorage.setItem("productDetail", JSON.stringify(product));
    window.location.href = "ChiTietSanPham.html";
  }
}
let lastScrollTop = 0;
const searchBar = document.getElementById("search-bar");


  
 