"use client"

import Image from "next/image"
import Link from "next/link"
import { useMemo, useState } from "react"
import {
  Bell,
  ChartNoAxesColumnIncreasing,
  ChefHat,
  CircleHelp,
  Clock3,
  Leaf,
  PanelsTopLeft,
  Plus,
  ReceiptText,
  Search,
  Settings2,
  ShoppingBag,
  SlidersHorizontal,
  UtensilsCrossed,
} from "lucide-react"
import { OrderPanel } from "@/components/pos-demo/order-panel"
import {
  initialMenu,
  initialOrders,
  menuCategories,
  CartLine,
  KitchenOrder,
  MenuItem,
  OrderStatus,
  RestaurantFees,
  defaultFees,
  formatKes,
} from "@/components/pos-demo/pos-data"
import {
  KitchenView,
  MenuManagementView,
  OrdersView,
  ReportsView,
  SettingsView,
} from "@/components/pos-demo/pos-secondary-views"

type ViewKey = "pos" | "kitchen" | "orders" | "menu" | "reports" | "settings"

const navigation: { id: ViewKey; label: string; icon: typeof PanelsTopLeft }[] = [
  { id: "pos", label: "New order", icon: PanelsTopLeft },
  { id: "kitchen", label: "Kitchen", icon: ChefHat },
  { id: "orders", label: "Orders", icon: ReceiptText },
  { id: "menu", label: "Menu", icon: UtensilsCrossed },
  { id: "reports", label: "Reports", icon: ChartNoAxesColumnIncreasing },
  { id: "settings", label: "Settings", icon: Settings2 },
]

const viewCopy: Record<ViewKey, { title: string; description: string }> = {
  pos: { title: "Take an order", description: "Find a favourite, build a ticket, and keep service moving." },
  kitchen: { title: "Kitchen display", description: "A clear view of every ticket in the pass." },
  orders: { title: "Order history", description: "Keep today's service at a glance." },
  menu: { title: "Your menu", description: "A tidy view of dishes and what's available today." },
  reports: { title: "Today, in numbers", description: "A simple pulse check for the restaurant." },
  settings: { title: "Service settings", description: "Fine-tune the details that shape each ticket." },
}

function MenuItemCard({ item, onAdd }: { item: MenuItem; onAdd: (item: MenuItem) => void }) {
  return (
    <button
      className={`menu-item-card ${item.available ? "" : "is-unavailable"}`}
      type="button"
      onClick={() => item.available && onAdd(item)}
      disabled={!item.available}
      aria-label={item.available ? `Add ${item.name}, ${formatKes(item.price)}` : `${item.name}, currently unavailable`}
    >
      <span className="menu-card-photo">
        <Image src={item.image} alt="" fill loading={item.id === "burger-smash" ? "eager" : "lazy"} sizes="(max-width: 640px) 45vw, (max-width: 1080px) 28vw, 18vw" />
        {item.badge && <span className="menu-item-badge">{item.badge}</span>}
        <span className="menu-card-add"><Plus aria-hidden="true" /></span>
      </span>
      <span className="menu-card-copy">
        <span className="menu-card-title-row"><strong>{item.name}</strong></span>
        <span className="menu-card-description">{item.description}</span>
        <span className="menu-card-price">{formatKes(item.price)}</span>
      </span>
    </button>
  )
}

