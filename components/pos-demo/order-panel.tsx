"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { ArrowUpRight, Minus, Plus, Smartphone, UsersRound, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CartLine, RestaurantFees, formatKes } from "@/components/pos-demo/pos-data"

type OrderType = "dine_in" | "takeaway" | "delivery"

type NewOrderDetails = {
  type: "Dine in" | "Takeaway" | "Delivery"
  table?: string
  guests?: number
  customer?: string
  phone?: string
  address?: string
  total: number
}

type OrderPanelProps = {
  lines: CartLine[]
  fees: RestaurantFees
  orderNumber: string
  onQuantityChange: (id: string, quantity: number) => void
  onNoteChange: (id: string, note: string) => void
  onSendToKitchen: (details: NewOrderDetails) => void
}

const orderTypes: { id: OrderType; label: string }[] = [
  { id: "dine_in", label: "Dine in" },
  { id: "takeaway", label: "Takeaway" },
  { id: "delivery", label: "Delivery" },
]

export function OrderPanel({
  lines,
  fees,
  orderNumber,
  onQuantityChange,
  onNoteChange,
  onSendToKitchen,
}: OrderPanelProps) {
  const [orderType, setOrderType] = useState<OrderType>("dine_in")
  const [table, setTable] = useState("T04")
  const [guests, setGuests] = useState(2)
  const [customer, setCustomer] = useState("")
  const [phone, setPhone] = useState("")
  const [address, setAddress] = useState("")
  const [validation, setValidation] = useState("")
  const [showPaymentSetup, setShowPaymentSetup] = useState(false)
  const paymentDialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = paymentDialogRef.current
    if (!showPaymentSetup || !dialog || dialog.open) return
    dialog.showModal()
    return () => {
      if (dialog.open) dialog.close()
    }
  }, [showPaymentSetup])

  const subtotal = useMemo(
    () => lines.reduce((sum, line) => sum + line.product.price * line.quantity, 0),
    [lines],
  )
  const tax = subtotal * (fees.taxRate / 100)
  const serviceCharge = subtotal * (fees.serviceRate / 100)
  const delivery = orderType === "delivery" ? fees.deliveryFee : 0
  const total = subtotal + tax + serviceCharge + delivery

  function submitOrder() {
    if (lines.length === 0) {
      setValidation("Add at least one menu item to continue.")
      return
    }

    if (orderType === "dine_in" && !table) {
      setValidation("Choose a table for this dine-in order.")
      return
    }

    if (orderType === "delivery") {
      const normalizedPhone = phone.replace(/[\s()-]/g, "")
      const validKenyanPhone = /^(?:\+254|254|0)[17]\d{8}$/.test(normalizedPhone)

      if (!customer.trim() || !address.trim() || !validKenyanPhone) {
        setValidation("Add a customer name, delivery address, and valid Kenyan mobile number.")
        return
      }
    }

    setValidation("")
    onSendToKitchen({
      type: orderType === "dine_in" ? "Dine in" : orderType === "takeaway" ? "Takeaway" : "Delivery",
      table: orderType === "dine_in" ? table : undefined,
      guests: orderType === "dine_in" ? guests : undefined,
      customer: customer.trim() || undefined,
      phone: orderType === "delivery" ? phone.trim() : undefined,
      address: orderType === "delivery" ? address.trim() : undefined,
      total,
    })
  }

  return (
    <aside className="order-panel" aria-label="Current order">
      <div className="order-panel-head">
        <div>
          <p className="eyebrow">ORDER TICKET</p>
          <h2>Current order</h2>
        </div>
        <span className="order-number">#{orderNumber}</span>
      </div>

      <div className="order-type-switch" role="group" aria-label="Order type">
        {orderTypes.map((type) => (
          <button
            key={type.id}
            type="button"
            className={`order-type-option ${orderType === type.id ? "is-selected" : ""}`}
            aria-pressed={orderType === type.id}
            onClick={() => {
              setOrderType(type.id)
              setValidation("")
            }}
          >
            {type.label}
          </button>
        ))}
      </div>

      {orderType === "dine_in" ? (
        <div className="service-fields service-fields-inline">
          <label className="field-wrap">
            <span className="field-label">Table</span>
            <select value={table} onChange={(event) => setTable(event.target.value)}>
              <option value="T01">Table 01</option>
              <option value="T02">Table 02</option>
              <option value="T03">Table 03</option>
              <option value="T04">Table 04</option>
              <option value="T05">Table 05</option>
              <option value="T06">Table 06</option>
              <option value="T07">Table 07</option>
              <option value="T08">Table 08</option>
            </select>
          </label>
          <label className="field-wrap guests-field">
            <span className="field-label">Guests</span>
            <span className="guest-input">
              <UsersRound aria-hidden="true" />
              <input
                type="number"
                min={1}
                max={50}
                value={guests}
                aria-label="Guest count"
                onChange={(event) => setGuests(Math.max(1, Number(event.target.value)))}
              />
            </span>
          </label>
        </div>
      ) : (
        <div className="service-fields">
          <label className="field-wrap">
            <span className="field-label">Customer name{orderType === "delivery" ? " *" : ""}</span>
            <input
              type="text"
              value={customer}
              onChange={(event) => setCustomer(event.target.value)}
              placeholder="e.g. Wanjiku N."
              autoComplete="name"
            />
          </label>
          {orderType === "delivery" && (
            <>
              <label className="field-wrap">
                <span className="field-label">Kenyan mobile number *</span>
                <input
                  type="tel"
                  inputMode="tel"
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                  placeholder="07•• ••• •••"
                  autoComplete="tel"
                  aria-describedby="phone-hint"
                />
                <span className="field-hint" id="phone-hint">Use 07…, 01…, or +254…</span>
              </label>
              <label className="field-wrap">
                <span className="field-label">Delivery address *</span>
                <input
                  type="text"
                  value={address}
                  onChange={(event) => setAddress(event.target.value)}
                  placeholder="Street, building, area"
                  autoComplete="street-address"
                />
              </label>
            </>
          )}
        </div>
      )}

      <div className="order-items-head">
        <div>
          <h3>Items</h3>
          <span>{lines.reduce((count, line) => count + line.quantity, 0)} items</span>
        </div>
        <button
          className="text-button"
          type="button"
          onClick={() => lines.forEach((line) => onQuantityChange(line.product.id, 0))}
          disabled={lines.length === 0}
        >
          Clear all
        </button>
      </div>

      <div className="order-items-list">
        {lines.length === 0 ? (
          <div className="empty-cart">
            <span className="empty-cart-icon"><Plus aria-hidden="true" /></span>
            <p>Your ticket is empty</p>
            <span>Tap a dish to add it to this order.</span>
          </div>
        ) : (
          lines.map((line) => (
            <div className="cart-line" key={line.product.id}>
              <div className="cart-line-main">
                <div className="cart-line-info">
                  <strong>{line.product.name}</strong>
                  <span>{formatKes(line.product.price)}</span>
                </div>
                <div className="quantity-control" aria-label={`Quantity for ${line.product.name}`}>
                  <button
                    type="button"
                    aria-label={`Remove one ${line.product.name}`}
                    onClick={() => onQuantityChange(line.product.id, line.quantity - 1)}
                  >
                    {line.quantity === 1 ? <X aria-hidden="true" /> : <Minus aria-hidden="true" />}
                  </button>
                  <span aria-live="polite">{line.quantity}</span>
                  <button
                    type="button"
                    aria-label={`Add one ${line.product.name}`}
                    onClick={() => onQuantityChange(line.product.id, line.quantity + 1)}
                  >
                    <Plus aria-hidden="true" />
                  </button>
                </div>
              </div>
              <div className="cart-line-note-row">
                <input
                  type="text"
                  value={line.note}
                  onChange={(event) => onNoteChange(line.product.id, event.target.value)}
                  placeholder="Add a kitchen note…"
                  aria-label={`Kitchen note for ${line.product.name}`}
                />
                <strong>{formatKes(line.product.price * line.quantity)}</strong>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="order-checkout">
        {validation && (
          <p className="inline-validation" role="alert">{validation}</p>
        )}
        <div className="totals-list">
          <div><span>Subtotal</span><strong>{formatKes(subtotal)}</strong></div>
          <div><span>VAT ({fees.taxRate}%)</span><strong>{formatKes(tax)}</strong></div>
          <div><span>Service charge ({fees.serviceRate}%)</span><strong>{formatKes(serviceCharge)}</strong></div>
          {orderType === "delivery" && <div><span>Delivery fee</span><strong>{formatKes(delivery)}</strong></div>}
        </div>
        <div className="order-total-row">
          <span>Total</span>
          <strong>{formatKes(total)}</strong>
        </div>
        <Button className="send-kitchen-button" onClick={submitOrder} disabled={lines.length === 0}>
          <span>Send to kitchen</span>
          <ArrowUpRight aria-hidden="true" data-icon="inline-end" />
        </Button>
        <button
          className="mpesa-checkout-link"
          type="button"
          onClick={() => setShowPaymentSetup(true)}
          disabled={lines.length === 0}
        >
          <Smartphone aria-hidden="true" />
          <span>Pay with M-Pesa</span>
          <span className="setup-pill">Setup needed</span>
        </button>
        <p className="order-preview-note">Preview only · changes are not saved</p>
      </div>

      {showPaymentSetup && (
        <dialog
          ref={paymentDialogRef}
          className="payment-setup-dialog"
          aria-labelledby="payment-dialog-title"
          onClose={() => setShowPaymentSetup(false)}
        >
          <button
            className="dialog-close"
            type="button"
            aria-label="Close payment setup dialog"
            onClick={() => setShowPaymentSetup(false)}
          >
            <X aria-hidden="true" />
          </button>
          <span className="payment-dialog-icon"><Smartphone aria-hidden="true" /></span>
          <p className="eyebrow">PAYMENT SETUP</p>
          <h2 id="payment-dialog-title">Connect M-Pesa to take payment</h2>
          <p className="dialog-copy">
            Safaricom Daraja is not connected in this visual preview. No STK prompt has been sent.
          </p>
          <div className="setup-checklist">
            <div><span className="setup-dot" /> Daraja credentials</div>
            <div><span className="setup-dot" /> Public HTTPS callback URL</div>
          </div>
          <div className="dialog-total">
            <span>Order total</span>
            <strong>{formatKes(total)}</strong>
          </div>
          <Button className="dialog-confirm-button" onClick={() => setShowPaymentSetup(false)}>
            Got it
          </Button>
        </dialog>
      )}
    </aside>
  )
}
