# Update Prompt — Remove Payment Gateway, Add Manual Order Request Flow

> Paste this into your AI coding tool while it has your existing codebase open. It's written as an incremental change, not a rebuild.

---

```
Update the existing Bagalbua site with the following changes. Do not 
rebuild the site from scratch — modify the existing checkout/cart flow.

1. REMOVE PAYMENT GATEWAY
   - Remove all Razorpay integration: SDK imports, checkout trigger 
     code, payment verification logic, and any related environment 
     variables (RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET) from .env.example
   - Remove any "orders" table fields related to razorpay_order_id / 
     razorpay_payment_id if they exist, or leave them nullable/unused

2. REPLACE CHECKOUT WITH AN ORDER REQUEST FORM
   Replace the current cart -> checkout -> payment flow with a single 
   "Request to Order" flow:
   
   - On the product page, change the "Add to Cart" / "Buy Now" button 
     to "Request to Order," which takes the user to a new page/section 
     with an order request form, pre-filled with the selected product, 
     size, and quantity
   
   - Form fields:
     - Product (read-only or editable dropdown)
     - Size (dropdown)
     - Color/variant (dropdown, if applicable)
     - Quantity (stepper)
     - Full name (required)
     - Phone number (required)
     - WhatsApp number (optional, default to phone)
     - Email (optional)
     - Delivery address: line 1, line 2, city, state, pincode (all required)
     - Notes (optional textarea)
     - "Submit Request" button
   
   - On submit: save the request to a new Supabase table called 
     "order_requests" with a "status" field defaulting to "new," then 
     show a confirmation message: "Thanks! Your request has been 
     received. Our team will contact you on [phone number] within 
     24 hours to confirm your order and arrange payment."

3. UPDATE SUPABASE SCHEMA
   Create a new table:
   
   order_requests
   - id (uuid, pk)
   - product_id (uuid, fk -> products.id)
   - variant_id (uuid, fk -> product_variants.id, nullable)
   - quantity (integer)
   - customer_name (text)
   - phone (text)
   - whatsapp (text, nullable)
   - email (text, nullable)
   - address_line1 (text)
   - address_line2 (text, nullable)
   - city (text)
   - state (text)
   - pincode (text)
   - notes (text, nullable)
   - status (text: new / contacted / confirmed / paid / fulfilled / cancelled)
   - created_at (timestamp)
   
   Enable Row Level Security: allow public INSERT (anyone can submit 
   a request), but restrict SELECT/UPDATE to an authenticated admin 
   role only.

4. ADD A SIMPLE ADMIN ORDERS PAGE (/admin/orders)
   - Requires Supabase auth login, restricted to the team/admin role
   - Table view of all order_requests, newest first
   - Columns: customer name, phone, product, size, qty, address, 
     status, date submitted
   - Dropdown per row to update status (new -> contacted -> confirmed 
     -> paid -> fulfilled)
   - Click a row to expand and see notes/full address

5. REMOVE THE CART
   - Since there's no payment step, remove persistent cart state, the 
     cart icon/badge in the nav, and the /cart page. Selection now 
     flows directly from product page -> order request form.

6. FOOTER NOTE
   - Add a small line in the footer: "We currently confirm orders 
     manually via phone/WhatsApp before payment."

Keep the existing dark/cinematic visual design system, fonts, and 
color variables exactly as they are — this is a functional flow 
change only, not a redesign.
```
