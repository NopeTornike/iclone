(function () {
  "use strict";

  var products = [
    {
      id: 1,
      name: "Airpods Gen 4 Noise Cancelling (Highest Quality Replica)",
      price: 80,
      category: "ყურსასმენები",
      rating: 4.9,
      reviews: 94,
      stock: "მარაგშია",
      badge: "Top pick",
      isNew: false,
      description: "უბალიშო ყურსასმენი, ხმის დახშობითა და უმაღლესი ხარისხით.",
      images: ["assets/AirPods_4_case.png", "assets/AirPods_4.png"],
    },
    {
      id: 2,
      name: "AirPods Pro 2 (Highest Quality Replica)",
      price: 100,
      category: "ყურსასმენები",
      rating: 4.8,
      reviews: 186,
      stock: "მარაგშია",
      badge: "ფავორიტი",
      isNew: true,
      description: "ყურში მოთავსებადი ბალიშებიანი ყურსასმენი, ხმის დახშობით.",
      image: "assets/Airpods_pro_2.png",
    },
    {
      id: 3,
      name: "AirPods Max Black (Highest Quality Replica)",
      price: 200,
      category: "ყურსასმენები",
      rating: 4.8,
      reviews: 186,
      stock: "მარაგშია",
      badge: "ფავორიტი",
      isNew: true,
      description: "თავზე მორგებადი მაღალი ხარისხის ყურსასმენი, ხმის დახშობითა და უამრავი ფუნქციით.",
      image: ["assets/AirPods_Max_USB-C-Black.png", "assets/AirPods_Max_USB-C-Black2.png", "assets/AirPods_Max_USB-C-Black3.png"],
    },
    {
      id: 4,
      name: "AirPods Max Blue (Highest Quality Replica)",
      price: 200,
      category: "ყურსასმენები",
      rating: 4.8,
      reviews: 186,
      stock: "მარაგშია",
      badge: "ფავორიტი",
      isNew: true,
      description: "თავზე მორგებადი მაღალი ხარისხის ყურსასმენი, ხმის დახშობითა და უამრავი ფუნქციით.",
      image: ["assets/AirPods_Max_USB-C-Blue.png", "assets/AirPods_Max_USB-C-Blue2.png", "assets/AirPods_Max_USB-C-Blue3.png"],
    },
    {
      id: 5,
      name: "AirPods Max Purple (Highest Quality Replica)",
      price: 200,
      category: "ყურსასმენები",
      rating: 4.8,
      reviews: 186,
      stock: "მარაგშია",
      badge: "ფავორიტი",
      isNew: true,
      description: "თავზე მორგებადი მაღალი ხარისხის ყურსასმენი, ხმის დახშობითა და უამრავი ფუნქციით.",
      image: ["assets/AirPods_Max_USB-C-Purple.png", "assets/AirPods_Max_USB-C-Purple2.png", "assets/AirPods_Max_USB-C-Purple3.png"],
    },
    {
      id: 6,
      name: "AirPods Max Starlight (Highest Quality Replica)",
      price: 200,
      category: "ყურსასმენები",
      rating: 4.8,
      reviews: 186,
      stock: "მარაგშია",
      badge: "ფავორიტი",
      isNew: true,
      description: "თავზე მორგებადი მაღალი ხარისხის ყურსასმენი, ხმის დახშობითა და უამრავი ფუნქციით.",
      image: ["assets/AirPods_Max_USB-C-Starlight.png", "assets/AirPods_Max_USB-C-Starlight2.png", "assets/AirPods_Max_USB-C-Starlight3.png"],
    },
  
    {
      id: 8,
      name: "Apple Wallet Black (Highest Quality Replica)",
      price: 30,
      category: "საფულე",
      rating: 4.8,
      reviews: 186,
      stock: "მარაგშია",
      badge: "ფავორიტი",
      isNew: true,
      description: "საფულე MagSafe თავსებადი ბარათებითა და მაგნიტით.",
      image: ["assets/Apple_Wallet_Black.png"],
    },
    {
      id: 9,
      name: "Apple Wallet Moss (Highest Quality Replica)",
      price: 30,
      category: "საფულე",
      rating: 4.8,
      reviews: 186,
      stock: "მარაგშია",
      badge: "ფავორიტი",
      isNew: true,
      description: "საფულე MagSafe თავსებადი ბარათებითა და მაგნიტით.",
      image: ["assets/Apple_Wallet_Moss.png"],
    },
    {
      id: 10,
      name: "Apple Wallet Navy (Highest Quality Replica)",
      price: 30,
      category: "საფულე",
      rating: 4.8,
      reviews: 186,
      stock: "მარაგშია",
      badge: "ფავორიტი",
      isNew: true,
      description: "საფულე MagSafe თავსებადი ბარათებითა და მაგნიტით." ,
      image: ["assets/Apple_Wallet_Navy.png"],
    },
    {
      id: 11,
      name: "Apple Wallet Orange (Highest Quality Replica)",
      price: 30,
      category: "საფულე",
      rating: 4.8,
      reviews: 186,
      stock: "მარაგშია",
      badge: "ფავორიტი",
      isNew: true,
      description: "საფულე MagSafe თავსებადი ბარათებითა და მაგნიტით.",
      image: ["assets/Apple_Wallet_Orange.png"],
    },
    {
      id: 12,
      name: "Apple Wallet Purple (Highest Quality Replica)",
      price: 30,
      category: "საფულე",
      rating: 4.8,
      reviews: 186,
      stock: "მარაგშია",
      badge: "ფავორიტი",
      isNew: true,
      description: "საფულე MagSafe თავსებადი ბარათებითა და მაგნიტით.",
      image: ["assets/Apple_Wallet_Purple.png"],
    },
    {
      id: 13,
      name: "Cable TypeC To Lightning (Highest Quality Replica)",
      price: 30,
      category: "კაბელი",
      rating: 4.8,
      reviews: 186,
      stock: "მარაგშია",
      badge: "ფავორიტი",
      isNew: true,
      description: "კაბელი, სწრაფი მუხტით, 1 მეტრის სიგრძით, TypeC-Lightning კავშირისთვის.",
      image: ["assets/Cable_TypeC-Lightning.png"],
    },
    {
      id: 14,
      name: "Cable TypeC To TypeC (Highest Quality Replica)",
      price: 30,
      category: "კაბელი",
      rating: 4.8,
      reviews: 186,
      stock: "მარაგშია",
      badge: "ფავორიტი",
      isNew: true,
      description: "კაბელი, სწრაფი მუხტით, 1 მეტრის სიგრძით, TypeC-TypeC კავშირისთვის.",
      image: ["assets/Cable_TypeC-TypeC.png", "assets/Cable_TypeC-TypeC2.png"],
    },
  ];

  var state = {
    category: "all",
    search: "",
    sort: "featured",
    cart: {},
  };

  function formatPrice(value) {
    return "₾" + Number(value).toFixed(0);
  }

  function getFilteredProducts() {
    var list = products.slice();
    if (state.category !== "all") list = list.filter(function (p) { return p.category === state.category; });
    if (state.search.trim()) {
      var q = state.search.trim().toLowerCase();
      list = list.filter(function (p) {
        return p.name.toLowerCase().indexOf(q) !== -1 || p.description.toLowerCase().indexOf(q) !== -1;
      });
    }
    if (state.sort === "price-asc") list.sort(function (a, b) { return a.price - b.price; });
    else if (state.sort === "price-desc") list.sort(function (a, b) { return b.price - a.price; });
    else list.sort(function (a, b) { return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0) || b.rating - a.rating; });
    return list;
  }

  function renderProducts() {
    var grid = document.getElementById("products-grid");
    if (!grid) return;
    var list = getFilteredProducts();
    if (list.length === 0) {
      grid.innerHTML = '<div class="cart-empty" style="grid-column:1/-1">ვერაფერი მოიძებნა.</div>';
      return;
    }
    var qty = state.cart;
    grid.innerHTML = list.map(function (p) {
      var inCart = (qty[p.id] && qty[p.id].quantity) || 0;
      var initial = p.name.charAt(0).toUpperCase();
      var imageHtml = '';
      var hasImages = false;
      
      // Support both single image and images array
      var images = [];
      if (p.images && Array.isArray(p.images)) {
        images = p.images;
        hasImages = images.length > 0;
      } else if (p.image) {
        images = Array.isArray(p.image) ? p.image : [p.image];
        hasImages = images.length > 0;
      }
      
      if (hasImages) {
        var imageSrc = images[0];
        var imageAlt = p.name;
        var imagesData = JSON.stringify(images).replace(/"/g, '&quot;');
        imageHtml = '<div class="product-image-wrapper">';
        imageHtml += '<img src="' + imageSrc + '" alt="' + imageAlt + '" class="product-image" data-product-id="' + p.id + '" data-images="' + imagesData + '" data-current-index="0" onerror="this.style.display=\'none\';" />';
        if (images.length > 1) {
          imageHtml += '<button type="button" class="product-image-nav product-image-prev" data-product-id="' + p.id + '" aria-label="წინა ფოტო">‹</button>';
          imageHtml += '<button type="button" class="product-image-nav product-image-next" data-product-id="' + p.id + '" aria-label="შემდეგი ფოტო">›</button>';
          imageHtml += '<div class="product-image-indicator">1 / ' + images.length + '</div>';
        }
        imageHtml += '</div>';
      }
      
      return (
        '<a href="#product/' + p.id + '" class="product-card-link">' +
        '<article class="product-card">' +
          '<div class="product-media">' +
            '<span class="product-tag">' + p.badge + '</span>' +
            (p.isNew ? '<span class="product-pill">ახალი</span>' : '') +
            imageHtml +
            '<span class="product-initial" style="' + (hasImages ? 'display:none;' : 'display:block;') + '">' + initial + '</span>' +
          '</div>' +
          '<div class="product-body">' +
            '<div class="product-title">' +
              '<div><div class="product-title-main">' + p.name + '</div><div class="product-category">' + p.category + '</div></div>' +
              '<div class="product-price">' + formatPrice(p.price) + '</div>' +
            '</div>' +
            '<p class="product-description">' + p.description + '</p>' +
            '<div class="product-meta">' +
              '<div class="rating"><span class="rating-stars">★</span> ' + p.rating.toFixed(1) + ' <span class="text-subtle">(' + p.reviews + ')</span></div>' +
              '<span class="text-subtle">' + p.stock + '</span>' +
            '</div>' +
            '<div class="product-footer">' +
              '<div class="product-footer-left"><span class="stock-indicator">' + (inCart > 0 ? "კალათაში: " + inCart + " ც" : "მიტანა 1-3 დღე") + '</span></div>' +
              '<button type="button" class="product-cta" data-add-to-cart="' + p.id + '" data-stop-link>დამატება ＋</button>' +
            '</div>' +
          '</div>' +
        '</article></a>'
      );
    }).join("");
  }

  function showPage(pageOrRoute) {
    var main = document.getElementById("main-content");
    if (!main) return;
    var page = typeof pageOrRoute === "object" ? pageOrRoute.page : pageOrRoute;
    var productId = typeof pageOrRoute === "object" ? pageOrRoute.productId : null;
    var sections = main.querySelectorAll("[data-page]");
    var searchEl = document.getElementById("search-container");
    page = page || "home";
    sections.forEach(function (sec) {
      var show = sec.getAttribute("data-page") === page;
      sec.style.display = show ? "" : "none";
    });
    if (searchEl) searchEl.style.display = page === "shop" ? "flex" : "none";
    if (page === "shop") {
      renderProducts();
      setupShopFilters();
    }
    if (page === "product" && productId) {
      renderProductDetail(productId);
      renderRelatedProducts(productId);
    }
    var navLinks = document.querySelectorAll(".nav-link");
    var activeNav = page === "product" ? "shop" : page;
    navLinks.forEach(function (link) {
      link.classList.toggle("nav-link--active", link.getAttribute("data-nav") === activeNav);
    });
  }

  function getProductById(id) {
    return products.filter(function (p) { return p.id === id; })[0] || null;
  }

  function getProductImages(p) {
    if (p.images && Array.isArray(p.images)) return p.images;
    if (p.image) return Array.isArray(p.image) ? p.image : [p.image];
    return [];
  }

  function renderProductDetail(productId) {
    var p = getProductById(productId);
    var container = document.getElementById("product-detail-content");
    if (!container) return;
    if (!p) {
      container.innerHTML = '<p class="product-not-found">პროდუქტი ვერ მოიძებნა. <a href="#shop" data-nav="shop">დაბრუნდი მაღაზიაში</a></p>';
      return;
    }
    var images = getProductImages(p);
    var imageSrc = images.length > 0 ? images[0] : "";
    var imageAlt = p.name;
    var imagesData = JSON.stringify(images).replace(/"/g, "&quot;");
    var inCart = (state.cart[p.id] && state.cart[p.id].quantity) || 0;
    var imageGallery = "";
    if (images.length > 0) {
      imageGallery = '<div class="product-detail-gallery">';
      imageGallery += '<div class="product-detail-image-wrapper">';
      imageGallery += '<img src="' + imageSrc + '" alt="' + imageAlt + '" class="product-detail-image" data-product-id="' + p.id + '" data-images="' + imagesData + '" data-current-index="0" onerror="this.style.display=\'none\';" />';
      if (images.length > 1) {
        imageGallery += '<button type="button" class="product-image-nav product-image-prev product-detail-image-nav" data-product-id="' + p.id + '" aria-label="წინა ფოტო">‹</button>';
        imageGallery += '<button type="button" class="product-image-nav product-image-next product-detail-image-nav" data-product-id="' + p.id + '" aria-label="შემდეგი ფოტო">›</button>';
        imageGallery += '<div class="product-image-indicator product-detail-indicator">1 / ' + images.length + '</div>';
      }
      imageGallery += "</div></div>";
    } else {
      imageGallery = '<div class="product-detail-gallery"><div class="product-detail-image-wrapper"><span class="product-initial product-detail-initial">' + p.name.charAt(0).toUpperCase() + "</span></div></div>";
    }
    container.innerHTML =
      '<a href="#shop" class="product-detail-back" data-nav="shop">← მაღაზიაში დაბრუნება</a>' +
      '<div class="product-detail-layout">' +
        imageGallery +
        '<div class="product-detail-info">' +
          '<span class="product-tag product-detail-tag">' + p.badge + "</span>" +
          (p.isNew ? '<span class="product-pill product-detail-pill">ახალი</span>' : "") +
          '<h1 class="product-detail-title">' + p.name + "</h1>" +
          '<div class="product-detail-category">' + p.category + "</div>" +
          '<div class="product-detail-price">' + formatPrice(p.price) + "</div>" +
          '<p class="product-detail-description">' + p.description + "</p>" +
          '<div class="product-detail-meta">' +
            '<div class="rating">★ ' + p.rating.toFixed(1) + ' <span class="text-subtle">(' + p.reviews + " მიმოხილვა)</span></div>" +
            '<span class="text-subtle product-detail-stock">' + p.stock + "</span>" +
          "</div>" +
          '<div class="product-detail-add">' +
            '<span class="product-detail-cart-info">' + (inCart > 0 ? "კალათაში: " + inCart + " ც | " : "") + "მიტანა 1-3 დღე</span>" +
            '<button type="button" class="btn btn-primary product-detail-cta" data-add-to-cart="' + p.id + '">კალათაში დამატება ＋</button>' +
          "</div>" +
        "</div>" +
      "</div>";
    setupProductDetailEvents();
  }

  function renderRelatedProducts(excludeId) {
    var container = document.getElementById("related-products-scroll");
    if (!container) return;
    var list = products.filter(function (p) { return p.id !== excludeId; });
    var qty = state.cart;
    container.innerHTML = list.map(function (p) {
      var inCart = (qty[p.id] && qty[p.id].quantity) || 0;
      var images = getProductImages(p);
      var imageSrc = images.length > 0 ? images[0] : "";
      var initial = p.name.charAt(0).toUpperCase();
      var imagesData = images.length > 0 ? JSON.stringify(images).replace(/"/g, "&quot;") : "[]";
      var imageHtml = images.length > 0
        ? '<img src="' + imageSrc + '" alt="' + p.name + '" class="product-card-image" onerror="this.style.display=\'none\';" />'
        : '<span class="product-initial">' + initial + "</span>";
      return (
        '<a href="#product/' + p.id + '" class="related-product-card">' +
          '<div class="related-product-media">' + imageHtml + "</div>" +
          '<div class="related-product-body">' +
            '<div class="related-product-title">' + p.name + "</div>" +
            '<div class="related-product-price">' + formatPrice(p.price) + "</div>" +
            '<div class="related-product-footer">' +
              (inCart > 0 ? '<span class="related-product-cart">კალათაში: ' + inCart + " ც</span>" : "") +
              '<button type="button" class="related-product-cta" data-add-to-cart="' + p.id + '" data-stop-link>დამატება ＋</button>' +
            "</div>" +
          "</div>" +
        "</a>"
      );
    }).join("");
  }

  function setupProductDetailEvents() {
    var content = document.getElementById("product-detail-content");
    if (!content) return;
    content.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-add-to-cart]");
      if (btn) {
        e.preventDefault();
        e.stopPropagation();
        addToCart(parseInt(btn.getAttribute("data-add-to-cart"), 10));
        var productId = parseInt(btn.getAttribute("data-add-to-cart"), 10);
        renderProductDetail(productId);
        renderRelatedProducts(productId);
        return;
      }
      var navBtn = e.target.closest(".product-detail-image-nav");
      if (navBtn) {
        e.preventDefault();
        var productId = parseInt(navBtn.getAttribute("data-product-id"), 10);
        var isNext = navBtn.classList.contains("product-image-next");
        var wrapper = content.querySelector(".product-detail-image-wrapper");
        if (wrapper) {
          var img = wrapper.querySelector(".product-detail-image");
          if (img && img.hasAttribute("data-images")) {
            var imagesStr = img.getAttribute("data-images");
            var images = JSON.parse(imagesStr.replace(/&quot;/g, '"'));
            if (images.length > 1) {
              var current = parseInt(img.getAttribute("data-current-index") || "0", 10);
              var next = isNext ? (current + 1) % images.length : (current - 1 + images.length) % images.length;
              img.src = images[next];
              img.setAttribute("data-current-index", next);
              var indicator = wrapper.querySelector(".product-detail-indicator");
              if (indicator) indicator.textContent = (next + 1) + " / " + images.length;
            }
          }
        }
      }
    });
  }

  function setupRelatedProductsEvents() {
    document.addEventListener("click", function relatedProductsClick(e) {
      var scroll = document.getElementById("related-products-scroll");
      if (!scroll || !scroll.contains(e.target)) return;
      var btn = e.target.closest("[data-add-to-cart][data-stop-link]");
      if (btn) {
        e.preventDefault();
        e.stopPropagation();
        addToCart(parseInt(btn.getAttribute("data-add-to-cart"), 10));
        var hash = parseHash();
        if (hash.page === "product" && hash.productId) {
          renderProductDetail(hash.productId);
          renderRelatedProducts(hash.productId);
        }
      }
    });
  }

  function syncCartCount() {
    var countEl = document.getElementById("cart-count");
    if (!countEl) return;
    var total = 0;
    for (var k in state.cart) total += state.cart[k].quantity;
    countEl.textContent = total;
  }

  function syncCartSubtotal() {
    var subEl = document.getElementById("cart-subtotal");
    var btnEl = document.getElementById("checkout-btn");
    if (!subEl) return;
    var total = 0;
    for (var k in state.cart) total += state.cart[k].price * state.cart[k].quantity;
    subEl.textContent = formatPrice(total);
    if (btnEl) btnEl.disabled = total === 0;
  }

  function renderCart() {
    var container = document.getElementById("cart-items");
    if (!container) return;
    var keys = Object.keys(state.cart);
    if (keys.length === 0) {
      container.innerHTML = '<div class="cart-empty">კალათა ცარიელია. დაამატე პროდუქტი.</div>';
      syncCartSubtotal();
      return;
    }
    container.innerHTML = keys.map(function (id) {
      var item = state.cart[id];
      return (
        '<div class="cart-item" data-cart-id="' + id + '">' +
          '<div class="cart-item-thumb"></div>' +
          '<div class="cart-item-body">' +
            '<div class="cart-item-title">' + item.name + '</div>' +
            '<div class="cart-item-meta">' + formatPrice(item.price) + ' • კატ: ' + item.category + '</div>' +
          '</div>' +
          '<div class="cart-item-controls">' +
            '<div class="qty-control">' +
              '<button type="button" class="qty-btn" data-cart-dec="' + id + '">−</button>' +
              '<span class="qty-value">' + item.quantity + '</span>' +
              '<button type="button" class="qty-btn" data-cart-inc="' + id + '">+</button>' +
            '</div>' +
            '<div class="cart-item-price">' + formatPrice(item.price * item.quantity) + '</div>' +
          '</div>' +
        '</div>'
      );
    }).join("");
    syncCartSubtotal();
  }

  function addToCart(productId) {
    var p = products.filter(function (x) { return x.id === productId; })[0];
    if (!p) return;
    if (!state.cart[p.id]) {
      state.cart[p.id] = { id: p.id, name: p.name, price: p.price, category: p.category, quantity: 0 };
    }
    state.cart[p.id].quantity += 1;
    syncCartCount();
    renderCart();
    renderProducts();
  }

  function updateCartQty(id, delta) {
    if (!state.cart[id]) return;
    state.cart[id].quantity += delta;
    if (state.cart[id].quantity <= 0) delete state.cart[id];
    syncCartCount();
    renderCart();
    renderProducts();
  }

  function openCart() {
    var panel = document.getElementById("cart-panel");
    var back = document.getElementById("cart-backdrop");
    if (panel) { panel.classList.add("cart-panel--open"); panel.setAttribute("aria-hidden", "false"); }
    if (back) { back.classList.add("cart-backdrop--visible"); back.setAttribute("aria-hidden", "false"); }
  }

  function closeCart() {
    var panel = document.getElementById("cart-panel");
    var back = document.getElementById("cart-backdrop");
    if (panel) { panel.classList.remove("cart-panel--open"); panel.setAttribute("aria-hidden", "true"); }
    if (back) { back.classList.remove("cart-backdrop--visible"); back.setAttribute("aria-hidden", "true"); }
  }

  function setupShopFilters() {
    var filters = document.getElementById("category-filters");
    var sortSelect = document.getElementById("sort-select");
    var grid = document.getElementById("products-grid");
    if (filters) {
      filters.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-category]");
        if (!btn) return;
        state.category = btn.getAttribute("data-category");
        filters.querySelectorAll(".chip").forEach(function (c) { c.classList.toggle("chip--active", c === btn); });
        renderProducts();
      });
    }
    if (sortSelect) {
      sortSelect.addEventListener("change", function () {
        state.sort = sortSelect.value;
        renderProducts();
      });
    }
    if (grid) {
      grid.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-add-to-cart]");
        if (btn) {
          e.preventDefault();
          e.stopPropagation();
          addToCart(parseInt(btn.getAttribute("data-add-to-cart"), 10));
          return;
        }
        
        // Image navigation buttons
        var navBtn = e.target.closest(".product-image-nav");
        if (navBtn) {
          e.preventDefault();
          e.stopPropagation();
          var productId = parseInt(navBtn.getAttribute("data-product-id"), 10);
          var isNext = navBtn.classList.contains("product-image-next");
          var media = navBtn.closest(".product-media");
          if (media) {
            var img = media.querySelector(".product-image");
            if (img && img.hasAttribute("data-images")) {
              var imagesStr = img.getAttribute("data-images");
              var images = JSON.parse(imagesStr.replace(/&quot;/g, '"'));
              if (images.length > 1) {
                var current = parseInt(img.getAttribute("data-current-index") || "0", 10);
                var next = isNext ? (current + 1) % images.length : (current - 1 + images.length) % images.length;
                img.src = images[next];
                img.setAttribute("data-current-index", next);
                var indicator = media.querySelector(".product-image-indicator");
                if (indicator) {
                  indicator.textContent = (next + 1) + " / " + images.length;
                }
              }
            }
          }
          return;
        }
      });
    }
  }

  function parseHash() {
    var hash = (window.location.hash || "#home").slice(1);
    var parts = hash.toLowerCase().split("/");
    if (parts[0] === "product" && parts[1]) {
      var pid = parseInt(parts[1], 10);
      return { page: "product", productId: isNaN(pid) ? null : pid };
    }
    return { page: hash || "home", productId: null };
  }

  function init() {
    var route = parseHash();
    showPage(route);
    renderCart();
    syncCartCount();

    document.addEventListener("click", function (e) {
      var nav = e.target.closest("[data-nav]");
      if (nav) {
        e.preventDefault();
        var page = nav.getAttribute("data-nav");
        if (page) {
          window.location.hash = page;
          showPage(page);
        }
        return;
      }
      if (e.target.id === "cart-toggle" || e.target.closest("#cart-toggle")) { openCart(); return; }
      if (e.target.id === "cart-close" || e.target.closest("#cart-close")) { closeCart(); return; }
      if (e.target.id === "cart-backdrop") { closeCart(); return; }
      var inc = e.target.closest("[data-cart-inc]");
      var dec = e.target.closest("[data-cart-dec]");
      if (inc) updateCartQty(inc.getAttribute("data-cart-inc"), 1);
      if (dec) updateCartQty(dec.getAttribute("data-cart-dec"), -1);
    });

    document.getElementById("search-input").addEventListener("input", function () {
      state.search = this.value;
      renderProducts();
    });

    window.addEventListener("hashchange", function () {
      showPage(parseHash());
    });

    setupRelatedProductsEvents();

    var form = document.getElementById("contact-form");
    if (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        alert("გმადლობთ! დაგიკავშირდებით მალე.");
        form.reset();
      });
    }

    /* Theme: day / night */
    var themeToggle = document.getElementById("theme-toggle");
    var saved = localStorage.getItem("theme");
    if (saved === "night" || saved === "day") {
      document.body.setAttribute("data-theme", saved);
    }
    if (themeToggle) {
      themeToggle.addEventListener("click", function () {
        var current = document.body.getAttribute("data-theme") || "day";
        var next = current === "day" ? "night" : "day";
        document.body.setAttribute("data-theme", next);
        localStorage.setItem("theme", next);
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
