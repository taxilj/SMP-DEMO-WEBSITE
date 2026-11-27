"use client";

import { useEffect, useRef, useState } from "react";
import { products } from "../data/products";
import { salesEmail } from "../business";

const blankValues = {
  name: "",
  company: "",
  phone: "",
  product: "",
  quantity: "",
  city: "",
  notes: "",
};

export default function QuoteForm({ initialProduct = "" }) {
  const [values, setValues] = useState({ ...blankValues, product: initialProduct });
  const [draft, setDraft] = useState(null);
  const [copyStatus, setCopyStatus] = useState("");
  const previewTitle = useRef(null);
  const previewMessage = useRef(null);

  useEffect(() => {
    if (initialProduct) setValues((current) => ({ ...current, product: initialProduct }));
  }, [initialProduct]);

  useEffect(() => {
    if (draft) previewTitle.current?.focus();
  }, [draft]);

  function updateValue(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setDraft(null);
    setCopyStatus("");
  }

  function previewEnquiry(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    const clean = Object.fromEntries(Object.entries(values).map(([key, value]) => [key, value.trim()]));
    const message = [
      "Hello SMB Enterprise Sales,",
      "",
      "Please share the available option, pricing, pack sizes, sample availability, and delivery details for this requirement.",
      "",
      `Product: ${clean.product}`,
      `Approximate quantity: ${clean.quantity}`,
      `Delivery city: ${clean.city}`,
      `Application or notes: ${clean.notes || "—"}`,
      "",
      `Name: ${clean.name}`,
      `Company: ${clean.company}`,
      `Mobile: ${clean.phone}`,
    ].join("\n");

    setDraft({
      message,
      mailto: `mailto:${salesEmail}?subject=${encodeURIComponent(`Quote enquiry | ${clean.product}`)}&body=${encodeURIComponent(message)}`,
    });
  }

  async function copyEnquiry() {
    try {
      await navigator.clipboard.writeText(draft.message);
      setCopyStatus("Enquiry copied to clipboard.");
    } catch {
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(previewMessage.current);
      selection.removeAllRanges();
      selection.addRange(range);
      setCopyStatus("Draft selected. Use your device’s copy command.");
    }
  }

  return (
    <form className="quote-form" onSubmit={previewEnquiry} onChange={updateValue} aria-describedby="demo-note">
      <div className="form-heading">
        <p className="card-label">Start with the details sales needs</p>
        <h2>Build your enquiry</h2>
        <p>Use approximate information if you are still comparing options. Sales can confirm grades, pack sizes, samples, and delivery.</p>
      </div>
      <div className="form-fields">
        <label>Full name <span>*</span><input name="name" value={values.name} autoComplete="name" required maxLength={100} pattern=".*\S.*" placeholder="Your name" /></label>
        <label>Company <span>*</span><input name="company" value={values.company} autoComplete="organization" required maxLength={120} pattern=".*\S.*" placeholder="Company name" /></label>
        <label>Mobile <span>*</span><input name="phone" value={values.phone} type="tel" autoComplete="tel" required maxLength={22} pattern="\+?[0-9][0-9 \-]{6,19}[0-9]" placeholder="+91 98765 43210" title="Enter a phone number with digits, spaces, hyphens, and an optional leading plus sign." /></label>
        <label>Delivery city <span>*</span><input name="city" value={values.city} autoComplete="address-level2" required maxLength={100} pattern=".*\S.*" placeholder="e.g. Ahmedabad" /></label>
        <label>Product <span>*</span><select name="product" value={values.product} required><option value="">Select a product</option>{products.map((product) => <option key={product.slug} value={product.name}>{product.name}</option>)}<option value="Help me choose">Help me choose</option></select></label>
        <label>Approximate quantity <span>*</span><input name="quantity" value={values.quantity} required maxLength={80} pattern=".*\S.*" placeholder="e.g. 500 kg per month" /></label>
        <label className="field-wide">Application notes <small>(optional)</small><textarea name="notes" value={values.notes} rows={4} maxLength={1000} placeholder="Paper type, machine, intended use, or grade requirement" /></label>
      </div>
      <div className="form-footer">
        <button className="button button-dark" type="submit">Preview enquiry <span aria-hidden="true">↗</span></button>
        <p id="demo-note">No data is sent from this demo. You review the draft before opening your email app.</p>
      </div>
      {draft && (
        <div className="quote-result" aria-live="polite">
          <p className="card-label">Ready to review</p>
          <h3 tabIndex={-1} ref={previewTitle}>Your enquiry draft</h3>
          <pre ref={previewMessage}>{draft.message}</pre>
          <div className="result-actions">
            <a className="button button-dark" href={draft.mailto}>Open email draft</a>
            <button className="button button-outline" type="button" onClick={copyEnquiry}>Copy enquiry</button>
          </div>
          <p className="copy-status" role="status">{copyStatus}</p>
        </div>
      )}
    </form>
  );
}
