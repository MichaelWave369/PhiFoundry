export function eligible(record, today) {
  return record && record.visibility === "public" && record.consent === "active" && typeof record.expires === "string" && /^\d{4}-\d{2}-\d{2}$/.test(record.expires) && record.expires >= today && !record.withdrawn;
}

export function matchNeed(need, offer, today) {
  if (!eligible(need,today) || !eligible(offer,today)) return {state:"excluded",reasons:["Consent, visibility or expiry gate did not pass."]};
  if (need.category !== offer.category) return {state:"excluded",reasons:["Resource categories differ."]};
  if (need.unit !== offer.unit) return {state:"excluded",reasons:["Resource units differ."]};
  if (![need.amount,offer.amount].every(x=>Number.isFinite(x)&&x>0)) return {state:"excluded",reasons:["Invalid resource quantities."]};
  if (offer.amount < need.amount) return {state:"excluded",reasons:["Offer capacity is below the requested quantity."]};
  if (!offer.terms || !need.mode || !offer.mode || !["remote","local","either"].includes(need.mode) || !["remote","local","either"].includes(offer.mode)) return {state:"review",reasons:["Terms or delivery constraints need confirmation."]};
  if (need.mode !== offer.mode && need.mode !== "either" && offer.mode !== "either") return {state:"excluded",reasons:["Delivery constraints differ."]};
  return {state:"review",reasons:["Resource category and unit align.", "Declared capacity meets the requested amount.", "Delivery constraints align; availability and terms remain unverified."]};
}
