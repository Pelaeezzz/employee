"use client";

import { useMemo, useState } from "react";
import { Plus, Minus, UtensilsCrossed, Receipt, Send, X, CheckCircle2, Users } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

type TableStatus = "libre" | "ocupada" | "cuenta";

type MenuItem = { id: string; name: string; price: number; category: string };
type OrderLine = { menuItemId: string; name: string; price: number; qty: number; note?: string };

type TableOrder = {
  tableId: string;
  openedAt: string;
  guests: number;
  lines: OrderLine[];
  notes?: string;
  sentToKitchen: boolean;
};

type Table = { id: string; name: string; seats: number; status: TableStatus };

const MENU: MenuItem[] = [
  { id: "m1", name: "Hamburguesa clásica", price: 850, category: "Comida" },
  { id: "m2", name: "Pizza cheese", price: 1200, category: "Comida" },
  { id: "m3", name: "Papas fritas", price: 450, category: "Comida" },
  { id: "m4", name: "Corn dog", price: 500, category: "Comida" },
  { id: "m5", name: "Refresco", price: 250, category: "Bebida" },
  { id: "m6", name: "Cerveza", price: 350, category: "Bebida" },
  { id: "m7", name: "Café", price: 150, category: "Bebida" },
];

const INITIAL_TABLES: Table[] = [
  { id: "t1", name: "Mesa 1", seats: 2, status: "libre" },
  { id: "t2", name: "Mesa 2", seats: 4, status: "ocupada" },
  { id: "t3", name: "Mesa 3", seats: 4, status: "libre" },
  { id: "t4", name: "Mesa 4", seats: 2, status: "libre" },
  { id: "t5", name: "Mesa 5", seats: 6, status: "ocupada" },
  { id: "t6", name: "Mesa 6", seats: 4, status: "libre" },
];

const INITIAL_ORDERS: Record<string, TableOrder> = {
  t2: {
    tableId: "t2",
    openedAt: "12:10 PM",
    guests: 3,
    sentToKitchen: true,
    lines: [
      { menuItemId: "m1", name: "Hamburguesa clásica", price: 850, qty: 2 },
      { menuItemId: "m5", name: "Refresco", price: 250, qty: 2 },
    ],
  },
  t5: {
    tableId: "t5",
    openedAt: "12:25 PM",
    guests: 4,
    sentToKitchen: false,
    notes: "Sin cebolla en una hamburguesa",
    lines: [{ menuItemId: "m2", name: "Pizza cheese", price: 1200, qty: 1 }],
  },
};

function fmt(n: number) {
  return n.toLocaleString("es-CU");
}

const statusStyle: Record<TableStatus, string> = {
  libre: "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300",
  ocupada: "bg-amber-100 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300",
  cuenta: "bg-sky-100 text-sky-800 dark:bg-sky-950/40 dark:text-sky-300",
};

