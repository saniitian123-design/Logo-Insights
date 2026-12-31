import { useEffect, useState, type ReactNode, type FormEvent } from "react";
import { Link, useLocation } from "wouter";
import { ArrowLeft, ArrowRight, Minus, Plus, ShoppingBag, Trash2, Truck, CreditCard, ShieldCheck } from "lucide-react";
import { formatStorePrice, storeApi, type StoreProduct } from "../store/api";
import { useStoreCart } from "../store/cart-context";

type Address = { first_name: string; last_name: string; address_1: string; address_2: string; city: string; state: string; postcode: string; country: string; email: string; phone: string };
const emptyAddress: Address = { first_name:"", last_name:"", address_1:"", address_2:"", city:"", state:"", postcode:"", country:"IN", email:"", phone:"" };

function StoreNotice({ children }: { children: ReactNode }) {
  return <div className="border border-primary/30 bg-primary/5 text-primary px-5 py-4 text-sm">{children}</div>;
}

export default function ShopPage({ mode = "shop" }: { mode?: "shop" | "cart" | "checkout" }) {
  const { cart, loading: cartLoading, error: cartError, add, update, remove, refresh } = useStoreCart();
  const [, navigate] = useLocation();
  const [products, setProducts] = useState<StoreProduct[]>([]);
  const [categories, setCategories] = useState<{id:number;name:string;slug:string;count:number}[]>([]);
  const [category, setCategory] = useState(0);
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState("");
  const [busyId, setBusyId] = useState<number | null>(null);
  const [payment, setPayment] = useState<"divyora_upi" | "cod">("divyora_upi");
  const [address, setAddress] = useState<Address>(emptyAddress);
  const [placingOrder, setPlacingOrder] = useState(false);
  const [order, setOrder] = useState<any>(null);

  useEffect(() => {
    if (mode !== "shop") return;
    setLoading(true);
    Promise.all([storeApi.getProducts(category || undefined), storeApi.getCategories()])
      .then(([items, cats]) => { setProducts(items); setCategories(cats); })
      .catch(e => setNotice(e instanceof Error ? e.message : "Store catalogue is unavailable."))
      .finally(() => setLoading(false));
  }, [mode, category]);

  const cartItems = cart?.items || [];
  const total = cart?.totals ? Number(cart.totals.total_price || 0) / Math.pow(10, cart.totals.currency_minor_unit || 2) : 0;
  const currency = cart?.totals?.currency_code || "INR";
  const codQuantity = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const codFee = payment === "cod" ? codQuantity * 10 : 0;
  const money = (value: number) => new Intl.NumberFormat("en-IN", { style:"currency", currency, maximumFractionDigits:2 }).format(value);

  async function addProduct(id: number) {
    setBusyId(id); setNotice("");
    try { await add(id); setNotice("Added to your bag."); }
    catch (e) { setNotice(e instanceof Error ? e.message : "Could not add this item."); }
    finally { setBusyId(null); }
  }
  async function placeOrder(event: FormEvent) {
    event.preventDefault(); setPlacingOrder(true); setNotice("");
    try {
      const payload = {
        billing_address: address,
        shipping_address: address,
        payment_method: payment,
        payment_data: [],
      };
      const result = await storeApi.checkout(payload);
      setOrder(result);
      await refresh();
    } catch (e) { setNotice(e instanceof Error ? e.message : "Order could not be placed. Please check your details."); }
    finally { setPlacingOrder(false); }
  }

  return (
    <main className="min-h-screen bg-background pt-36 pb-24">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-primary uppercase tracking-[0.3em] text-xs mb-3">DIVYORA • Curated Luxury</p>
            <h1 className="font-serif text-5xl md:text-6xl gold-text-gradient">{mode === "shop" ? "The Collection" : mode === "cart" ? "Your Shopping Bag" : "Secure Checkout"}</h1>
            <p className="text-muted-foreground mt-4 max-w-2xl">{mode === "shop" ? "Discover sarees, jewellery and rare pieces selected for timeless elegance." : mode === "cart" ? "Review your selection before proceeding." : "Complete your details and choose your preferred payment method."}</p>
          </div>
          {mode !== "shop" && <Link href="/shop" className="text-primary uppercase tracking-widest text-xs flex items-center gap-2"><ArrowLeft className="w-4 h-4"/> Continue shopping</Link>}
        </div>

        {notice && <div className="mb-6"><StoreNotice>{notice}</StoreNotice></div>}
        {cartError && <div className="mb-6"><StoreNotice>Store connection: {cartError}. The WooCommerce store service needs to be enabled before live orders can be accepted.</StoreNotice></div>}

        {mode === "shop" && <>
          <div className="flex gap-3 overflow-x-auto pb-5 mb-8">
            <button onClick={() => setCategory(0)} className={`px-5 py-2 border text-xs uppercase tracking-widest whitespace-nowrap ${category===0?"border-primary text-primary":"border-border text-muted-foreground"}`}>All pieces</button>
            {categories.map(c => <button key={c.id} onClick={() => setCategory(c.id)} className={`px-5 py-2 border text-xs uppercase tracking-widest whitespace-nowrap ${category===c.id?"border-primary text-primary":"border-border text-muted-foreground"}`}>{c.name}</button>)}
          </div>
          {loading ? <p className="text-muted-foreground py-16 text-center">Loading the collection…</p> : products.length === 0 ? <StoreNotice>No published products are available yet. Add products in WooCommerce to display them here.</StoreNotice> : <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {products.map(product => <article key={product.id} className="group">
              <div className="aspect-[4/5] bg-card border border-border overflow-hidden relative">
                {product.images?.[0]?.src ? <img src={product.images[0].src} alt={product.images[0].alt || product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"/> : <div className="w-full h-full flex items-center justify-center text-muted-foreground"><ShoppingBag className="w-10 h-10"/></div>}
                {!product.is_in_stock && <span className="absolute top-3 left-3 bg-background/90 px-3 py-1 text-[10px] uppercase tracking-widest">Out of stock</span>}
              </div>
              <div className="pt-4">
                <h2 className="font-serif text-xl">{product.name}</h2>
                <p className="text-primary tracking-wider mt-1">{formatStorePrice(product.prices)}</p>
                <button disabled={!product.is_in_stock || busyId===product.id} onClick={() => void addProduct(product.id)} className="mt-4 w-full border border-primary/50 text-primary hover:bg-primary hover:text-primary-foreground disabled:opacity-40 px-4 py-3 uppercase tracking-widest text-xs transition-colors">
                  {busyId===product.id ? "Adding…" : product.is_in_stock ? "Add to bag" : "Unavailable"}
                </button>
              </div>
            </article>)}
          </div>}
        </>}

        {mode === "cart" && <>
          {cartLoading ? <p className="py-12 text-center text-muted-foreground">Loading your bag…</p> : cartItems.length===0 ? <div className="py-16 text-center border border-border"><ShoppingBag className="w-10 h-10 mx-auto text-primary mb-5"/><h2 className="font-serif text-3xl mb-3">Your bag is waiting</h2><p className="text-muted-foreground mb-7">Explore the DIVYORA collection and add something exceptional.</p><Link href="/shop" className="inline-flex bg-primary text-primary-foreground px-7 py-3 uppercase tracking-widest text-xs">Explore collection</Link></div> : <div className="grid lg:grid-cols-[1fr_360px] gap-10">
            <div className="space-y-5">{cartItems.map(item => <div key={item.key} className="flex gap-5 border-b border-border pb-5">
              <div className="w-24 h-28 bg-card shrink-0">{item.images?.[0]?.src && <img src={item.images[0].src} alt={item.name} className="w-full h-full object-cover"/>}</div>
              <div className="flex-1"><h2 className="font-serif text-xl">{item.name}</h2><p className="text-primary mt-1">{formatStorePrice(item.prices)}</p><div className="flex items-center gap-3 mt-4">
                <button aria-label="Decrease quantity" onClick={() => void update(item.key, Math.max(1,item.quantity-1))} className="border border-border p-2"><Minus className="w-3 h-3"/></button><span>{item.quantity}</span><button aria-label="Increase quantity" onClick={() => void update(item.key,item.quantity+1)} className="border border-border p-2"><Plus className="w-3 h-3"/></button><button onClick={() => void remove(item.key)} className="ml-3 text-muted-foreground hover:text-red-400"><Trash2 className="w-4 h-4"/></button>
              </div></div>
            </div>)}</div>
            <aside className="border border-border p-6 h-fit"><h2 className="font-serif text-2xl mb-6">Order Summary</h2><div className="flex justify-between text-sm mb-3"><span className="text-muted-foreground">Items</span><span>{cart?.items_count || 0}</span></div><div className="flex justify-between text-sm mb-5"><span className="text-muted-foreground">Shipping & taxes</span><span>Calculated at checkout</span></div><div className="border-t border-border pt-5 flex justify-between text-lg"><span>Subtotal</span><strong className="text-primary">{money(total)}</strong></div><button onClick={() => navigate("/checkout")} className="w-full mt-7 bg-primary text-primary-foreground py-4 uppercase tracking-widest text-xs flex items-center justify-center gap-2">Proceed to checkout <ArrowRight className="w-4 h-4"/></button><p className="text-xs text-muted-foreground mt-4 flex gap-2"><ShieldCheck className="w-4 h-4 shrink-0"/> Your order is processed securely by WooCommerce.</p></aside>
          </div>}
        </>}

        {mode === "checkout" && !order && <>
          {cartItems.length===0 ? <StoreNotice>Your bag is empty. <Link href="/shop" className="underline">Browse the collection.</Link></StoreNotice> : <form onSubmit={placeOrder} className="grid lg:grid-cols-[1fr_360px] gap-10">
            <div className="space-y-8">
              <section className="border border-border p-6 md:p-8"><h2 className="font-serif text-2xl mb-6">Delivery details</h2><div className="grid sm:grid-cols-2 gap-4">
                {(["first_name","last_name","email","phone","address_1","address_2","city","state","postcode"] as (keyof Address)[]).map(key => <label key={key} className={`block ${key==="address_1"||key==="address_2"?"sm:col-span-2":""}`}><span className="block text-xs uppercase tracking-widest text-muted-foreground mb-2">{key.replace("_"," ")}</span><input required={key!=="address_2"} type={key==="email"?"email":"text"} value={address[key]} onChange={e=>setAddress(a=>({...a,[key]:e.target.value}))} className="w-full bg-transparent border border-border px-4 py-3 outline-none focus:border-primary"/></label>)}
              </div><p className="text-xs text-muted-foreground mt-4">Country: India</p></section>
              <section className="border border-border p-6 md:p-8"><h2 className="font-serif text-2xl mb-6">Payment method</h2><div className="space-y-3">
                <label className={`flex gap-4 border p-4 cursor-pointer ${payment==="divyora_upi"?"border-primary bg-primary/5":"border-border"}`}><input type="radio" checked={payment==="divyora_upi"} onChange={()=>setPayment("divyora_upi")}/><div><strong className="block">Pay by UPI</strong><span className="text-sm text-muted-foreground">Pay to 8420446661@pthdfc. Your order stays on hold until DIVYORA verifies the payment.</span></div><CreditCard className="ml-auto text-primary"/></label>
                <label className={`flex gap-4 border p-4 cursor-pointer ${payment==="cod"?"border-primary bg-primary/5":"border-border"}`}><input type="radio" checked={payment==="cod"} onChange={()=>setPayment("cod")}/><div><strong className="block">Cash on Delivery</strong><span className="text-sm text-muted-foreground">Pay when your order arrives. COD handling fee: ₹10 per item quantity.</span></div><Truck className="ml-auto text-primary"/></label>
              </div></section>
            </div>
            <aside className="border border-border p-6 h-fit"><h2 className="font-serif text-2xl mb-5">Your order</h2>{cartItems.map(item=><div key={item.key} className="flex justify-between gap-4 text-sm py-2"><span>{item.name} × {item.quantity}</span><span>{money(Number(item.totals.line_total)/Math.pow(10,item.totals.currency_minor_unit||2))}</span></div>)}{payment==="cod" && <div className="flex justify-between text-sm mt-3"><span className="text-muted-foreground">COD handling fee</span><span>{money(codFee)}</span></div>}<div className="border-t border-border mt-4 pt-4 flex justify-between"><span>Estimated total</span><strong className="text-primary">{money(total + codFee)}</strong></div>{payment==="cod" && <p className="text-xs text-muted-foreground mt-2">COD handling: {codQuantity} item(s) × ₹10 = {money(codFee)}. Added by the DIVYORA WooCommerce plugin.</p>}<button disabled={placingOrder} className="w-full mt-7 bg-primary text-primary-foreground py-4 uppercase tracking-widest text-xs disabled:opacity-50">{placingOrder?"Placing order…":"Place order"}</button><p className="text-xs text-muted-foreground mt-4">By placing your order, you agree to our store terms and policies.</p></aside>
          </form>}
        </>}

        {mode === "checkout" && order && <div className="max-w-2xl mx-auto border border-primary/30 p-8 md:p-12 text-center"><ShieldCheck className="w-12 h-12 text-primary mx-auto mb-5"/><p className="text-primary uppercase tracking-widest text-xs mb-3">Order received</p><h2 className="font-serif text-4xl mb-4">Thank you for choosing DIVYORA.</h2><p className="text-muted-foreground">Order #{order.order_id || order.order_number || ""} has been submitted. Please follow the payment instructions shown by the store and keep your order number for reference.</p>{payment==="divyora_upi" && <div className="border border-border p-5 mt-7 text-left"><p className="text-xs uppercase tracking-widest text-primary mb-3">UPI payment details</p><p className="text-sm">UPI ID: <strong>8420446661@pthdfc</strong></p><a className="inline-flex mt-4 bg-primary text-primary-foreground px-5 py-3 text-xs uppercase tracking-widest" href={`upi://pay?pa=8420446661%40pthdfc&pn=DIVYORA&cu=INR&tn=DIVYORA%20Order%20${order.order_number || order.order_id || ""}`}>Open UPI app</a><p className="text-xs text-muted-foreground mt-3">Pay the exact amount shown in your order confirmation and share the UPI transaction reference with DIVYORA. The order stays on hold until payment is verified.</p></div>}<Link href="/shop" className="inline-flex mt-8 bg-primary text-primary-foreground px-8 py-3 uppercase tracking-widest text-xs">Continue shopping</Link></div>}
      </div>
    </main>
  );
}
