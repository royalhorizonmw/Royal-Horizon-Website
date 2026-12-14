"use client";
import React, {type FormEvent, useEffect, useRef, useState} from 'react'
import {jsPDF} from 'jspdf'
import {X,FileText,Download,Send} from 'lucide-react'
import {markup,mountPearl} from './pearl'
import './pearl.css'
type QuotePreview = {
  name: string;
  email: string;
  phone: string;
  division: string;
  requirements: string;
};

export type PublicPost = { id:string; title:string; slug:string; excerpt:string|null; body:string; content_type:string; cover_image_url:string|null; published_at:string|null };
const Pearl=React.memo(function Pearl({open}:{open:(division:string)=>void}){
 const root=useRef<HTMLDivElement>(null)
 useEffect(()=>mountPearl(root.current!,open),[open])
 return <div className="pearl" ref={root} dangerouslySetInnerHTML={{__html:markup}} />
})
function DirectRequest({request}:{request:QuotePreview}) {
  const [state,update] = useState<"idle"|"sending"|"received"|"failed">("idle");
  const [consent,allow] = useState(false);
  async function send() {
    if (!consent || state === "sending" || state === "received") return;
    update("sending");
    const result = await fetch("/api/quote-request",{
      method:"POST",headers:{"Content-Type":"application/json"},
      body:JSON.stringify({...request,consent:true}),signal:AbortSignal.timeout(12000)
    }).catch(()=>null);
    update(result?.status===204 ? "received" : "failed");
  }
  return <section className="mt-4 rounded-xl border border-slate-300 p-4 text-sm">
    {state==="received" ? <p role="status">Request received by our sales team. You can still download your PDF below.</p> : <>
      <label className="flex items-start gap-2">
        <input type="checkbox" className="mt-1" checked={consent} disabled={state==="sending"} onChange={e=>allow(e.target.checked)} />
        I agree to Royal Horizon storing these details to respond to this quotation request.
      </label>
      <button type="button" className="mt-3 rounded-xl bg-orange-700 px-4 py-3 font-bold text-white disabled:opacity-50"
        onClick={send} disabled={!consent||state==="sending"}>
        {state==="sending" ? "Sending…" : "Send directly to sales"}
      </button>
      {state==="failed" && <p role="alert">Receipt could not be confirmed. Retry or use WhatsApp below.</p>}
    </>}
  </section>;
}
export default function Home({intakeEnabled=false}:{intakeEnabled?:boolean}){
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [quoteDraft, setQuoteDraft] = useState<QuotePreview | null>(null);
  const [quotePreview, setQuotePreview] = useState<QuotePreview | null>(null);
 const open=React.useCallback((division:string)=>{
 setQuoteDraft({division,name:'',phone:'',email:'',requirements:''})
 setIsQuoteModalOpen(true)
 },[])
  const handleFormSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    if (data.website) return;
    setQuotePreview({
      name: String(data.name || ""),
      email: String(data.email || ""),
      phone: String(data.phone || ""),
      division: String(data.division || ""),
      requirements: String(data.requirements || ""),
    });
  };

  const closeQuoteModal = () => {
    setIsQuoteModalOpen(false);
    setQuotePreview(null);
    setQuoteDraft(null);
  };

  const downloadQuoteAndOpenWhatsApp = () => {
    if (!quotePreview) return;

    const document = new jsPDF();
    const orange = [255, 90, 31] as const;
    const ash = [71, 85, 105] as const;

    document.setFillColor(...orange);
    document.rect(0, 0, 210, 12, "F");
    document.setTextColor(...ash);
    document.setFont("helvetica", "bold");
    document.setFontSize(18);
    document.text("ROYAL HORIZON LIMITED", 18, 28);
    document.setFontSize(11);
    document.setFont("helvetica", "normal");
    document.text("Quotation Request Brief", 18, 36);
    document.setDrawColor(226, 232, 240);
    document.line(18, 43, 192, 43);

    const fields = [
      ["Name / organisation", quotePreview.name],
      ["Email", quotePreview.email],
      ["Phone", quotePreview.phone],
      ["Primary service line", quotePreview.division],
      ["Prepared", new Date().toLocaleDateString("en-MW")],
    ];
    let y = 55;
    for (const [label, value] of fields) {
      document.setFont("helvetica", "bold");
      document.setFontSize(9);
      document.setTextColor(...orange);
      document.text(label.toUpperCase(), 18, y);
      document.setFont("helvetica", "normal");
      document.setFontSize(11);
      document.setTextColor(...ash);
      document.text(value, 18, y + 6);
      y += 18;
    }

    document.setFont("helvetica", "bold");
    document.setFontSize(9);
    document.setTextColor(...orange);
    document.text("SPECIFICATIONS & QUANTITIES", 18, y + 2);
    document.setFont("helvetica", "normal");
    document.setFontSize(11);
    document.setTextColor(...ash);
    const requirementLines = document.splitTextToSize(quotePreview.requirements, 174) as string[];
    let requirementY = y + 10;
    for (const line of requirementLines) {
      if (requirementY > 272) {
        document.addPage();
        requirementY = 24;
      }
      document.text(line, 18, requirementY);
      requirementY += 6;
    }
    const pageCount = document.getNumberOfPages();
    for (let page = 1; page <= pageCount; page += 1) {
      document.setPage(page);
      document.setFontSize(8);
      document.setTextColor(100, 116, 139);
      document.text("This document is a customer request brief and not a priced quotation.", 18, 282);
      document.text(`Royal Horizon Limited · +265 880 273 292 · Page ${page} of ${pageCount}`, 18, 288);
    }

    const safeName = quotePreview.name.replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "").toLowerCase() || "customer";
    document.save(`royal-horizon-rfq-${safeName}.pdf`);

    const message = [
      "Hello Royal Horizon Limited,",
      "",
      "I would like to request a quotation.",
      `Name / organisation: ${quotePreview.name}`,
      `Email: ${quotePreview.email}`,
      `Phone: ${quotePreview.phone}`,
      `Service line: ${quotePreview.division}`,
      `Requirements: ${quotePreview.requirements}`,
      "",
      "I have downloaded the Royal Horizon RFQ brief and will attach it to this chat.",
    ].join("\n");

    window.open(`https://wa.me/265880273292?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  };

 return (<>
 <Pearl open={open}/>
      {isQuoteModalOpen && (
        <dialog
          ref={(dialog) => { if (dialog && !dialog.open) dialog.showModal(); }}
          onClose={closeQuoteModal}
          aria-labelledby="quote-title"
          className="rh-quote-dialog"
        >
          <div className="relative w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl sm:p-8 dark:bg-slate-800 dark:ring-1 dark:ring-slate-700/60">
            <button
              onClick={(event) => event.currentTarget.closest("dialog")?.close()}
              className="absolute right-6 top-6 text-slate-400 transition hover:text-slate-600 active:scale-90 dark:text-slate-500 dark:hover:text-slate-300"
              aria-label="Close quotation request"
            >
              <X className="h-6 w-6" />
            </button>

            {quotePreview ? (
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-orange-50 px-3 py-1 text-xs font-bold text-orange-700 dark:bg-orange-500/10 dark:text-orange-300"><FileText className="h-3.5 w-3.5" /> Preview RFQ brief</span>
                <h3 id="quote-title" className="mt-4 text-2xl font-bold text-slate-950 dark:text-white">Check your request</h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">Confirm the details, then download the PDF and continue to WhatsApp.</p>
                <dl className="mt-6 divide-y divide-slate-100 rounded-2xl border border-slate-200 bg-slate-50 px-5 dark:divide-slate-700 dark:border-slate-700 dark:bg-slate-900/60">
                  {[
                    ["Name / organisation", quotePreview.name],
                    ["Email", quotePreview.email],
                    ["Phone", quotePreview.phone],
                    ["Service line", quotePreview.division],
                    ["Requirements", quotePreview.requirements],
                  ].map(([label, value]) => (
                    <div key={label} className="py-3">
                      <dt className="text-[10px] font-bold uppercase tracking-wider text-orange-600 dark:text-orange-400">{label}</dt>
                      <dd className="mt-1 whitespace-pre-wrap break-words text-sm leading-relaxed text-slate-700 dark:text-slate-200">{value}</dd>
                    </div>
                  ))}
                </dl>
                {intakeEnabled && <DirectRequest request={quotePreview} />}
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <button onClick={() => { setQuoteDraft(quotePreview); setQuotePreview(null); }} className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-bold text-slate-700 transition active:scale-[0.97] active:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:active:bg-slate-700">Edit details</button>
                  <button onClick={downloadQuoteAndOpenWhatsApp} className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white shadow-md shadow-emerald-600/20 transition hover:bg-emerald-700 active:scale-[0.97] active:bg-emerald-800">
                    <Download className="h-4 w-4" /> Download PDF & Open WhatsApp
                  </button>
                </div>
              </div>
            ) : (
              <>
                <h3 id="quote-title" className="text-2xl font-bold text-slate-950 dark:text-white">
                  Request a Quotation
                </h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                  Prepare your request, then send it to our team on WhatsApp.
                </p>

                <form onSubmit={handleFormSubmit} className="mt-6 space-y-4">
                  <div className="absolute -left-[9999px]" aria-hidden="true">
                    <label htmlFor="company-website">Company website</label>
                    <input id="company-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
                  </div>
                  <div>
                    <label htmlFor="quote-name" className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                      Full Name / Organization
                    </label>
                    <input
                      type="text"
                      id="quote-name" name="name" defaultValue={quoteDraft?.name}
                      required
                      minLength={2}
                      maxLength={120}
                      autoComplete="name"
                      placeholder="e.g. Ministry of Health / John Doe"
                      className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-900 outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 dark:border-slate-700 dark:bg-slate-900/40 dark:text-white dark:placeholder:text-slate-500"
                    />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="quote-email" className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                        Email Address
                      </label>
                      <input
                        type="email"
                        id="quote-email" name="email" defaultValue={quoteDraft?.email}
                        required
                        maxLength={160}
                        autoComplete="email"
                        placeholder="name@company.com"
                        className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-900 outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 dark:border-slate-700 dark:bg-slate-900/40 dark:text-white dark:placeholder:text-slate-500"
                      />
                    </div>
                    <div>
                      <label htmlFor="quote-phone" className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        id="quote-phone" name="phone" defaultValue={quoteDraft?.phone}
                        required
                        minLength={7}
                        maxLength={30}
                        autoComplete="tel"
                        placeholder="+265..."
                        className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-900 outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 dark:border-slate-700 dark:bg-slate-900/40 dark:text-white dark:placeholder:text-slate-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="quote-division" className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                      Primary Service Line
                    </label>
                    <select id="quote-division" name="division" defaultValue={quoteDraft?.division} required className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-900 outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 dark:border-slate-700 dark:bg-slate-900/40 dark:text-white dark:placeholder:text-slate-500">
                      <optgroup label="Royal Horizon Supply">
                        <option>Healthcare</option>
                        <option>Industrial & General Supply</option>
                      </optgroup>
                      <optgroup label="Royal Horizon Solutions">
                        <option>ICT</option>
                        <option value="Commercial Printing">Design, Print &amp; Social Media</option>
                        <option>Facilities</option>
                        <option>Energy</option>
                      </optgroup>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="quote-requirements" className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                      Specifications & Quantities
                    </label>
                    <textarea
                      rows={4}
                      id="quote-requirements" name="requirements" defaultValue={quoteDraft?.requirements}
                      required
                      minLength={10}
                      maxLength={4000}
                      placeholder="Describe the items, quantities, and delivery timeframe needed..."
                      className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-900 outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 dark:border-slate-700 dark:bg-slate-900/40 dark:text-white dark:placeholder:text-slate-500"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 py-3.5 text-sm font-semibold text-white shadow-md transition hover:from-orange-600 hover:to-orange-700 active:scale-[0.97] active:shadow-sm"
                  >
                    <Send className="h-4 w-4" /> Preview Quote Request
                  </button>
                </form>
              </>
            )}
          </div>
        </dialog>
      )}
    </>
  );
}
