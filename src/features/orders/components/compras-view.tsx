"use client";

import { useMemo, useState } from "react";
import {
  Wallet,
  Plus,
  Camera,
  CheckCircle2,
  Circle,
  MapPin,
  Package,
  ReceiptText,
  Send,
  UserCheck,
  Store,
  Warehouse,
  Trash2,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

type CurrencyFund = { id: string; currency: string; initial: number; remaining: number };
type BuyItem = { id: string; lugar: string; producto: string; cantidad: number; precioEst?: number; comprado: boolean };
type Purchase = { id: string; item: string; cantidad: number; precio: number; moneda: string; lugar: string; facturaFoto?: string; hora: string };
type Delivery = { id: string; recibidoPor: string; lugarDestino: "tienda" | "almacen"; foto?: string; hora: string; items: string[] };

const INITIAL_FUNDS: CurrencyFund[] = [
  { id: "f1", currency: "CUP", initial: 15000, remaining: 15000 },
  { id: "f2", currency: "USD", initial: 120, remaining: 120 },
];

const INITIAL_LIST: BuyItem[] = [
  { id: "l1", lugar: "Mercado", producto: "Refresco", cantidad: 40, precioEst: 200, comprado: false },
  { id: "l2", lugar: "Mercado", producto: "Harina", cantidad: 10, precioEst: 500, comprado: false },
  { id: "l3", lugar: "Almacén mayorista", producto: "Aceite", cantidad: 6, precioEst: 900, comprado: false },
  { id: "l4", lugar: "Mercado", producto: "Azúcar", cantidad: 8, precioEst: 350, comprado: false },
];

const SYSTEM_USERS = ["Ana (Dependiente)", "Carlos (Cocinero)", "María (Barista)", "Dueño"];

export function ComprasView() {
  const [funds, setFunds] = useState<CurrencyFund[]>(INITIAL_FUNDS);
  const [list, setList] = useState<BuyItem[]>(INITIAL_LIST);
  const [purchases, setPurchases] = useState<Purchase[]>([]);
  const [deliveries, setDeliveries] = useState<Delivery[]>([]);
  const [progressFilter, setProgressFilter] = useState<"productos" | "items" | "lugar">("productos");
  const [placeFilter, setPlaceFilter] = useState<string>("Todos");

  // add purchase form
  const [pItem, setPItem] = useState("");
  const [pQty, setPQty] = useState<number>(1);
  const [pPrice, setPPrice] = useState<number>(0);
  const [pCurrency, setPCurrency] = useState("CUP");
  const [pLugar, setPLugar] = useState("");
  const [pFoto, setPFoto] = useState<string | undefined>();

  // delivery form
  const [receiver, setReceiver] = useState(SYSTEM_USERS[0]);
  const [otherReceiver, setOtherReceiver] = useState("");
  const [useOtherReceiver, setUseOtherReceiver] = useState(false);
  const [destino, setDestino] = useState<"tienda" | "almacen">("tienda");
  const [deliveryFoto, setDeliveryFoto] = useState<string | undefined>();
  const [deliverySelection, setDeliverySelection] = useState<Record<string, boolean>>({});

  const lugares = useMemo(() => ["Todos", ...Array.from(new Set(list.map((i) => i.lugar)))], [list]);
  const visibleList = list.filter((i) => (placeFilter === "Todos" ? true : i.lugar === placeFilter));

  const progress = useMemo(() => {
    if (progressFilter === "productos") {
      const total = list.reduce((a, i) => a + i.cantidad, 0);
      const done = list.filter((i) => i.comprado).reduce((a, i) => a + i.cantidad, 0);
      return { done, total, label: "productos comprados" };
    }
    if (progressFilter === "items") {
      const total = list.length;
      const done = list.filter((i) => i.comprado).length;
      return { done, total, label: "ítems comprados" };
    }
    // lugar
    const groups = Array.from(new Set(list.map((i) => i.lugar)));
    const total = groups.length;
    const done = groups.filter((g) => list.filter((i) => i.lugar === g).every((i) => i.comprado)).length;
    return { done, total, label: "lugares completados" };
  }, [list, progressFilter]);

  const pct = progress.total === 0 ? 0 : Math.round((progress.done / progress.total) * 100);

  function toggleBought(id: string) {
    setList((prev) => prev.map((i) => (i.id === id ? { ...i, comprado: !i.comprado } : i)));
  }

  function onPurchasePhoto(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setPFoto(URL.createObjectURL(file));
  }
  function onDeliveryPhoto(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setDeliveryFoto(URL.createObjectURL(file));
  }

  function addPurchase(e: React.FormEvent) {
    e.preventDefault();
    if (!pItem.trim() || pQty <= 0 || pPrice <= 0) return;
    const purchase: Purchase = {
      id: crypto.randomUUID(),
      item: pItem.trim(),
      cantidad: pQty,
      precio: pPrice,
      moneda: pCurrency,
      lugar: pLugar.trim() || "Sin lugar",
      facturaFoto: pFoto,
      hora: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };
    setPurchases((prev) => [purchase, ...prev]);
    setFunds((prev) => prev.map((f) => (f.currency === pCurrency ? { ...f, remaining: Math.max(0, f.remaining - pPrice) } : f)));
    // mark matching list item as bought (simple match by name)
    setList((prev) => {
      const idx = prev.findIndex((i) => i.producto.toLowerCase() === pItem.trim().toLowerCase() && !i.comprado);
      if (idx === -1) return prev;
      return prev.map((i, k) => (k === idx ? { ...i, comprado: true } : i));
    });
    setPItem("");
    setPQty(1);
    setPPrice(0);
    setPLugar("");
    setPFoto(undefined);
  }

  function submitDelivery() {
    const who = useOtherReceiver ? otherReceiver.trim() : receiver;
    if (!who) return;
    const selectedItems = purchases.filter((p) => deliverySelection[p.id]).map((p) => `${p.item} x${p.cantidad}`);
    const finalItems = selectedItems.length > 0 ? selectedItems : purchases.map((p) => `${p.item} x${p.cantidad}`);
    if (finalItems.length === 0) return;
    const d: Delivery = {
      id: crypto.randomUUID(),
      recibidoPor: who,
      lugarDestino: destino,
      foto: deliveryFoto,
      hora: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      items: finalItems,
    };
    setDeliveries((prev) => [d, ...prev]);
    setDeliveryFoto(undefined);
    setDeliverySelection({});
    setOtherReceiver("");
    setUseOtherReceiver(false);
  }

  return (
    <div className="space-y-4">
      <div>
        <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">Mensajero</p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-foreground">Compras</h1>
        <p className="mt-1 text-sm text-muted-foreground">Fondo asignado, lista de compras y entrega al local.</p>
      </div>

      {/* Fondo */}
      <section className="space-y-3">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-base font-semibold text-foreground">Fondo</h2>
          <p className="text-xs text-muted-foreground">Se descuenta con cada compra</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {funds.map((f) => (
            <Card key={f.id} className="gap-0 py-4">
              <CardContent className="px-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">{f.currency}</p>
                    <p className="mt-1 text-2xl font-semibold text-foreground">{f.remaining.toLocaleString("es-CU")}</p>
                    <p className="mt-1 text-xs text-muted-foreground">de {f.initial.toLocaleString("es-CU")} {f.currency}</p>
                  </div>
                  <div className="flex size-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-300">
                    <Wallet className="size-5" />
                  </div>
                </div>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-muted">
                  <div className="h-full rounded-full bg-emerald-500" style={{ width: `${f.initial === 0 ? 0 : (f.remaining / f.initial) * 100}%` }} />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Progreso */}
      <Card className="py-5 shadow-sm">
        <CardContent className="space-y-3 px-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">Progreso de compras</p>
              <p className="text-sm text-muted-foreground">{progress.done}/{progress.total} {progress.label}</p>
            </div>
            <div className="flex gap-2 overflow-x-auto pb-1">
              {([
                { k: "productos", label: "Productos" },
                { k: "items", label: "Ítems" },
                { k: "lugar", label: "Por lugar" },
              ] as const).map((o) => (
                <button key={o.k} type="button" onClick={() => setProgressFilter(o.k)} className={cn("shrink-0 rounded-full border px-3 py-1.5 text-xs font-medium", progressFilter === o.k ? "border-primary bg-primary text-primary-foreground" : "bg-background text-muted-foreground hover:text-foreground")}>
                  {o.label}
                </button>
              ))}
            </div>
          </div>
          <div className="h-3 overflow-hidden rounded-full bg-muted">
            <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${pct}%` }} />
          </div>
          <p className="text-xs text-muted-foreground">{pct}% completado</p>
        </CardContent>
      </Card>

      <div className="grid gap-4 xl:grid-cols-2">
        {/* Lista de compra */}
        <Card className="py-0 shadow-sm">
          <CardHeader className="border-b px-5 py-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <CardTitle className="text-base">Lista de compra</CardTitle>
                <p className="mt-1 text-sm text-muted-foreground">Indicaciones del dueño (dónde y qué comprar).</p>
              </div>
              <select value={placeFilter} onChange={(e) => setPlaceFilter(e.target.value)} className="h-9 rounded-md border border-input bg-background px-3 text-sm">
                {lugares.map((l) => <option key={l} value={l}>{l === "Todos" ? "Todos los lugares" : l}</option>)}
              </select>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y">
              {visibleList.map((item) => (
                <button key={item.id} type="button" onClick={() => toggleBought(item.id)} className="flex w-full items-start gap-3 px-4 py-3 text-left hover:bg-muted/20">
                  {item.comprado ? <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-emerald-600" /> : <Circle className="mt-0.5 size-5 shrink-0 text-muted-foreground" />}
                  <div className="min-w-0 flex-1">
                    <p className={cn("text-sm font-medium", item.comprado ? "text-muted-foreground line-through" : "text-foreground")}>{item.producto}</p>
                    <p className="mt-0.5 text-xs text-muted-foreground inline-flex items-center gap-1"><MapPin className="size-3.5" />{item.lugar} · Cant: {item.cantidad}{item.precioEst ? ` · Ref: ${item.precioEst}` : ""}</p>
                  </div>
                  <span className={cn("shrink-0 rounded-full px-2 py-1 text-[11px] font-medium", item.comprado ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300" : "bg-muted text-muted-foreground")}>
                    {item.comprado ? "Comprado" : "Pendiente"}
                  </span>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Agregar compra */}
        <Card className="py-5 shadow-sm">
          <CardHeader className="px-5 pb-0">
            <CardTitle className="text-base">Agregar compra</CardTitle>
            <p className="mt-1 text-sm text-muted-foreground">Registra lo comprado (descuenta del fondo).</p>
          </CardHeader>
          <CardContent className="px-5">
            <form onSubmit={addPurchase} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="p-item">Ítem / producto</Label>
                  <Input id="p-item" value={pItem} onChange={(e) => setPItem(e.target.value)} placeholder="Ej: Refresco" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="p-lugar">Lugar</Label>
                  <Input id="p-lugar" value={pLugar} onChange={(e) => setPLugar(e.target.value)} placeholder="Ej: Mercado" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="p-qty">Cantidad</Label>
                  <Input id="p-qty" type="number" min={1} value={pQty} onChange={(e) => setPQty(Math.max(1, Number(e.target.value) || 1))} required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="p-price">Precio total</Label>
                  <Input id="p-price" type="number" min={0} value={pPrice} onChange={(e) => setPPrice(Math.max(0, Number(e.target.value) || 0))} required />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="p-currency">Moneda</Label>
                <select id="p-currency" value={pCurrency} onChange={(e) => setPCurrency(e.target.value)} className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm">
                  {funds.map((f) => <option key={f.currency} value={f.currency}>{f.currency}</option>)}
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="p-foto">Foto de la factura</Label>
                <label className="inline-flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-md border border-border bg-background px-4 text-sm font-medium hover:bg-muted sm:w-auto">
                  <Camera className="size-4" /> Tomar / subir foto
                  <input id="p-foto" type="file" accept="image/*" capture="environment" className="hidden" onChange={onPurchasePhoto} />
                </label>
                {pFoto ? <img src={pFoto} alt="Factura" className="mt-2 h-32 w-full max-w-xs rounded-lg border object-cover" /> : null}
              </div>
              <Button type="submit" className="w-full gap-2 sm:w-auto"><Plus className="size-4" /> Registrar compra</Button>
            </form>
          </CardContent>
        </Card>
      </div>

      {/* Compras registradas */}
      <Card className="py-0 shadow-sm">
        <CardHeader className="border-b px-5 py-4">
          <CardTitle className="text-base">Compras registradas</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {purchases.length === 0 ? (
            <p className="px-5 py-8 text-center text-sm text-muted-foreground">Aún no hay compras registradas.</p>
          ) : (
            <div className="divide-y">
              {purchases.map((p) => (
                <div key={p.id} className="flex items-start gap-3 px-4 py-3">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground"><ReceiptText className="size-5" /></div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <p className="text-sm font-medium text-foreground">{p.item} <span className="text-muted-foreground">x{p.cantidad}</span></p>
                      <p className="text-sm font-semibold text-foreground">{p.precio.toLocaleString("es-CU")} {p.moneda}</p>
                    </div>
                    <p className="mt-0.5 text-xs text-muted-foreground">{p.lugar} · {p.hora}</p>
                    {p.facturaFoto ? <img src={p.facturaFoto} alt="Factura" className="mt-2 h-20 w-28 rounded-md border object-cover" /> : null}
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Entrega en el local */}
      <Card className="py-5 shadow-sm">
        <CardHeader className="px-5 pb-0">
          <CardTitle className="text-base">Entrega en el local</CardTitle>
          <p className="mt-1 text-sm text-muted-foreground">Cuando termines, registra quién recibió la mercancía. La entrada se registra en el IPV del lugar seleccionado.</p>
        </CardHeader>
        <CardContent className="space-y-4 px-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label>Usuario que recibió</Label>
              {!useOtherReceiver ? (
                <select value={receiver} onChange={(e) => setReceiver(e.target.value)} className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm">
                  {SYSTEM_USERS.map((u) => <option key={u} value={u}>{u}</option>)}
                </select>
              ) : (
                <Input value={otherReceiver} onChange={(e) => setOtherReceiver(e.target.value)} placeholder="Nombre de quien recibió" />
              )}
              <button type="button" className="text-xs font-medium text-primary hover:underline" onClick={() => setUseOtherReceiver((v) => !v)}>
                {useOtherReceiver ? "Usar usuario del sistema" : "+ Agregar otro (no registrado)"}
              </button>
            </div>
            <div className="space-y-2">
              <Label>Destino (entrada IPV)</Label>
              <select value={destino} onChange={(e) => setDestino(e.target.value as "tienda" | "almacen")} className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm">
                <option value="tienda">Tienda (punto de venta)</option>
                <option value="almacen">Almacén</option>
              </select>
              <p className="text-xs text-muted-foreground inline-flex items-center gap-1">
                {destino === "tienda" ? <Store className="size-3.5" /> : <Warehouse className="size-3.5" />}
                La mercancía entrará al IPV de {destino === "tienda" ? "tienda" : "almacén"}.
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <Label>Productos entregados</Label>
            {purchases.length === 0 ? (
              <p className="text-sm text-muted-foreground">Registra compras primero (o se entregará la lista completa).</p>
            ) : (
              <div className="grid gap-2 sm:grid-cols-2">
                {purchases.map((p) => (
                  <label key={p.id} className="flex items-center gap-2 rounded-lg border px-3 py-2 text-sm">
                    <input type="checkbox" checked={!!deliverySelection[p.id]} onChange={(e) => setDeliverySelection((prev) => ({ ...prev, [p.id]: e.target.checked }))} className="size-4 rounded border" />
                    <span className="min-w-0 flex-1 truncate">{p.item} x{p.cantidad}</span>
                  </label>
                ))}
              </div>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="d-foto">Foto de la entrega</Label>
            <label className="inline-flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-md border border-border bg-background px-4 text-sm font-medium hover:bg-muted sm:w-auto">
              <Camera className="size-4" /> Tomar / subir foto
              <input id="d-foto" type="file" accept="image/*" capture="environment" className="hidden" onChange={onDeliveryPhoto} />
            </label>
            {deliveryFoto ? <img src={deliveryFoto} alt="Entrega" className="mt-2 h-32 w-full max-w-xs rounded-lg border object-cover" /> : null}
          </div>

          <Button onClick={submitDelivery} className="w-full gap-2 sm:w-auto" disabled={purchases.length === 0}>
            <Send className="size-4" /> Registrar entrega
          </Button>
        </CardContent>
      </Card>

      {/* Entregas registradas */}
      {deliveries.length > 0 ? (
        <Card className="py-0 shadow-sm">
          <CardHeader className="border-b px-5 py-4">
            <CardTitle className="text-base">Entregas registradas</CardTitle>
          </CardHeader>
          <CardContent className="divide-y p-0">
            {deliveries.map((d) => (
              <div key={d.id} className="px-4 py-4">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="text-sm font-medium text-foreground inline-flex items-center gap-2"><UserCheck className="size-4 text-emerald-600" />Recibido por: {d.recibidoPor}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{d.hora} · Entrada a IPV: {d.lugarDestino === "tienda" ? "Tienda" : "Almacén"}</p>
                  </div>
                  <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-medium text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300">Entregado</span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground"><span className="font-medium text-foreground">Productos:</span> {d.items.join(", ")}</p>
                {d.foto ? <img src={d.foto} alt="Foto entrega" className="mt-3 h-28 w-full max-w-[180px] rounded-lg border object-cover" /> : null}
              </div>
            ))}
          </CardContent>
        </Card>
      ) : null}
    </div>
  );
}