export function MesasView() {
  const [tables, setTables] = useState<Table[]>(INITIAL_TABLES);
  const [orders, setOrders] = useState<Record<string, TableOrder>>(INITIAL_ORDERS);
  const [selectedTableId, setSelectedTableId] = useState<string>("t2");
  const [guestDraft, setGuestDraft] = useState<number>(2);
  const [category, setCategory] = useState<string>("Todas");
  const [message, setMessage] = useState<string | null>(null);

  const selectedTable = tables.find((t) => t.id === selectedTableId) ?? tables[0];
  const currentOrder = orders[selectedTable.id];

  const categories = useMemo(() => ["Todas", ...Array.from(new Set(MENU.map((m) => m.category)))], []);
  const visibleMenu = MENU.filter((m) => (category === "Todas" ? true : m.category === category));
  const total = (currentOrder?.lines ?? []).reduce((acc, l) => acc + l.price * l.qty, 0);

  function openTable(tableId: string) {
    const t = tables.find((x) => x.id === tableId);
    if (!t) return;
    setTables((prev) => prev.map((x) => (x.id === tableId ? { ...x, status: "ocupada" } : x)));
    setOrders((prev) => ({
      ...prev,
      [tableId]: prev[tableId] ?? {
        tableId,
        openedAt: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        guests: guestDraft,
        lines: [],
        sentToKitchen: false,
      },
    }));
    setSelectedTableId(tableId);
    setMessage(`Mesa ${t.name.replace("Mesa ", "")} abierta.`);
  }

  function addItem(item: MenuItem) {
    if (!selectedTable) return;
    if (selectedTable.status === "libre") {
      // auto-open on first add
      openTable(selectedTable.id);
    }
    setOrders((prev) => {
      const existing = prev[selectedTable.id] ?? {
        tableId: selectedTable.id,
        openedAt: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        guests: guestDraft,
        lines: [],
        sentToKitchen: false,
      };
      const lines = [...existing.lines];
      const idx = lines.findIndex((l) => l.menuItemId === item.id);
      if (idx >= 0) lines[idx] = { ...lines[idx], qty: lines[idx].qty + 1 };
      else lines.push({ menuItemId: item.id, name: item.name, price: item.price, qty: 1 });
      return { ...prev, [selectedTable.id]: { ...existing, lines, sentToKitchen: false } };
    });
    setTables((prev) => prev.map((x) => (x.id === selectedTable.id ? { ...x, status: "ocupada" } : x)));
  }

  function changeQty(menuItemId: string, delta: number) {
    setOrders((prev) => {
      const ord = prev[selectedTable.id];
      if (!ord) return prev;
      const lines = ord.lines
        .map((l) => (l.menuItemId === menuItemId ? { ...l, qty: l.qty + delta } : l))
        .filter((l) => l.qty > 0);
      return { ...prev, [selectedTable.id]: { ...ord, lines, sentToKitchen: false } };
    });
  }

  function setNotes(v: string) {
    setOrders((prev) => {
      const ord = prev[selectedTable.id];
      if (!ord) return prev;
      return { ...prev, [selectedTable.id]: { ...ord, notes: v } };
    });
  }

  function sendToKitchen() {
    setOrders((prev) => {
      const ord = prev[selectedTable.id];
      if (!ord || ord.lines.length === 0) return prev;
      return { ...prev, [selectedTable.id]: { ...ord, sentToKitchen: true } };
    });
    setTables((prev) => prev.map((x) => (x.id === selectedTable.id ? { ...x, status: "ocupada" } : x)));
    setMessage(`Pedido de ${selectedTable.name} enviado a cocina.`);
  }

  function requestBill() {
    setTables((prev) => prev.map((x) => (x.id === selectedTable.id ? { ...x, status: "cuenta" } : x)));
    setMessage(`${selectedTable.name} marcada para cuenta.`);
  }

  function closeTable() {
    setTables((prev) => prev.map((x) => (x.id === selectedTable.id ? { ...x, status: "libre" } : x)));
    setOrders((prev) => {
      const next = { ...prev };
      delete next[selectedTable.id];
      return next;
    });
    setMessage(`${selectedTable.name} cerrada y liberada.`);
  }

  return (
    <div className="space-y-4">
      <div>
        <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">Dependiente</p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-foreground">Mesas y pedidos</h1>
        <p className="mt-1 text-sm text-muted-foreground">Abre mesas, toma pedidos y envíalos a cocina.</p>
      </div>

      {message ? (
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-800 dark:border-emerald-900/50 dark:bg-emerald-950/20 dark:text-emerald-300">
          {message}
        </div>
      ) : null}

      <div className="grid gap-4 xl:grid-cols-[360px_1fr]">
        <Card className="py-0 shadow-sm">
          <CardHeader className="border-b px-4 py-4">
            <CardTitle className="text-base">Mesas</CardTitle>
          </CardHeader>
          <CardContent className="p-4">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-2">
              {tables.map((t) => {
                const active = t.id === selectedTable.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setSelectedTableId(t.id)}
                    className={cn(
                      "rounded-xl border p-3 text-left transition-colors",
                      active ? "border-primary bg-primary/5" : "bg-background hover:bg-muted/30",
                    )}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-sm font-semibold text-foreground">{t.name}</p>
                      <span className={cn("rounded-full px-2 py-0.5 text-[10px] font-semibold", statusStyle[t.status])}>
                        {t.status}
                      </span>
                    </div>
                    <p className="mt-2 inline-flex items-center gap-1 text-xs text-muted-foreground">
                      <Users className="size-3.5" /> {t.seats} personas
                    </p>
                  </button>
                );
              })}
            </div>
          </CardContent>
        </Card>

        <div className="space-y-4">
          <Card className="py-0 shadow-sm">
            <CardHeader className="border-b px-4 py-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <CardTitle className="text-base">{selectedTable.name}</CardTitle>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {currentOrder ? `Abierta ${currentOrder.openedAt} · ${currentOrder.guests} comensales` : "Mesa libre. Ábrela para tomar el pedido."}
                  </p>
                </div>
                <span className={cn("self-start rounded-full px-2.5 py-1 text-xs font-semibold", statusStyle[selectedTable.status])}>
                  {selectedTable.status}
                </span>
              </div>
            </CardHeader>
            <CardContent className="space-y-4 p-4">
              {!currentOrder ? (
                <div className="flex flex-col gap-3 rounded-xl border border-dashed p-4 sm:flex-row sm:items-end">
                  <div className="space-y-1.5">
                    <p className="text-sm font-medium text-foreground">Comensales</p>
                    <Input type="number" min={1} value={guestDraft} onChange={(e) => setGuestDraft(Math.max(1, Number(e.target.value) || 1))} className="w-28" />
                  </div>
                  <Button onClick={() => openTable(selectedTable.id)} className="gap-2">
                    <UtensilsCrossed className="size-4" /> Abrir mesa
                  </Button>
                </div>
              ) : (
                <>
                  <div className="flex flex-wrap gap-2">
                    <Button variant="outline" size="sm" className="gap-2" onClick={sendToKitchen}>
                      <Send className="size-4" /> Enviar a cocina
                    </Button>
                    <Button variant="outline" size="sm" className="gap-2" onClick={requestBill}>
                      <Receipt className="size-4" /> Pedir cuenta
                    </Button>
                    <Button variant="outline" size="sm" className="gap-2 text-destructive hover:text-destructive" onClick={closeTable}>
                      <X className="size-4" /> Cerrar mesa
                    </Button>
                    {currentOrder.sentToKitchen ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-medium text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300">
                        <CheckCircle2 className="size-3.5" /> Enviado a cocina
                      </span>
                    ) : null}
                  </div>

                  <div>
                    <p className="mb-2 text-sm font-medium text-foreground">Pedido actual</p>
                    {currentOrder.lines.length === 0 ? (
                      <p className="rounded-lg border border-dashed px-3 py-6 text-center text-sm text-muted-foreground">Sin productos. Agrega desde el menú.</p>
                    ) : (
                      <div className="space-y-2">
                        {currentOrder.lines.map((line) => (
                          <div key={line.menuItemId} className="flex items-center gap-3 rounded-lg border px-3 py-2">
                            <div className="min-w-0 flex-1">
                              <p className="text-sm font-medium text-foreground">{line.name}</p>
                              <p className="text-xs text-muted-foreground">{fmt(line.price)} CUP</p>
                            </div>
                            <div className="flex items-center gap-2">
                              <button type="button" onClick={() => changeQty(line.menuItemId, -1)} className="inline-flex size-8 items-center justify-center rounded-md border hover:bg-muted">
                                <Minus className="size-4" />
                              </button>
                              <span className="w-5 text-center text-sm font-medium">{line.qty}</span>
                              <button type="button" onClick={() => changeQty(line.menuItemId, 1)} className="inline-flex size-8 items-center justify-center rounded-md border hover:bg-muted">
                                <Plus className="size-4" />
                              </button>
                            </div>
                            <p className="w-20 text-right text-sm font-medium text-foreground">{fmt(line.price * line.qty)}</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <p className="text-sm font-medium text-foreground">Notas para cocina</p>
                    <Input value={currentOrder.notes ?? ""} onChange={(e) => setNotes(e.target.value)} placeholder="Ej: Sin cebolla, alergia..." />
                  </div>

                  <div className="flex items-center justify-between border-t pt-3">
                    <span className="text-sm text-muted-foreground">Total</span>
                    <span className="text-lg font-semibold text-foreground">{fmt(total)} CUP</span>
                  </div>
                </>
              )}
            </CardContent>
          </Card>

          <Card className="py-0 shadow-sm">
            <CardHeader className="border-b px-4 py-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <CardTitle className="text-base">Menú</CardTitle>
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {categories.map((c) => (
                    <button key={c} type="button" onClick={() => setCategory(c)} className={cn("shrink-0 rounded-full border px-3 py-1.5 text-xs font-medium", category === c ? "border-primary bg-primary text-primary-foreground" : "bg-background text-muted-foreground hover:text-foreground")}>
                      {c}
                    </button>
                  ))}
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-4">
              <div className="grid gap-2 sm:grid-cols-2">
                {visibleMenu.map((item) => (
                  <button key={item.id} type="button" onClick={() => addItem(item)} className="flex items-center justify-between gap-3 rounded-lg border bg-background px-3 py-3 text-left hover:bg-muted/30">
                    <div>
                      <p className="text-sm font-medium text-foreground">{item.name}</p>
                      <p className="text-xs text-muted-foreground">{item.category}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-foreground">{fmt(item.price)}</span>
                      <span className="inline-flex size-7 items-center justify-center rounded-md bg-primary/10 text-primary"><Plus className="size-4" /></span>
                    </div>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
