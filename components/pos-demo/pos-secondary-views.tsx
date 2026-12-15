"use client"

import { useMemo, useState } from "react"
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  CheckCheck,
  Clock3,
  Ellipsis,
  Search,
  Settings2,
  ShoppingBag,
  Smartphone,
  UtensilsCrossed,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { KitchenOrder, MenuItem, OrderStatus, RestaurantFees, formatKes } from "@/components/pos-demo/pos-data"

const boardColumns: { status: OrderStatus; label: string; tone: string }[] = [
  { status: "new", label: "New", tone: "coral" },
  { status: "preparing", label: "Preparing", tone: "amber" },
  { status: "ready", label: "Ready", tone: "green" },
  { status: "completed", label: "Completed", tone: "gray" },
  { status: "cancelled", label: "Cancelled", tone: "gray" },
]

function nextStatus(status: OrderStatus): OrderStatus | undefined {
  if (status === "new") return "preparing"
  if (status === "preparing") return "ready"
  if (status === "ready") return "completed"
  return undefined
}

function actionLabel(status: OrderStatus) {
  if (status === "new") return "Start preparing"
  if (status === "preparing") return "Mark ready"
  if (status === "ready") return "Complete order"
  return ""
}

function statusLabel(status: OrderStatus) {
  return status.charAt(0).toUpperCase() + status.slice(1)
}

export function KitchenView({
  orders,
  onStatusChange,
}: {
  orders: KitchenOrder[]
  onStatusChange: (id: string, status: OrderStatus) => void
}) {
  return (
    <section className="secondary-view kitchen-view" aria-label="Kitchen order board">
      <div className="kitchen-board-heading">
        <div>
          <p className="eyebrow">CURRENT SERVICE</p>
          <h2>Kitchen board</h2>
          <p>Keep every ticket moving, from first order to hand-off.</p>
        </div>
        <div className="kitchen-live-indicator"><span /> Preview queue</div>
      </div>
      <div className="kitchen-columns">
        {boardColumns.map((column) => {
          const columnOrders = orders.filter((order) => order.status === column.status)
          return (
            <section className="kitchen-column" key={column.status} aria-label={`${column.label} orders`}>
              <div className="kitchen-column-heading">
                <div className={`status-dot ${column.tone}`} />
                <h3>{column.label}</h3>
                <span className="column-count">{columnOrders.length}</span>
              </div>
              <div className="kitchen-card-list">
                {columnOrders.length === 0 ? (
                  <div className="kitchen-empty">Nothing here yet</div>
                ) : (
                  columnOrders.map((order) => {
                    const followingStatus = nextStatus(order.status)
                    return (
                      <article className={`kitchen-order-card ${column.status}`} key={order.id}>
                        <div className="kitchen-order-card-head">
                          <strong>#{order.id}</strong>
                          <span className="order-time"><Clock3 aria-hidden="true" /> {order.time}</span>
                        </div>
                        <div className="kitchen-ticket-context">
                          <span>{order.type}</span>
                          {order.table && <span>{order.table}</span>}
                          {order.customer && <span>{order.customer}</span>}
                        </div>
                        <ul className="kitchen-items">
                          {order.items.map((item, index) => (
                            <li key={`${order.id}-${item.name}-${index}`}>
                              <span className="kitchen-item-qty">{item.quantity}×</span>
                              <span>{item.name}</span>
                              {item.note && <small>{item.note}</small>}
                            </li>
                          ))}
                        </ul>
                        <div className="kitchen-order-card-foot">
                          <strong>{formatKes(order.total)}</strong>
                          {followingStatus ? (
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => onStatusChange(order.id, followingStatus)}
                            >
                              {actionLabel(order.status)}
                            </Button>
                          ) : (
                            <span className="completed-mark">
                              {order.status === "completed" ? <CheckCheck aria-hidden="true" /> : <span>—</span>}
                            </span>
                          )}
                        </div>
                        {(order.status === "new" || order.status === "preparing") && (
                          <button
                            className="cancel-ticket-button"
                            type="button"
                            onClick={() => onStatusChange(order.id, "cancelled")}
                          >
                            Cancel ticket
                          </button>
                        )}
                      </article>
                    )
                  })
                )}
              </div>
            </section>
          )
        })}
      </div>
    </section>
  )
}

