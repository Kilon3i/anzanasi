'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, CheckCircle2, Minus, Plus, Search, ShoppingBag, Trash2 } from 'lucide-react'
import { demoProducts, formatKes } from '@/lib/demo-products'

type Cart = Record<string, number>

export function DemoStorefront() {
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')
  const [cart, setCart] = useState<Cart>({})
  const [ordered, setOrdered] = useState(false)
  const categories = ['All', 'Training', 'Recovery', 'Accessories']
  const products = useMemo(
    () => demoProducts.filter((product) =>
      (category === 'All' || product.category === category) &&
      product.name.toLowerCase().includes(query.toLowerCase())
    ),
    [category, query],
  )
  const itemCount = Object.values(cart).reduce((sum, count) => sum + count, 0)
  const subtotal = demoProducts.reduce((sum, product) => sum + product.price * (cart[product.id] || 0), 0)
  const delivery = subtotal === 0 || subtotal >= 5000 ? 0 : 350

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
    <div className="min-h-screen bg-[#f7f7f5] text-slate-950 dark:bg-zinc-950 dark:text-zinc-50">
      <div className="bg-slate-950 px-4 py-2 text-center text-xs font-medium tracking-wide text-white">
        INTERACTIVE STORE DEMO <span className="mx-2 text-white/40">·</span> Checkout is simulated; no payment is taken
      </div>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between border-b border-black/10 py-4 dark:border-white/10">
          <Link href="/demos" className="inline-flex items-center gap-2 text-sm text-slate-600 transition hover:text-blue-600 dark:text-zinc-300">
            <ArrowLeft className="size-4" /> All demos
          </Link>
          <div className="flex items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-2 text-sm font-semibold shadow-sm dark:border-white/10 dark:bg-zinc-900">
            <ShoppingBag className="size-4 text-blue-600" /> <span>{itemCount}</span>
          </div>
        </div>

        <div className="grid gap-8 py-8 lg:grid-cols-[minmax(0,1fr)_350px] lg:gap-10 lg:py-12">
          <section>
            <div className="relative overflow-hidden rounded-3xl bg-[#dcefe6] px-6 py-10 sm:px-10 sm:py-14 dark:bg-emerald-950/60">
              <div className="relative z-10 max-w-xl">
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-emerald-800 dark:text-emerald-300">Move well, every day</p>
                <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Make room for your next best.</h1>
                <p className="mt-4 max-w-md text-slate-700 dark:text-zinc-300">Good gear for the miles, lifts and little wins in between.</p>
                <a href="#shop" className="mt-6 inline-flex items-center gap-2 rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700">
                  Shop the collection <ArrowRight className="size-4" />
                </a>
              </div>
              <div aria-hidden="true" className="absolute -right-10 -top-12 size-64 rounded-full border-[34px] border-white/40 sm:right-6 sm:top-[-6rem] sm:size-[26rem]" />
              <div aria-hidden="true" className="absolute bottom-[-7rem] right-[18%] size-48 rounded-full bg-emerald-300/40 blur-2xl" />
            </div>

            <div id="shop" className="scroll-mt-6 pt-10">
              <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                <div>
                  <p className="text-sm text-slate-500 dark:text-zinc-400">The essentials</p>
                  <h2 className="mt-1 text-2xl font-bold tracking-tight">Find your next favourite</h2>
                </div>
                <label className="flex w-full items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-2.5 text-sm sm:max-w-xs dark:border-white/10 dark:bg-zinc-900">
                  <Search className="size-4 shrink-0 text-slate-400" />
                  <input aria-label="Search products" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search products" className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-slate-400" />
                </label>
              </div>

              <div className="mt-5 flex gap-2 overflow-x-auto pb-2" aria-label="Filter products">
                {categories.map((item) => (
                  <button key={item} type="button" onClick={() => setCategory(item)} aria-pressed={category === item} className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition ${category === item ? 'bg-slate-950 text-white dark:bg-white dark:text-zinc-950' : 'border border-black/10 bg-white text-slate-600 hover:border-black/30 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-300'}`}>
                    {item}
                  </button>
                ))}
              </div>

              <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {products.map((product) => (
                  <article key={product.id} className="group overflow-hidden rounded-2xl border border-black/5 bg-white p-3 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-white/10 dark:bg-zinc-900">
                    <div className={`relative flex aspect-[1.2] items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br ${product.accent}`}>
                      <span aria-hidden="true" className="text-7xl drop-shadow-sm transition duration-300 group-hover:scale-110">{product.emoji}</span>
                      {product.id === 'mat' && <span className="absolute left-3 top-3 rounded-full bg-white/85 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-slate-800">Bestseller</span>}
                    </div>
                    <div className="px-1 pb-1 pt-4">
                      <p className="text-xs text-slate-500 dark:text-zinc-400">{product.category}</p>
                      <div className="mt-1 flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-semibold">{product.name}</h3>
                          <p className="mt-1 text-xs text-slate-500 dark:text-zinc-400">{product.note}</p>
                        </div>
                        <p className="shrink-0 text-sm font-bold">{formatKes(product.price)}</p>
                      </div>
                      <button type="button" onClick={() => adjust(product.id, 1)} className="mt-4 w-full rounded-lg border border-slate-200 py-2.5 text-sm font-semibold transition hover:border-slate-950 hover:bg-slate-950 hover:text-white dark:border-zinc-700 dark:hover:border-white dark:hover:bg-white dark:hover:text-zinc-950">
                        {cart[product.id] ? `Add another · ${cart[product.id]} in bag` : 'Add to bag'}
                      </button>
                    </div>
                  </article>
                ))}
              </div>
              {products.length === 0 && <p className="mt-8 rounded-2xl border border-dashed border-slate-300 p-8 text-center text-slate-500 dark:border-zinc-700 dark:text-zinc-400">No products match that search.</p>}
            </div>
          </section>

          <aside className="h-fit rounded-3xl border border-black/5 bg-white p-5 shadow-sm lg:sticky lg:top-24 dark:border-white/10 dark:bg-zinc-900 sm:p-6">
            {ordered ? (
              <div className="py-8 text-center">
                <CheckCircle2 className="mx-auto size-12 text-emerald-600" />
                <h2 className="mt-4 text-xl font-bold">Order received!</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-500 dark:text-zinc-400">That was a demo checkout. In a real store, payment and fulfilment would follow.</p>
                <button type="button" onClick={() => { setOrdered(false); setCart({}) }} className="mt-6 rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white dark:bg-white dark:text-zinc-950">Continue shopping</button>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-bold">Your bag</h2>
                  <span className="text-sm text-slate-500 dark:text-zinc-400">{itemCount} items</span>
                </div>
                {itemCount === 0 ? (
                  <div className="mt-6 rounded-2xl bg-slate-50 px-5 py-9 text-center dark:bg-zinc-800/70">
                    <ShoppingBag className="mx-auto size-7 text-slate-400" />
                    <p className="mt-3 font-medium">Your bag is waiting</p>
                    <p className="mt-1 text-sm text-slate-500 dark:text-zinc-400">Add something good to get started.</p>
                  </div>
                ) : (
                  <div className="mt-5 divide-y divide-slate-100 dark:divide-zinc-800">
                    {demoProducts.filter((product) => cart[product.id]).map((product) => (
                      <div key={product.id} className="flex gap-3 py-4 first:pt-0">
                        <div className={`flex size-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-2xl ${product.accent}`} aria-hidden="true">{product.emoji}</div>
                        <div className="min-w-0 flex-1">
                          <div className="flex justify-between gap-2"><p className="truncate text-sm font-semibold">{product.name}</p><p className="whitespace-nowrap text-sm font-semibold">{formatKes(product.price * cart[product.id])}</p></div>
                          <p className="mt-1 text-xs text-slate-500 dark:text-zinc-400">{formatKes(product.price)} each</p>
                          <div className="mt-2 flex items-center gap-2">
                            <button type="button" onClick={() => adjust(product.id, -1)} aria-label={`Remove one ${product.name}`} className="rounded-md border border-slate-200 p-1 dark:border-zinc-700"><Minus className="size-3" /></button>
                            <span className="min-w-5 text-center text-sm">{cart[product.id]}</span>
                            <button type="button" onClick={() => adjust(product.id, 1)} aria-label={`Add one ${product.name}`} className="rounded-md border border-slate-200 p-1 dark:border-zinc-700"><Plus className="size-3" /></button>
                            <button type="button" onClick={() => setCart((current) => { const next = { ...current }; delete next[product.id]; return next })} aria-label={`Remove ${product.name} from bag`} className="ml-auto rounded-md p-1 text-slate-400 hover:text-rose-600"><Trash2 className="size-4" /></button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
                <div className="mt-5 space-y-3 border-t border-slate-100 pt-5 text-sm dark:border-zinc-800">
                  <div className="flex justify-between"><span className="text-slate-500 dark:text-zinc-400">Subtotal</span><span>{formatKes(subtotal)}</span></div>
                  <div className="flex justify-between"><span className="text-slate-500 dark:text-zinc-400">Delivery</span><span>{delivery === 0 ? 'Free' : formatKes(delivery)}</span></div>
                  <div className="flex justify-between border-t border-slate-100 pt-3 text-base font-bold dark:border-zinc-800"><span>Total</span><span>{formatKes(subtotal + delivery)}</span></div>
                </div>
                <button type="button" disabled={itemCount === 0} onClick={() => setOrdered(true)} className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-700 px-4 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-40">
                  Continue to checkout <ArrowRight className="size-4" />
                </button>
                <p className="mt-3 text-center text-xs text-slate-500 dark:text-zinc-400">Free delivery over KSh 5,000</p>
              </>
            )}
          </aside>
        </div>
      </div>
    </div>
  )
}
