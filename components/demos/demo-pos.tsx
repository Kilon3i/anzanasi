'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, Banknote, Check, CreditCard, Minus, Plus, ReceiptText, ScanLine, Search, ShoppingBasket, Trash2 } from 'lucide-react'
import { demoProducts, formatKes } from '@/lib/demo-products'

type Cart = Record<string, number>

export function DemoPos() {
  const [category, setCategory] = useState('All items')
  const [query, setQuery] = useState('')
  const [cart, setCart] = useState<Cart>({})
  const [payment, setPayment] = useState('M-Pesa')
  const [complete, setComplete] = useState(false)
  const categories = ['All items', 'Training', 'Recovery', 'Accessories']
  const products = useMemo(
    () => demoProducts.filter((product) =>
      (category === 'All items' || product.category === category) &&
      product.name.toLowerCase().includes(query.toLowerCase())
    ),
    [category, query],
  )
  const itemCount = Object.values(cart).reduce((sum, count) => sum + count, 0)
  const subtotal = demoProducts.reduce((sum, product) => sum + product.price * (cart[product.id] || 0), 0)
  const tax = Math.round(subtotal * 0.16)
  const total = subtotal + tax

  const adjust = (id: string, amount: number) => {
    setCart((current) => {
      const quantity = (current[id] || 0) + amount
      const next = { ...current }
      if (quantity <= 0) delete next[id]
      else next[id] = quantity
      return next
    })
  }

  return (
    <div className="min-h-screen bg-[#eef1f5] text-slate-900 dark:bg-zinc-950 dark:text-zinc-100">
      <div className="flex items-center justify-between bg-slate-950 px-4 py-2.5 text-white sm:px-6">
        <Link href="/demos" className="inline-flex items-center gap-2 text-sm text-white/75 transition hover:text-white"><ArrowLeft className="size-4" /> All demos</Link>
        <span className="rounded-full border border-white/20 px-3 py-1 text-[10px] font-bold uppercase tracking-widest">Demo mode · no real sale</span>
      </div>
      <div className="mx-auto max-w-[1500px] p-3 sm:p-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <div className="flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-xl bg-blue-700 text-white"><ScanLine className="size-5" /></div>
            <div><p className="text-xs font-medium text-slate-500 dark:text-zinc-400">ANZANASI POS</p><h1 className="font-bold">Karibu Fitness · Main counter</h1></div>
          </div>
          <div className="flex items-center gap-3 text-sm"><span className="rounded-full bg-emerald-50 px-3 py-1.5 font-semibold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"><span className="mr-2 inline-block size-2 rounded-full bg-emerald-500" /> Register open</span><span className="hidden text-slate-500 sm:inline dark:text-zinc-400">Cashier · Alex</span></div>
        </div>

        <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1fr)_390px]">
          <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 dark:border-zinc-800 dark:bg-zinc-900">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div><p className="text-sm text-slate-500 dark:text-zinc-400">Sell something</p><h2 className="mt-1 text-2xl font-bold">Product catalogue</h2></div>
              <label className="flex w-full items-center gap-2 rounded-xl border border-slate-200 px-3 py-2.5 text-sm sm:max-w-xs dark:border-zinc-700">
                <Search className="size-4 shrink-0 text-slate-400" /><input aria-label="Find a product" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Find a product" className="min-w-0 flex-1 bg-transparent outline-none" />
              </label>
            </div>
            <div className="mt-5 flex gap-2 overflow-x-auto pb-2">
              {categories.map((item) => <button type="button" key={item} onClick={() => setCategory(item)} aria-pressed={category === item} className={`shrink-0 rounded-lg px-4 py-2 text-sm font-medium transition ${category === item ? 'bg-blue-700 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700'}`}>{item}</button>)}
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
              {products.map((product) => (
                <button type="button" key={product.id} onClick={() => adjust(product.id, 1)} className="group rounded-xl border border-slate-200 p-3 text-left transition hover:border-blue-500 hover:shadow-md dark:border-zinc-800 dark:hover:border-blue-500">
                  <div className={`flex aspect-[1.55] items-center justify-center rounded-lg bg-gradient-to-br text-5xl ${product.accent}`} aria-hidden="true">{product.emoji}</div>
                  <div className="mt-3 flex items-start justify-between gap-2"><span className="text-sm font-semibold leading-snug">{product.name}</span><Plus className="mt-0.5 size-4 shrink-0 text-slate-400 transition group-hover:text-blue-600" /></div>
                  <p className="mt-2 text-sm font-bold text-blue-700 dark:text-blue-300">{formatKes(product.price)}</p>
                  <p className="mt-1 text-xs text-slate-500 dark:text-zinc-400">{product.category} · In stock</p>
                </button>
              ))}
            </div>
            {products.length === 0 && <p className="mt-6 rounded-xl bg-slate-50 p-6 text-center text-sm text-slate-500 dark:bg-zinc-800 dark:text-zinc-400">No matching products.</p>}
          </section>

          <aside className="rounded-2xl border border-slate-200 bg-white shadow-sm xl:sticky xl:top-5 dark:border-zinc-800 dark:bg-zinc-900">
            {complete ? (
              <div className="px-6 py-12 text-center">
                <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"><Check className="size-7" /></div>
                <h2 className="mt-5 text-xl font-bold">Sale complete</h2>
                <p className="mt-2 text-sm text-slate-500 dark:text-zinc-400">Demo receipt <span className="font-semibold text-slate-800 dark:text-zinc-200">#POS-2048</span></p>
                <div className="mx-auto mt-5 max-w-xs rounded-xl bg-slate-50 p-4 text-left text-sm dark:bg-zinc-800"><div className="flex justify-between"><span>Paid via</span><span className="font-semibold">{payment}</span></div><div className="mt-2 flex justify-between"><span>Total</span><span className="font-bold">{formatKes(total)}</span></div></div>
                <p className="mt-4 text-xs text-slate-500 dark:text-zinc-400">This was a simulation. Nothing was charged.</p>
                <button type="button" onClick={() => { setComplete(false); setCart({}) }} className="mt-6 rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-800">Start a new sale</button>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 dark:border-zinc-800"><div><h2 className="font-bold">Current sale</h2><p className="text-xs text-slate-500 dark:text-zinc-400">Walk-in customer</p></div><span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-semibold dark:bg-zinc-800">{itemCount} items</span></div>
                <div className="max-h-[380px] min-h-36 divide-y divide-slate-100 overflow-y-auto px-5 dark:divide-zinc-800">
                  {itemCount === 0 ? <div className="flex min-h-36 flex-col items-center justify-center text-center"><ShoppingBasket className="size-7 text-slate-300" /><p className="mt-2 text-sm text-slate-500 dark:text-zinc-400">Tap an item to add it to the sale.</p></div> : demoProducts.filter((product) => cart[product.id]).map((product) => <div key={product.id} className="flex items-center gap-3 py-4"><div className={`flex size-11 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br text-xl ${product.accent}`} aria-hidden="true">{product.emoji}</div><div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold">{product.name}</p><p className="mt-0.5 text-xs text-slate-500 dark:text-zinc-400">{formatKes(product.price)} each</p></div><div className="flex items-center gap-1.5"><button type="button" onClick={() => adjust(product.id, -1)} aria-label={`Remove one ${product.name}`} className="rounded-md border border-slate-200 p-1 dark:border-zinc-700"><Minus className="size-3" /></button><span className="w-5 text-center text-sm">{cart[product.id]}</span><button type="button" onClick={() => adjust(product.id, 1)} aria-label={`Add one ${product.name}`} className="rounded-md border border-slate-200 p-1 dark:border-zinc-700"><Plus className="size-3" /></button><button type="button" onClick={() => setCart((current) => { const next = { ...current }; delete next[product.id]; return next })} aria-label={`Remove ${product.name}`} className="ml-1 text-slate-400 hover:text-rose-600"><Trash2 className="size-4" /></button></div><p className="w-20 text-right text-sm font-semibold">{formatKes(product.price * cart[product.id])}</p></div>)}
                </div>
                <div className="border-t border-slate-100 p-5 dark:border-zinc-800">
                  <div className="space-y-2 text-sm"><div className="flex justify-between text-slate-500 dark:text-zinc-400"><span>Subtotal</span><span>{formatKes(subtotal)}</span></div><div className="flex justify-between text-slate-500 dark:text-zinc-400"><span>VAT (16%)</span><span>{formatKes(tax)}</span></div><div className="flex justify-between border-t border-slate-100 pt-3 text-base font-bold dark:border-zinc-800"><span>Total due</span><span>{formatKes(total)}</span></div></div>
                  <p className="mb-2 mt-5 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-zinc-400">Payment method</p>
                  <div className="grid grid-cols-3 gap-2">
                    {[['M-Pesa', CreditCard], ['Card', CreditCard], ['Cash', Banknote]].map(([method, Icon]) => {
                      const MethodIcon = Icon as typeof CreditCard
                      return <button type="button" key={method as string} onClick={() => setPayment(method as string)} aria-pressed={payment === method} className={`flex flex-col items-center gap-1.5 rounded-lg border px-2 py-2 text-xs font-medium transition ${payment === method ? 'border-blue-600 bg-blue-50 text-blue-700 dark:bg-blue-950/50 dark:text-blue-300' : 'border-slate-200 text-slate-600 dark:border-zinc-700 dark:text-zinc-300'}`}><MethodIcon className="size-4" />{method as string}</button>
                    })}
                  </div>
                  <button type="button" disabled={itemCount === 0} onClick={() => setComplete(true)} className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-700 px-4 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-40"><ReceiptText className="size-4" /> Charge {formatKes(total)}</button>
                  <p className="mt-3 text-center text-[11px] text-slate-500 dark:text-zinc-400">Demo only — no real payment is processed.</p>
                </div>
              </>
            )}
          </aside>
        </div>
      </div>
    </div>
  )
}
