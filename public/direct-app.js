// Archivo generado desde src/. No editar manualmente.
(function () {
  const modules = {
"src/App.jsx": function(module, exports, require, React) {
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = App;
const react_1 = require("react");
const react_router_dom_1 = require("react-router-dom");
const Navbar_jsx_1 = __importDefault(require("./components/Navbar.jsx"));
const Status_jsx_1 = __importDefault(require("./components/Status.jsx"));
const Catalog_jsx_1 = __importDefault(require("./pages/Catalog.jsx"));
const Favorites_jsx_1 = __importDefault(require("./pages/Favorites.jsx"));
const ProductDetail_jsx_1 = __importDefault(require("./pages/ProductDetail.jsx"));
const useProducts_js_1 = __importDefault(require("./hooks/useProducts.js"));
const FAVORITES_KEY = 'vitrina-favorites';
function readFavorites() {
    try {
        const saved = JSON.parse(localStorage.getItem(FAVORITES_KEY) || '[]');
        return Array.isArray(saved) ? [...new Set(saved.filter(Number.isInteger))] : [];
    }
    catch {
        return [];
    }
}
function App() {
    const { products, loading, error, retry } = (0, useProducts_js_1.default)();
    const [favorites, setFavorites] = (0, react_1.useState)(readFavorites);
    const { pathname } = (0, react_router_dom_1.useLocation)();
    (0, react_1.useEffect)(() => {
        try {
            localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
        }
        catch { /* Los favoritos siguen disponibles en memoria. */ }
    }, [favorites]);
    (0, react_1.useEffect)(() => { window.scrollTo(0, 0); }, [pathname]);
    function toggleFavorite(id) {
        setFavorites((previous) => previous.includes(id) ? previous.filter((value) => value !== id) : [...previous, id]);
    }
    const pageProps = { products, favorites, onToggle: toggleFavorite };
    return (React.createElement(React.Fragment, null,
        React.createElement("a", { className: "skip-link", href: "#contenido", onClick: (event) => { event.preventDefault(); document.getElementById('contenido')?.focus(); } }, "Saltar al contenido"),
        React.createElement(Navbar_jsx_1.default, { favoritesCount: favorites.length }),
        React.createElement("main", { id: "contenido", className: "main-container", tabIndex: -1 }, loading ? React.createElement(Status_jsx_1.default, { title: "Cargando productos...", message: "Consultando el cat\u00E1logo." }) :
            error ? React.createElement(Status_jsx_1.default, { error: true, title: "No se pudo cargar el cat\u00E1logo", message: error, action: retry, actionText: "Reintentar" }) :
                products.length === 0 ? React.createElement(Status_jsx_1.default, { title: "Cat\u00E1logo vac\u00EDo", message: "La API no devolvi\u00F3 productos.", action: retry, actionText: "Volver a consultar" }) : (React.createElement(react_router_dom_1.Routes, null,
                    React.createElement(react_router_dom_1.Route, { path: "/", element: React.createElement(Catalog_jsx_1.default, { ...pageProps }) }),
                    React.createElement(react_router_dom_1.Route, { path: "/favoritos", element: React.createElement(Favorites_jsx_1.default, { ...pageProps }) }),
                    React.createElement(react_router_dom_1.Route, { path: "/producto/:id", element: React.createElement(ProductDetail_jsx_1.default, { ...pageProps }) }),
                    React.createElement(react_router_dom_1.Route, { path: "*", element: React.createElement("div", { className: "status" },
                            React.createElement("h1", null, "P\u00E1gina no encontrada"),
                            React.createElement(react_router_dom_1.Link, { className: "primary-button", to: "/" }, "Ir al cat\u00E1logo")) })))),
        React.createElement("footer", { className: "site-footer" },
            React.createElement("span", null, "Vitrina \u00B7 Cat\u00E1logo de pr\u00E1ctica"),
            React.createElement("span", null, "Datos de DummyJSON \u00B7 Precios en USD"))));
}

},
"src/components/Filters.jsx": function(module, exports, require, React) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = Filters;
const catalog_js_1 = require("../utils/catalog.js");
function Filters({ filters, categories, onChange, onReset }) {
    return (React.createElement("section", { className: "filters", "aria-label": "Filtros del cat\u00E1logo" },
        React.createElement("label", { className: "search-field" },
            "Buscar producto",
            React.createElement("input", { type: "search", value: filters.search, placeholder: "Ej. perfume, laptop...", onChange: (event) => onChange('search', event.target.value) })),
        React.createElement("label", null,
            "Categor\u00EDa",
            React.createElement("select", { value: filters.category, onChange: (event) => onChange('category', event.target.value) },
                React.createElement("option", { value: "" }, "Todas las categor\u00EDas"),
                categories.map((category) => React.createElement("option", { key: category, value: category }, (0, catalog_js_1.categoryLabel)(category))))),
        React.createElement("label", null,
            "Ordenar por",
            React.createElement("select", { value: filters.order, onChange: (event) => onChange('order', event.target.value) },
                React.createElement("option", { value: "default" }, "Orden original"),
                React.createElement("option", { value: "price-asc" }, "Menor precio"),
                React.createElement("option", { value: "price-desc" }, "Mayor precio"),
                React.createElement("option", { value: "name" }, "Nombre (A-Z)"))),
        React.createElement("button", { type: "button", className: "reset-button", onClick: onReset }, "Limpiar filtros")));
}

},
"src/components/Navbar.jsx": function(module, exports, require, React) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = Navbar;
const react_router_dom_1 = require("react-router-dom");
function Navbar({ favoritesCount }) {
    return (React.createElement("header", { className: "site-header" },
        React.createElement("div", { className: "header-inner" },
            React.createElement(react_router_dom_1.Link, { className: "brand", to: "/", "aria-label": "Vitrina, inicio" },
                React.createElement("span", { className: "brand-mark", "aria-hidden": "true" }, "V"),
                "Vitrina",
                React.createElement("span", { className: "brand-dot" }, ".")),
            React.createElement("nav", { "aria-label": "Navegaci\u00F3n principal" },
                React.createElement(react_router_dom_1.NavLink, { to: "/", end: true }, "Cat\u00E1logo"),
                React.createElement(react_router_dom_1.NavLink, { to: "/favoritos" },
                    "Favoritos ",
                    React.createElement("span", { className: "count" }, favoritesCount))))));
}

},
"src/components/ProductCard.jsx": function(module, exports, require, React) {
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = ProductCard;
const react_router_dom_1 = require("react-router-dom");
const catalog_js_1 = require("../utils/catalog.js");
const ProductImage_jsx_1 = __importDefault(require("./ProductImage.jsx"));
function ProductCard({ product, favorite, onToggle }) {
    return (React.createElement("article", { className: "product-card" },
        React.createElement("div", { className: "product-picture" },
            React.createElement(react_router_dom_1.Link, { to: `/producto/${product.id}`, "aria-label": `Ver ${product.title}` },
                React.createElement(ProductImage_jsx_1.default, { key: product.thumbnail, src: product.thumbnail, alt: product.title })),
            React.createElement("button", { type: "button", className: `heart ${favorite ? 'selected' : ''}`, "aria-label": `${favorite ? 'Quitar de' : 'Agregar a'} favoritos: ${product.title}`, "aria-pressed": favorite, onClick: () => onToggle(product.id) },
                React.createElement("span", { "aria-hidden": "true" }, favorite ? '♥' : '♡'))),
        React.createElement("div", { className: "product-content" },
            React.createElement("p", { className: "category" }, (0, catalog_js_1.categoryLabel)(product.category)),
            React.createElement("h2", null,
                React.createElement(react_router_dom_1.Link, { to: `/producto/${product.id}` }, product.title)),
            React.createElement("div", { className: "product-meta" },
                React.createElement("strong", null, (0, catalog_js_1.formatPrice)(product.price)),
                React.createElement("span", { className: product.stock > 0 ? 'stock' : 'out-of-stock' }, product.stock > 0 ? `${product.stock} disponibles` : 'Agotado')),
            React.createElement(react_router_dom_1.Link, { className: "details-link", to: `/producto/${product.id}` },
                "Ver detalles ",
                React.createElement("span", { "aria-hidden": "true" }, "\u2192")))));
}

},
"src/components/ProductGrid.jsx": function(module, exports, require, React) {
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = ProductGrid;
const ProductCard_jsx_1 = __importDefault(require("./ProductCard.jsx"));
function ProductGrid({ products, favorites, onToggle }) {
    return (React.createElement("div", { className: "product-grid" }, products.map((product) => (React.createElement(ProductCard_jsx_1.default, { key: product.id, product: product, favorite: favorites.includes(product.id), onToggle: onToggle })))));
}

},
"src/components/ProductImage.jsx": function(module, exports, require, React) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = ProductImage;
const react_1 = require("react");
function ProductImage({ src, alt, eager = false }) {
    const [failed, setFailed] = (0, react_1.useState)(false);
    return src && !failed ? (React.createElement("img", { src: src, alt: alt, loading: eager ? 'eager' : 'lazy', onError: () => setFailed(true) })) : (React.createElement("span", { className: "image-placeholder", role: "img", "aria-label": `Imagen no disponible: ${alt}` }, "Imagen no disponible"));
}

},
"src/components/Status.jsx": function(module, exports, require, React) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = Status;
function Status({ title, message, error = false, action, actionText }) {
    return (React.createElement("div", { className: "status", role: error ? 'alert' : 'status' },
        React.createElement("h2", null, title),
        message && React.createElement("p", null, message),
        action && React.createElement("button", { className: "primary-button", type: "button", onClick: action }, actionText)));
}

},
"src/hooks/useProducts.js": function(module, exports, require, React) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = useProducts;
const react_1 = require("react");
const products_js_1 = require("../services/products.js");
function useProducts() {
    const [products, setProducts] = (0, react_1.useState)([]);
    const [loading, setLoading] = (0, react_1.useState)(true);
    const [error, setError] = (0, react_1.useState)('');
    const [attempt, setAttempt] = (0, react_1.useState)(0);
    (0, react_1.useEffect)(() => {
        const controller = new AbortController();
        let active = true;
        setLoading(true);
        setError('');
        (0, products_js_1.getProducts)(controller.signal)
            .then((data) => { if (active)
            setProducts(data); })
            .catch((err) => {
            if (active && err.name !== 'AbortError') {
                setProducts([]);
                setError('No se pudieron cargar los productos. Revisa tu conexión e intenta nuevamente.');
            }
        })
            .finally(() => { if (active)
            setLoading(false); });
        return () => {
            active = false;
            controller.abort();
        };
    }, [attempt]);
    return { products, loading, error, retry: () => setAttempt((value) => value + 1) };
}

},
"src/main.jsx": function(module, exports, require, React) {
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importDefault(require("react"));
const client_1 = require("react-dom/client");
const react_router_dom_1 = require("react-router-dom");
const App_jsx_1 = __importDefault(require("./App.jsx"));
require("./styles.css");
class ErrorBoundary extends react_1.default.Component {
    constructor() {
        super(...arguments);
        this.state = { failed: false };
    }
    static getDerivedStateFromError() { return { failed: true }; }
    render() {
        if (this.state.failed) {
            return react_1.default.createElement("section", { className: "startup", role: "alert" },
                react_1.default.createElement("h1", null, "No se pudo iniciar Vitrina"),
                react_1.default.createElement("p", null, "Recarga la p\u00E1gina o inicia el servidor local con INICIAR_VITRINA.bat."),
                react_1.default.createElement("button", { onClick: () => window.location.reload() }, "Reintentar"));
        }
        return this.props.children;
    }
}
(0, client_1.createRoot)(document.getElementById('root')).render(react_1.default.createElement(react_1.default.StrictMode, null,
    react_1.default.createElement(ErrorBoundary, null,
        react_1.default.createElement(react_router_dom_1.HashRouter, null,
            react_1.default.createElement(App_jsx_1.default, null)))));

},
"src/pages/Catalog.jsx": function(module, exports, require, React) {
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = Catalog;
const react_1 = require("react");
const Filters_jsx_1 = __importDefault(require("../components/Filters.jsx"));
const ProductGrid_jsx_1 = __importDefault(require("../components/ProductGrid.jsx"));
const Status_jsx_1 = __importDefault(require("../components/Status.jsx"));
const catalog_js_1 = require("../utils/catalog.js");
const initialFilters = { search: '', category: '', order: 'default' };
const PAGE_SIZE = 12;
function Catalog({ products, favorites, onToggle }) {
    const [filters, setFilters] = (0, react_1.useState)(initialFilters);
    const [visibleCount, setVisibleCount] = (0, react_1.useState)(PAGE_SIZE);
    const filtered = (0, catalog_js_1.filterProducts)(products, filters);
    const visible = filtered.slice(0, visibleCount);
    function changeFilter(name, value) {
        setFilters((previous) => ({ ...previous, [name]: value }));
        setVisibleCount(PAGE_SIZE);
    }
    function resetFilters() {
        setFilters(initialFilters);
        setVisibleCount(PAGE_SIZE);
    }
    return (React.createElement(React.Fragment, null,
        React.createElement("section", { className: "hero" },
            React.createElement("div", null,
                React.createElement("p", { className: "eyebrow" }, "EXPLORA A TU RITMO"),
                React.createElement("h1", null, "Encuentra algo que te guste."),
                React.createElement("p", null, "Explora el cat\u00E1logo, compara precios y guarda tus productos favoritos.")),
            React.createElement("div", { className: "hero-art", "aria-hidden": "true" },
                React.createElement("span", null, "V"),
                React.createElement("span", null, "\u2661"))),
        React.createElement(Filters_jsx_1.default, { filters: filters, categories: (0, catalog_js_1.getCategories)(products), onChange: changeFilter, onReset: resetFilters }),
        React.createElement("div", { className: "results-bar" },
            React.createElement("h2", null, "Productos"),
            React.createElement("p", { "aria-live": "polite" },
                visible.length,
                " de ",
                filtered.length,
                " productos")),
        filtered.length === 0 ? (React.createElement(Status_jsx_1.default, { title: "No hay resultados", message: "Prueba otro nombre o cambia la categor\u00EDa.", action: resetFilters, actionText: "Limpiar filtros" })) : (React.createElement(React.Fragment, null,
            React.createElement(ProductGrid_jsx_1.default, { products: visible, favorites: favorites, onToggle: onToggle }),
            visibleCount < filtered.length && React.createElement("div", { className: "more-wrap" },
                React.createElement("button", { className: "primary-button", type: "button", onClick: () => setVisibleCount((value) => value + PAGE_SIZE) }, "Ver m\u00E1s productos"))))));
}

},
"src/pages/Favorites.jsx": function(module, exports, require, React) {
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = Favorites;
const react_router_dom_1 = require("react-router-dom");
const ProductGrid_jsx_1 = __importDefault(require("../components/ProductGrid.jsx"));
function Favorites({ products, favorites, onToggle }) {
    const saved = products.filter((product) => favorites.includes(product.id));
    return (React.createElement(React.Fragment, null,
        React.createElement("section", { className: "page-heading" },
            React.createElement("p", { className: "eyebrow" }, "TU SELECCI\u00D3N"),
            React.createElement("h1", null, "Mis favoritos"),
            React.createElement("p", null, "Productos que guardaste para volver a consultar despu\u00E9s.")),
        saved.length ? React.createElement(React.Fragment, null,
            React.createElement("p", { className: "results-count", "aria-live": "polite" },
                saved.length,
                " productos guardados"),
            React.createElement(ProductGrid_jsx_1.default, { products: saved, favorites: favorites, onToggle: onToggle })) : (React.createElement("div", { className: "status" },
            React.createElement("h2", null, "Todav\u00EDa no tienes favoritos"),
            React.createElement("p", null, "Presiona el coraz\u00F3n de un producto para guardarlo aqu\u00ED."),
            React.createElement(react_router_dom_1.Link, { className: "primary-button", to: "/" }, "Explorar cat\u00E1logo")))));
}

},
"src/pages/ProductDetail.jsx": function(module, exports, require, React) {
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = ProductDetail;
const react_router_dom_1 = require("react-router-dom");
const ProductImage_jsx_1 = __importDefault(require("../components/ProductImage.jsx"));
const catalog_js_1 = require("../utils/catalog.js");
function ProductDetail({ products, favorites, onToggle }) {
    const { id } = (0, react_router_dom_1.useParams)();
    const product = products.find((item) => String(item.id) === id);
    if (!product) {
        return React.createElement("div", { className: "status" },
            React.createElement("h1", null, "Producto no encontrado"),
            React.createElement("p", null, "El producto no est\u00E1 disponible en el cat\u00E1logo."),
            React.createElement(react_router_dom_1.Link, { className: "primary-button", to: "/" }, "Volver al cat\u00E1logo"));
    }
    const favorite = favorites.includes(product.id);
    const image = product.images?.[0] || product.thumbnail;
    return (React.createElement(React.Fragment, null,
        React.createElement(react_router_dom_1.Link, { className: "back-link", to: "/" }, "\u2190 Volver al cat\u00E1logo"),
        React.createElement("article", { className: "detail" },
            React.createElement("div", { className: "detail-image" },
                React.createElement(ProductImage_jsx_1.default, { key: image, src: image, alt: product.title, eager: true })),
            React.createElement("div", { className: "detail-content" },
                React.createElement("p", { className: "eyebrow" }, (0, catalog_js_1.categoryLabel)(product.category)),
                React.createElement("h1", null, product.title),
                React.createElement("p", { className: "detail-price" },
                    (0, catalog_js_1.formatPrice)(product.price),
                    " ",
                    React.createElement("span", null, "USD")),
                React.createElement("p", { className: "detail-description", lang: "en" }, product.description),
                React.createElement("dl", { className: "facts" },
                    React.createElement("div", null,
                        React.createElement("dt", null, "Disponibilidad"),
                        React.createElement("dd", null, product.stock > 0 ? `${product.stock} unidades` : 'Agotado')),
                    React.createElement("div", null,
                        React.createElement("dt", null, "Marca"),
                        React.createElement("dd", null, product.brand || 'No especificada')),
                    React.createElement("div", null,
                        React.createElement("dt", null, "Valoraci\u00F3n"),
                        React.createElement("dd", null, typeof product.rating === 'number' ? `${product.rating.toFixed(1)} / 5` : 'No disponible'))),
                React.createElement("button", { type: "button", className: "primary-button", "aria-pressed": favorite, onClick: () => onToggle(product.id) }, favorite ? '♥ Quitar de favoritos' : '♡ Guardar en favoritos')))));
}

},
"src/services/products.js": function(module, exports, require, React) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.API_URL = void 0;
exports.getProducts = getProducts;
exports.API_URL = 'https://dummyjson.com/products?limit=0';
async function getProducts(signal, fetcher = fetch) {
    const response = await fetcher(exports.API_URL, { signal });
    if (!response.ok) {
        throw new Error(`No se pudo consultar el catálogo (HTTP ${response.status}).`);
    }
    const data = await response.json();
    if (!Array.isArray(data?.products)) {
        throw new Error('La respuesta del catálogo no tiene el formato esperado.');
    }
    return data.products;
}

},
"src/utils/catalog.js": function(module, exports, require, React) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getCategories = getCategories;
exports.filterProducts = filterProducts;
exports.formatPrice = formatPrice;
exports.categoryLabel = categoryLabel;
function getCategories(products) {
    return [...new Set(products.map((product) => product.category))].sort();
}
function filterProducts(products, { search = '', category = '', order = 'default' } = {}) {
    const term = search.trim().toLowerCase();
    const result = products.filter((product) => {
        const matchesSearch = product.title.toLowerCase().includes(term);
        return matchesSearch && (!category || product.category === category);
    });
    if (order === 'price-asc')
        result.sort((a, b) => a.price - b.price);
    if (order === 'price-desc')
        result.sort((a, b) => b.price - a.price);
    if (order === 'name')
        result.sort((a, b) => a.title.localeCompare(b.title));
    return result;
}
function formatPrice(price) {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(price);
}
const categoryNames = {
    beauty: 'Belleza', fragrances: 'Fragancias', furniture: 'Muebles', groceries: 'Alimentos',
    'home-decoration': 'Decoración', 'kitchen-accessories': 'Cocina', laptops: 'Computadoras',
    'mens-shirts': 'Camisas de hombre', 'mens-shoes': 'Calzado de hombre', 'mens-watches': 'Relojes de hombre',
    'mobile-accessories': 'Accesorios móviles', motorcycle: 'Motocicletas', 'skin-care': 'Cuidado de la piel',
    smartphones: 'Teléfonos', 'sports-accessories': 'Deportes', sunglasses: 'Gafas de sol',
    tablets: 'Tabletas', tops: 'Blusas', vehicle: 'Vehículos', 'womens-bags': 'Bolsos',
    'womens-dresses': 'Vestidos', 'womens-jewellery': 'Joyería', 'womens-shoes': 'Calzado de mujer',
    'womens-watches': 'Relojes de mujer',
};
function categoryLabel(category) {
    return categoryNames[category] || category.replaceAll('-', ' ');
}

}
  };
  const cache = {};
  function resolve(from, request) {
    const parts = from.split('/'); parts.pop();
    for (const segment of request.split('/')) {
      if (segment === '..') parts.pop();
      else if (segment !== '.') parts.push(segment);
    }
    return parts.join('/');
  }
  function load(id) {
    if (id === 'react') return window.React;
    if (id === 'react-dom/client') return window.ReactDOM;
    if (id === 'react-router-dom') return window.ReactRouterDOM;
    if (id.endsWith('.css')) return {};
    if (cache[id]) return cache[id].exports;
    if (!modules[id]) throw new Error('Modulo no encontrado: ' + id);
    const module = { exports: {} }; cache[id] = module;
    modules[id](module, module.exports, name => load(name.startsWith('.') ? resolve(id, name) : name), window.React);
    return module.exports;
  }
  try { load('src/main.jsx'); } catch (error) { console.error(error); window.showStartupError(); }
})();
