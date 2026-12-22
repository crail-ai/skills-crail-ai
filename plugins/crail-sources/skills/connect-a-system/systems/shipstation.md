# ShipStation

Category: Commerce and operations · Comes in as: note · Field map: [shipstation.json](shipstation.json) · [All systems](INDEX.md)

## What matters here

ShipStation records what was shipped, when, with which carrier and under which tracking number. Crail does not need every parcel; it needs proof of delivery where someone promised one: a delivery date in a contract, an order a key customer is waiting on, a replacement agreed by support. Shipments come in as notes about the order or invoice they fulfil, and serve as evidence that a delivery commitment was met.

## Read

If your assistant has a ShipStation connector, read with the person's own user access. Never ask for API keys. Read only the shipments the task needs (for example orders for named customers, or orders linked to open commitments), not the whole history.

| ShipStation object | Crail type | Key fields |
|---|---|---|
| Shipment | note | shipmentId, orderNumber, shipDate, carrierCode, serviceCode, trackingNumber, voided |

The note's body carries carrier, service, tracking number and ship date; its title is "Shipped order <orderNumber>". Recipient names and addresses stay out.

When a shipment matches an open delivery commitment (same order or customer, shipped on or before the due date), show it to the person and, with their agreement, close the commitment with `commitment_fulfil`, citing the shipment note as evidence. Delivery confirmation from the carrier is stronger evidence than a ship date; say which one you have.

## Changes since last time

Cursor: ship date (or create date) of the newest shipment read. ShipStation's shipment list supports date filters, which connectors may expose. Voided shipments after the cursor must update the note.

## Without a connector

Shipments can be exported to CSV from the Shipments area or Reports (names vary by plan and version, and ShipStation's newer and older interfaces differ). Run `import_analyse` on the file.

## Matching

- note: shipmentId as `external_id`; linked with `about` to the invoice whose number matches orderNumber (the order from the shop or ERP), or to the agreement or company named by the person.

## Field authority (coexist)

ShipStation owns shipment and tracking data. Crail owns the commitments and the evidence that they were met.

## Reconcile

- Counts: shipments read for the period or orders in scope versus notes created; voided shipments flagged.

## Edge cases

- Split shipments: one order can have several shipments; the commitment is met when all agreed items have shipped.
- Order numbers come from the store or marketplace (Shopify #1001, Amazon order ids); match on the same form the invoice uses.
- Returns labels are shipments too; leave them out unless asked.
