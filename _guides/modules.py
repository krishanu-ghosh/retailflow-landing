# (group, slug, title, tag, food_only)
MODULES=[
("Selling",[
 ("dashboard","Dashboard","Home screen"),
 ("pos","Point of Sale (Billing)","Checkout screen"),
 ("sales","Sales Records & Invoices","History"),
 ("refund-requests","Refund Requests","Approvals"),
 ("cash-shifts","Cash Shifts","Till sessions"),
 ("coupons","Coupons","Discount codes"),
 ("quotations","Quotations","Shops only"),
 ("proforma","Proforma Invoices","Shops only"),
 ("challans","Delivery Challans","Shops only"),
 ("credit-notes","Credit Notes","Returns"),
]),
("Stock & buying",[
 ("products","Product Catalog","Catalog"),
 ("batches","Batches & Inventory","Stock detail"),
 ("categories","Categories","Organization"),
 ("transfers","Stock Transfers","Between locations"),
 ("audits","Stock Counts & Loss Reports","Inventory audit"),
 ("manufacturing","Manufacturing","Recipes & production"),
 ("suppliers","Suppliers","Vendor ledger"),
 ("purchases","Purchases","Supplier ordering"),
]),
("Cafés & bars",[
 ("menu","Menu, Recipes & Modifiers","Cafés & bars"),
 ("drinks","Drinks, Pegs & Alcohol Rules","Bars"),
 ("open-bills","Open Bills & Tables","Cafés & bars"),
 ("kitchen","Kitchen Board, Overview & Token Screen","Cafés & bars"),
 ("outlet","Live Outlet","Cafés & bars"),
 ("qr-menu","QR Menu & Table Ordering","Cafés & bars"),
 ("offers","Offers & Happy Hours","Cafés & bars"),
 ("shortfalls","Ingredient Shortfalls & Wastage","Cafés & bars"),
]),
("Customers & online",[
 ("customers","Customers","Customer ledger"),
 ("loyalty","Loyalty Points","Rewards"),
 ("campaigns","Campaigns","Marketing"),
 ("storefront","Online Store","Web shop"),
 ("store-orders","Online Orders","Order inbox"),
]),
("Money",[
 ("expenses","Expenses","Spend tracking"),
 ("cashbook","Cashbook","Cash reconciliation"),
 ("accounting","Accounting","Double-entry books"),
 ("bank","Bank Reconciliation","Statement matching"),
 ("reports","Reports & Analytics","Business intelligence"),
]),
("People & setup",[
 ("staff","Staff, Attendance & Payroll","HR"),
 ("staff-page","The Staff Phone Page","For workers"),
 ("users","Users & Roles","Logins"),
 ("auditlog","Audit Log","Accountability"),
 ("settings","Settings","Configuration"),
 ("locations","Locations","Branches & warehouses"),
 ("subscription","Plan & Subscription","Billing"),
 ("phone","RetailFlow on a Phone","Installed app"),
 ("feedback","Feedback & Support","Always available"),
]),
]
PLATFORM=("platform","Platform Administration","For RetailFlow staff only")
# section 6 groups, in order: id, title
TROUBLE=[("sec-6-1","Sign-in & Access Issues"),("sec-6-2","Sales & Billing Issues"),("sec-6-3","Product & Inventory Issues"),("sec-6-4","Purchases & Suppliers Issues"),("sec-6-5","Customer Payment Issues"),("sec-6-6","Staff & Account Management Issues"),("sec-6-8","Documents, Coupons & Online Store Issues"),("sec-6-9","Café & Bar Issues"),("sec-6-10","Accounting, Bank & Reports Issues"),("sec-6-7","Feedback, Phone App & Miscellaneous")]