export function PosWorkspace() {
  const [activeView, setActiveView] = useState<ViewKey>("pos")
  const [menu, setMenu] = useState<MenuItem[]>(initialMenu)
  const [orders, setOrders] = useState<KitchenOrder[]>(initialOrders)
  const [cart, setCart] = useState<CartLine[]>(() => [
    { product: initialMenu[0], quantity: 1, note: "" },
    { product: initialMenu[2], quantity: 1, note: "" },
    { product: initialMenu[9], quantity: 2, note: "" },
  ])
  const [fees, setFees] = useState<RestaurantFees>(defaultFees)
  const [search, setSearch] = useState("")
  const [category, setCategory] = useState("All items")
  const [availableOnly, setAvailableOnly] = useState(false)
  const [notice, setNotice] = useState("")

  const currentView = viewCopy[activeView]
  const nextOrderNumber = String(Math.max(1040, ...orders.map((order) => Number(order.id))) + 1)
  const kitchenCount = orders.filter((order) => ["new", "preparing", "ready"].includes(order.status)).length
  const visibleMenu = useMemo(() => {
    const query = search.trim().toLowerCase()
    return menu.filter((item) => {
      const matchesCategory = category === "All items" || item.category === category
      const matchesSearch = !query || `${item.name} ${item.category} ${item.description}`.toLowerCase().includes(query)
      const matchesAvailability = !availableOnly || item.available
      return matchesCategory && matchesSearch && matchesAvailability
    })
  }, [availableOnly, category, menu, search])

  function addToCart(product: MenuItem) {
    setCart((current) => {
      const existing = current.find((line) => line.product.id === product.id)
      if (existing) {
        return current.map((line) => line.product.id === product.id ? { ...line, quantity: line.quantity + 1 } : line)
      }
      return [...current, { product, quantity: 1, note: "" }]
    })
    setNotice("")
  }

  function changeQuantity(id: string, quantity: number) {
    setCart((current) => quantity <= 0
      ? current.filter((line) => line.product.id !== id)
      : current.map((line) => line.product.id === id ? { ...line, quantity: Math.min(99, quantity) } : line))
  }

  function changeItemNote(id: string, note: string) {
    setCart((current) => current.map((line) => line.product.id === id ? { ...line, note } : line))
  }

  function stageOrder(details: {
    type: "Dine in" | "Takeaway" | "Delivery"
    table?: string
    guests?: number
    customer?: string
    phone?: string
    address?: string
    total: number
  }) {
    const time = new Date().toLocaleTimeString("en-KE", { hour: "numeric", minute: "2-digit" })
    const newOrder: KitchenOrder = {
      id: nextOrderNumber,
      status: "new",
      type: details.type,
      table: details.table,
      guests: details.guests,
      customer: details.customer,
      phone: details.phone,
      address: details.address,
      items: cart.map((line) => ({ name: line.product.name, quantity: line.quantity, note: line.note || undefined })),
      total: details.total,
      time,
    }
    setOrders((current) => [newOrder, ...current])
    setCart([])
    setNotice(`Order #${newOrder.id} staged in this preview only. It hasn't been saved.`)
  }

  function updateOrderStatus(id: string, status: OrderStatus) {
    setOrders((current) => current.map((order) => order.id === id ? { ...order, status } : order))
  }

  function toggleAvailability(id: string) {
    setMenu((current) => current.map((item) => item.id === id ? { ...item, available: !item.available } : item))
  }

  return (
    <div className="pos-app-shell">
      <aside className="app-sidebar" aria-label="Main navigation">
        <a className="brand-lockup" href="#pos" onClick={(event) => { event.preventDefault(); setActiveView("pos") }}>
          <span className="brand-mark"><Leaf aria-hidden="true" /></span>
          <span className="brand-wordmark"><strong>Kijani</strong><small>RESTAURANT OS</small></span>
        </a>

        <div className="sidebar-section-label">WORKSPACE</div>
        <nav className="primary-navigation">
          {navigation.map((item) => {
            const Icon = item.icon
            return (
              <button
                className={`sidebar-link ${activeView === item.id ? "active" : ""}`}
                type="button"
                key={item.id}
                onClick={() => { setActiveView(item.id); setNotice("") }}
                aria-current={activeView === item.id ? "page" : undefined}
                title={item.label}
              >
                <Icon aria-hidden="true" />
                <span>{item.label}</span>
                {item.id === "kitchen" && kitchenCount > 0 && <span className="nav-count">{kitchenCount}</span>}
              </button>
            )
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="shift-card">
            <div className="shift-card-top"><span className="shift-live-dot" /> Lunch shift</div>
            <p>Preview workspace</p>
            <div className="shift-progress"><span /></div>
            <div className="shift-card-foot"><span>Today&apos;s sales</span><strong>KSh 48,250</strong></div>
          </div>
          <button className="help-link" type="button" onClick={() => setNotice("Help and support will be connected with the app backend.")}>
            <CircleHelp aria-hidden="true" /><span>Help & support</span>
          </button>
          <button className="staff-profile" type="button" onClick={() => setNotice("Staff accounts will be connected when authentication is added.")}>
            <span className="staff-avatar">WN</span>
            <span className="staff-info"><strong>Wanjiku N.</strong><small>Shift lead</small></span>
            <span className="profile-dot" aria-hidden="true" />
          </button>
        </div>
      </aside>

      <div className="app-main-column">
        <header className="app-topbar">
          <div className="topbar-location"><span className="location-mark"><Leaf aria-hidden="true" /></span><span><strong>Karibu Kitchen</strong><small>Westlands, Nairobi</small></span></div>
          <div className="topbar-right">
            <Link className="preview-label" href="/demos" aria-label="Exit preview and return to all demos"><span /> VISUAL PREVIEW · EXIT DEMO</Link>
            <button className="topbar-icon-button" type="button" aria-label="Notifications" onClick={() => setNotice("You're all caught up.")}><Bell aria-hidden="true" /><span className="notification-dot" /></button>
            <span className="topbar-divider" />
            <button className="topbar-user" type="button" onClick={() => setNotice("Staff accounts will be connected when authentication is added.")}>
              <span className="topbar-avatar">WN</span><span>Wanjiku</span>
            </button>
          </div>
        </header>

        <main className="workspace-content">
          <div className="page-heading-row">
            <div className="page-heading-copy">
              <p className="page-eyebrow">LUNCH SERVICE · WESTLANDS</p>
              <h1>{currentView.title}</h1>
              <p>{currentView.description}</p>
            </div>
            <div className="page-heading-actions">
              <div className="service-status"><span /> Service open</div>
              <div className="staff-stack" aria-label="Two team members on shift"><span>WN</span><span>JM</span><small>+1</small></div>
            </div>
          </div>

          {notice && (
            <div className="workspace-notice" role="status">
              <span className="notice-check"><Clock3 aria-hidden="true" /></span>
              <span>{notice}</span>
              <button type="button" aria-label="Dismiss notice" onClick={() => setNotice("")}>×</button>
            </div>
          )}

          {activeView === "pos" && (
            <div className="pos-workspace-grid">
              <section className="menu-workspace" aria-label="Menu catalog">
                <div className="catalog-toolbar">
                  <label className="menu-search-field">
                    <Search aria-hidden="true" />
                    <span className="sr-only">Search menu</span>
                    <input
                      value={search}
                      onChange={(event) => setSearch(event.target.value)}
                      placeholder="Search dishes or ingredients"
                      type="search"
                    />
                    <kbd>⌘ K</kbd>
                  </label>
                  <button
                    className={`filter-button ${availableOnly ? "is-active" : ""}`}
                    type="button"
                    aria-pressed={availableOnly}
                    onClick={() => setAvailableOnly((value) => !value)}
                  >
                    <SlidersHorizontal aria-hidden="true" /><span>Available</span>
                  </button>
                </div>

                <div className="category-tabs" role="group" aria-label="Filter menu by category">
                  {menuCategories.map((item) => (
                    <button
                      key={item}
                      type="button"
                      className={`category-tab ${category === item ? "active" : ""}`}
                      aria-pressed={category === item}
                      onClick={() => setCategory(item)}
                    >
                      {item}
                    </button>
                  ))}
                </div>

                <div className="catalog-section-heading">
                  <div><h2>{category === "All items" ? "Explore the menu" : category}</h2><span>{visibleMenu.length} dishes</span></div>
                  <span className="catalog-swipe-hint">Tap a dish to add</span>
                </div>

                {visibleMenu.length ? (
                  <div className="menu-items-grid">
                    {visibleMenu.map((item) => <MenuItemCard key={item.id} item={item} onAdd={addToCart} />)}
                  </div>
                ) : (
                  <div className="menu-search-empty"><Search aria-hidden="true" /><strong>No dishes found</strong><span>Try another search or category.</span></div>
                )}
                <div className="catalog-footer"><span><ShoppingBag aria-hidden="true" /> Menu prices shown in Kenyan shillings</span><button type="button" onClick={() => setActiveView("menu")}>Manage menu <span aria-hidden="true">→</span></button></div>
              </section>

              <OrderPanel
                lines={cart}
                fees={fees}
                orderNumber={nextOrderNumber}
                onQuantityChange={changeQuantity}
                onNoteChange={changeItemNote}
                onSendToKitchen={stageOrder}
              />
            </div>
          )}

          {activeView === "kitchen" && <KitchenView orders={orders} onStatusChange={updateOrderStatus} />}
          {activeView === "orders" && <OrdersView orders={orders} />}
          {activeView === "menu" && <MenuManagementView items={menu} onAvailabilityChange={toggleAvailability} />}
          {activeView === "reports" && <ReportsView />}
          {activeView === "settings" && <SettingsView fees={fees} onFeesChange={setFees} />}

          <footer className="workspace-footer"><span><span className="footer-dot" /> Karibu Kitchen · Westlands</span><span>Visual preview · Session-only interactions</span></footer>
        </main>
      </div>
    </div>
  )
}