export function OrdersView({ orders }: { orders: KitchenOrder[] }) {
  const [filter, setFilter] = useState("All orders")
  const filteredOrders = useMemo(() => {
    if (filter === "Completed") return orders.filter((order) => order.status === "completed")
    if (filter === "In progress") return orders.filter((order) => ["new", "preparing", "ready"].includes(order.status))
    return orders
  }, [filter, orders])
  const completed = orders.filter((order) => order.status === "completed").length

  return (
    <section className="secondary-view" aria-label="Order history">
      <div className="orders-summary-grid">
        <div className="summary-card">
          <span className="summary-icon green"><ShoppingBag aria-hidden="true" /></span>
          <span className="summary-label">Orders today</span>
          <strong>{24 + orders.length - 4}</strong>
          <span className="summary-foot"><ArrowUpRight aria-hidden="true" /> 12% vs. yesterday</span>
        </div>
        <div className="summary-card">
          <span className="summary-icon peach"><Check aria-hidden="true" /></span>
          <span className="summary-label">Completed</span>
          <strong>{completed + 18}</strong>
          <span className="summary-foot neutral">On track for lunch service</span>
        </div>
        <div className="summary-card">
          <span className="summary-icon sage"><Clock3 aria-hidden="true" /></span>
          <span className="summary-label">Average prep time</span>
          <strong>14 <small>min</small></strong>
          <span className="summary-foot"><ArrowDownRight aria-hidden="true" /> 2 min faster</span>
        </div>
      </div>

      <div className="orders-table-card">
        <div className="table-card-heading">
          <div>
            <h2>Recent orders</h2>
            <p>A quick look at today&apos;s service.</p>
          </div>
          <div className="filter-tabs" role="group" aria-label="Filter order history">
            {["All orders", "In progress", "Completed"].map((item) => (
              <button
                type="button"
                key={item}
                className={filter === item ? "active" : ""}
                aria-pressed={filter === item}
                onClick={() => setFilter(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
        <div className="orders-table-scroll">
          <table className="orders-table">
            <thead>
              <tr>
                <th scope="col">Order</th>
                <th scope="col">Guest / table</th>
                <th scope="col">Type</th>
                <th scope="col">Time</th>
                <th scope="col">Total</th>
                <th scope="col">Status</th>
                <th scope="col"><span className="sr-only">More options</span></th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.map((order) => (
                <tr key={order.id}>
                  <td><strong>#{order.id}</strong><span>{order.items.reduce((total, item) => total + item.quantity, 0)} items</span></td>
                  <td>{order.customer || order.table || "Walk-in"}{order.guests ? <span>{order.guests} guests</span> : null}</td>
                  <td><span className="type-cell"><UtensilsCrossed aria-hidden="true" /> {order.type}</span></td>
                  <td>{order.time}</td>
                  <td><strong>{formatKes(order.total)}</strong></td>
                  <td><span className={`status-chip status-${order.status}`}>{statusLabel(order.status)}</span></td>
                  <td><button className="table-more-button" aria-label={`More options for order ${order.id}`} type="button"><Ellipsis aria-hidden="true" /></button></td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredOrders.length === 0 && <div className="table-empty">No orders in this view.</div>}
        </div>
        <div className="table-card-footer"><span>Showing {filteredOrders.length} recent preview orders</span><span>Preview data</span></div>
      </div>
    </section>
  )
}

export function MenuManagementView({
  items,
  onAvailabilityChange,
}: {
  items: MenuItem[]
  onAvailabilityChange: (id: string) => void
}) {
  const [query, setQuery] = useState("")
  const visibleItems = items.filter((item) => `${item.name} ${item.category}`.toLowerCase().includes(query.toLowerCase()))
  const availableCount = items.filter((item) => item.available).length

  return (
    <section className="secondary-view menu-management-view" aria-label="Menu management">
      <div className="menu-management-stats">
        <div><span>Menu items</span><strong>{items.length}</strong><small>Across 9 categories</small></div>
        <div><span>Available today</span><strong>{availableCount}</strong><small>{items.length - availableCount} marked unavailable</small></div>
        <div><span>Menu status</span><strong className="menu-status"><span /> Live for this preview</strong><small>Availability changes are session only</small></div>
      </div>
      <div className="orders-table-card menu-items-card">
        <div className="table-card-heading">
          <div><h2>Menu items</h2><p>Keep your team&apos;s menu clear and up to date.</p></div>
          <label className="menu-admin-search">
            <Search aria-hidden="true" />
            <span className="sr-only">Search menu items</span>
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search items" />
          </label>
        </div>
        <div className="menu-admin-list">
          {visibleItems.map((item) => (
            <div className="menu-admin-row" key={item.id}>
              <div className="menu-admin-item-name">
                <span className="menu-admin-initial">{item.name.charAt(0)}</span>
                <span><strong>{item.name}</strong><small>{item.category}</small></span>
              </div>
              <strong className="menu-admin-price">{formatKes(item.price)}</strong>
              <button
                className={`availability-toggle ${item.available ? "available" : "unavailable"}`}
                type="button"
                aria-pressed={item.available}
                onClick={() => onAvailabilityChange(item.id)}
              >
                <span /> {item.available ? "Available" : "Paused"}
              </button>
              <button className="table-more-button" type="button" aria-label={`Edit ${item.name}`}><Ellipsis aria-hidden="true" /></button>
            </div>
          ))}
          {visibleItems.length === 0 && <div className="table-empty">No menu items match that search.</div>}
        </div>
        <div className="table-card-footer"><span>Changes in this view are temporary</span><span>{visibleItems.length} items</span></div>
      </div>
    </section>
  )
}

export function ReportsView() {
  const days = [
    { label: "Mon", value: 36, amount: "KSh 32k" },
    { label: "Tue", value: 52, amount: "KSh 46k" },
    { label: "Wed", value: 43, amount: "KSh 38k" },
    { label: "Thu", value: 67, amount: "KSh 59k" },
    { label: "Fri", value: 58, amount: "KSh 52k" },
    { label: "Sat", value: 88, amount: "KSh 78k" },
    { label: "Sun", value: 71, amount: "KSh 63k" },
  ]

  return (
    <section className="secondary-view reports-view" aria-label="Restaurant reports">
      <div className="reports-metrics">
        <div className="summary-card"><span className="summary-label">Gross sales</span><strong>KSh 48,250</strong><span className="summary-foot"><ArrowUpRight aria-hidden="true" /> 8.4% this week</span></div>
        <div className="summary-card"><span className="summary-label">Orders</span><strong>24</strong><span className="summary-foot"><ArrowUpRight aria-hidden="true" /> 3 more than yesterday</span></div>
        <div className="summary-card"><span className="summary-label">Average order</span><strong>KSh 2,010</strong><span className="summary-foot neutral">Across all service types</span></div>
      </div>
      <div className="report-chart-card">
        <div className="report-chart-head">
          <div><p className="eyebrow">WEEKLY OVERVIEW</p><h2>Sales at a glance</h2><p>A steady week, with Saturday leading the way.</p></div>
          <button type="button" className="date-filter"><span>Last 7 days</span><Settings2 aria-hidden="true" /></button>
        </div>
        <div className="sales-chart" role="img" aria-label="Weekly sales chart. Saturday is the highest sales day.">
          <div className="chart-axis"><span>80k</span><span>60k</span><span>40k</span><span>20k</span><span>0</span></div>
          <div className="chart-bars">
            {days.map((day) => (
              <div className={`chart-bar-column ${day.label === "Sat" ? "highlight" : ""}`} key={day.label}>
                <span className="bar-tooltip">{day.amount}</span>
                <div className="chart-bar-track"><span style={{ height: `${day.value}%` }} /></div>
                <span className="chart-day-label">{day.label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="chart-caption"><span><span className="chart-legend-dot" /> Sales per day</span><span>Illustrative preview data</span></div>
      </div>
    </section>
  )
}

export function SettingsView({
  fees,
  onFeesChange,
}: {
  fees: RestaurantFees
  onFeesChange: (fees: RestaurantFees) => void
}) {
  const [saved, setSaved] = useState(false)

  function updateFee(key: keyof RestaurantFees, value: number) {
    onFeesChange({ ...fees, [key]: Number.isFinite(value) ? Math.max(0, value) : 0 })
    setSaved(false)
  }

  return (
    <section className="secondary-view settings-view" aria-label="Restaurant settings">
      <div className="settings-card">
        <div className="settings-card-heading">
          <span className="settings-icon"><Settings2 aria-hidden="true" /></span>
          <div><h2>Service & charges</h2><p>Adjust the amounts used on the order ticket preview.</p></div>
        </div>
        <div className="settings-form-grid">
          <label className="field-wrap"><span className="field-label">VAT rate (%)</span><input type="number" min="0" max="100" step="0.5" value={fees.taxRate} onChange={(event) => updateFee("taxRate", Number(event.target.value))} /></label>
          <label className="field-wrap"><span className="field-label">Service charge (%)</span><input type="number" min="0" max="100" step="0.5" value={fees.serviceRate} onChange={(event) => updateFee("serviceRate", Number(event.target.value))} /></label>
          <label className="field-wrap"><span className="field-label">Delivery fee (KSh)</span><input type="number" min="0" step="50" value={fees.deliveryFee} onChange={(event) => updateFee("deliveryFee", Number(event.target.value))} /></label>
        </div>
        <div className="settings-save-row">
          <p>These values only apply while the visual preview stays open.</p>
          <Button variant="outline" onClick={() => setSaved(true)}>{saved ? "Preview updated" : "Save preview settings"}</Button>
        </div>
      </div>

      <div className="settings-card mpesa-settings-card">
        <div className="settings-card-heading">
          <span className="settings-icon peach"><Smartphone aria-hidden="true" /></span>
          <div><h2>M-Pesa payments</h2><p>Safaricom Daraja STK Push setup.</p></div>
          <span className="setup-pill large">Not connected</span>
        </div>
        <div className="mpesa-setup-message">
          <div className="setup-message-icon"><Smartphone aria-hidden="true" /></div>
          <div><strong>Payment prompts are disabled</strong><p>This interface-only preview has no Daraja credentials or callback endpoint. No payment request can be sent.</p></div>
        </div>
        <div className="mpesa-variable-list"><span>Needed for live checkout</span><code>Consumer key · Secret · Shortcode · Passkey · HTTPS callback</code></div>
      </div>

      <div className="preview-disclaimer"><span>Preview mode</span><p>Settings and actions here are temporary examples. Connect the backend before using this app for live service.</p></div>
    </section>
  )
}
