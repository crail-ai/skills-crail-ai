# Systems Crail knows how to bring in

Order of preference for reaching any system: a connector your assistant has, then an export from the system, then computer use (reading its screens and reports as the person) with the **work-a-legacy-system** Skill.

Find the system the person named (check the "Also known as" column too), then open its profile and field map. If the row names a dedicated Skill, follow that Skill instead. If the system is not listed, follow the generic path in [SKILL.md](../SKILL.md).

How to read a profile:

- **Read it through your own connector.** If your assistant has a connector for the system, it reads with the person's own sign-in and permissions. Crail never asks for, and never holds, anyone's password, API key or token for another system. Without a connector, use the export the profile describes.
- **Field names are typical, not guaranteed.** They differ by plan, version, region and customisation. Check them against what your connector actually returns, or the export's real column headings; `import_analyse` proposes a mapping from the real data. The field map is a starting point for that proposal, not a contract.
- **Record types from packs.** `deal`, `quote`, `sales_order`, `payment`, `case`, `purchase_order`, `goods_receipt`, `expense_claim`, `bank_account`, `cost_centre` and `software_subscription` come from Crail packs. If `schema_discover` does not show the type, an owner or admin can add it with `pack_install` (`pack_list` shows which pack); otherwise bring in only the core types for now.
- **Personal fields** (names, emails, phone numbers) are listed under `personal` in each field map. Bring in only those the task needs; leave the rest out of the `field_map` by mapping them to `null`.
- **Menu paths for exports** are described in general terms; names vary by plan and version.

Columns: id (use it as `system` in `source_register`), name, other names people use, the Crail record types that come in, and where the instructions are.

## CRM and sales

| id | Name | Also known as | Comes in as | Profile |
|---|---|---|---|---|
| salesforce | Salesforce Sales Cloud | Salesforce, SFDC, Service Cloud | company, person, deal, quote, product, agreement, case | **source-salesforce** Skill |
| hubspot | HubSpot CRM | HubSpot Sales Hub, HubSpot Marketing Hub, HubSpot Service Hub | company, person, case | **source-hubspot** Skill |
| pipedrive | Pipedrive | | company, person, deal | **source-pipedrive** Skill |
| dynamics-365-sales | Microsoft Dynamics 365 Sales | Dynamics 365 Sales, MS Dynamics, Dynamics CRM | company, person, deal, product | [profile](dynamics-365-sales.md) |
| zoho-crm | Zoho CRM | Zoho, Bigin | company, person, deal, product | [profile](zoho-crm.md) |
| freshsales | Freshsales | Freshworks CRM | company, person, deal | [profile](freshsales.md) |
| close | Close | Close.com, Close CRM | company, person, deal | [profile](close.md) |
| copper | Copper | Copper CRM, ProsperWorks | company, person, deal | [profile](copper.md) |
| insightly | Insightly | | company, person, deal, project | [profile](insightly.md) |
| monday-crm | monday sales CRM | monday CRM | company, person, deal | [profile](monday-crm.md) |
| attio | Attio | | company, person, deal | [profile](attio.md) |
| affinity | Affinity | Affinity CRM | company, person, deal | [profile](affinity.md) |
| sugarcrm | SugarCRM | Sugar Sell, Sugar | company, person, deal | [profile](sugarcrm.md) |
| keap | Keap | Infusionsoft, Keap Max Classic | company, person, deal | [profile](keap.md) |
| capsule-crm | Capsule CRM | Capsule | company, person, deal, project | [profile](capsule-crm.md) |
| clay | Clay | Clay tables | company, person | [profile](clay.md) |

## Accounting and ERP

| id | Name | Also known as | Comes in as | Profile |
|---|---|---|---|---|
| xero | Xero | | company, invoice, payment, bank_account | **source-xero** Skill |
| quickbooks | QuickBooks Online | QuickBooks, QBO, Intuit QuickBooks | company, invoice, payment, bank_account | **source-quickbooks** Skill |
| netsuite | Oracle NetSuite | NetSuite | company, sales_order, invoice, payment, bank_account | **source-netsuite** Skill |
| sage-intacct | Sage Intacct | Intacct | company, invoice, payment, purchase_order, cost_centre, bank_account | [profile](sage-intacct.md) |
| sage-accounting | Sage Accounting | Sage Business Cloud Accounting, Sage One | company, invoice, payment, product, bank_account | [profile](sage-accounting.md) |
| sage-50 | Sage 50 | Sage 50 Accounts, Sage 50cloud, Sage 50 Pro | company, invoice, payment, product | [profile](sage-50.md) |
| freeagent | FreeAgent | | company, invoice, payment, project, bank_account | [profile](freeagent.md) |
| freshbooks | FreshBooks | | company, invoice, payment, project | [profile](freshbooks.md) |
| wave | Wave | Wave Accounting, Wave Financial | company, invoice, payment, product | [profile](wave.md) |
| zoho-books | Zoho Books | | company, invoice, payment, product, purchase_order | [profile](zoho-books.md) |
| myob | MYOB | MYOB Business, MYOB AccountRight | company, invoice, payment, product | [profile](myob.md) |
| dynamics-365-business-central | Microsoft Dynamics 365 Business Central | Business Central, BC, Dynamics NAV, Navision | company, invoice, payment, product, sales_order, purchase_order | [profile](dynamics-365-business-central.md) |
| dynamics-365-finance | Microsoft Dynamics 365 Finance | Dynamics 365 Finance and Operations, D365 F&O, Dynamics AX | company, invoice, purchase_order, cost_centre | [profile](dynamics-365-finance.md) |
| sap-business-one | SAP Business One | SAP B1 | company, invoice, payment, product, sales_order, purchase_order | [profile](sap-business-one.md) |
| sap-s4hana | SAP S/4HANA | SAP ERP, SAP ECC, S/4 | company, invoice, purchase_order, goods_receipt, cost_centre, product | [profile](sap-s4hana.md) |
| odoo | Odoo | OpenERP | company, invoice, payment, product, sales_order, purchase_order, deal | [profile](odoo.md) |
| acumatica | Acumatica | Acumatica Cloud ERP | company, invoice, payment, purchase_order, product | [profile](acumatica.md) |
| exact-online | Exact Online | Exact | company, invoice, payment, product | [profile](exact-online.md) |
| datev | DATEV | DATEV Unternehmen online, DATEV Kanzlei-Rechnungswesen | company, invoice | [profile](datev.md) |

## Billing, payments and subscriptions

| id | Name | Also known as | Comes in as | Profile |
|---|---|---|---|---|
| stripe | Stripe | Stripe Billing | company, invoice, payment, agreement, product | [profile](stripe.md) |
| chargebee | Chargebee | | company, invoice, payment, agreement, product | [profile](chargebee.md) |
| recurly | Recurly | | company, invoice, payment, agreement, product | [profile](recurly.md) |
| zuora | Zuora | Zuora Billing | company, invoice, payment, agreement, product | [profile](zuora.md) |
| paddle | Paddle | Paddle Billing, Paddle Classic | company, invoice, agreement, product | [profile](paddle.md) |
| gocardless | GoCardless | | company, payment, agreement | [profile](gocardless.md) |
| adyen | Adyen | | payment | [profile](adyen.md) |
| paypal | PayPal | PayPal Business | payment, invoice | [profile](paypal.md) |
| square | Square | Square POS, Square Invoices | payment, invoice, product | [profile](square.md) |
| maxio | Maxio | Chargify, SaaSOptics | company, invoice, payment, agreement, product | [profile](maxio.md) |

## Expenses, spend and procurement

| id | Name | Also known as | Comes in as | Profile |
|---|---|---|---|---|
| expensify | Expensify | | expense_claim | [profile](expensify.md) |
| pleo | Pleo | | expense_claim | [profile](pleo.md) |
| spendesk | Spendesk | | expense_claim, invoice, company | [profile](spendesk.md) |
| ramp | Ramp | | expense_claim, company, invoice | [profile](ramp.md) |
| brex | Brex | | expense_claim, company | [profile](brex.md) |
| navan | Navan | TripActions | expense_claim | [profile](navan.md) |
| sap-concur | SAP Concur | Concur, Concur Expense, Concur Invoice | expense_claim, invoice | [profile](sap-concur.md) |
| coupa | Coupa | Coupa BSM | company, purchase_order, invoice, agreement, goods_receipt | [profile](coupa.md) |
| procurify | Procurify | | company, purchase_order, invoice | [profile](procurify.md) |
| payhawk | Payhawk | | expense_claim, company, invoice | [profile](payhawk.md) |
| soldo | Soldo | | expense_claim | [profile](soldo.md) |
| airbase | Airbase | Paylocity Airbase | expense_claim, company, purchase_order, invoice | [profile](airbase.md) |

## Banking

| id | Name | Also known as | Comes in as | Profile |
|---|---|---|---|---|
| bank-feed | Bank statement files | OFX, QFX, CSV statement, CAMT.053, MT940, bank feed | bank_account, payment | **source-bank-feed** Skill |
| truelayer | TrueLayer | | bank_account, payment | [profile](truelayer.md) |
| plaid | Plaid | | bank_account, payment | [profile](plaid.md) |
| yapily | Yapily | | bank_account, payment | [profile](yapily.md) |
| tink | Tink | | bank_account, payment | [profile](tink.md) |
| wise-business | Wise Business | Wise, TransferWise | bank_account, payment | [profile](wise-business.md) |
| revolut-business | Revolut Business | Revolut | bank_account, payment | [profile](revolut-business.md) |
| mercury | Mercury | Mercury Bank | bank_account, payment | [profile](mercury.md) |

## Contracts and e-signature

| id | Name | Also known as | Comes in as | Profile |
|---|---|---|---|---|
| docusign | DocuSign | DocuSign eSignature, DocuSign CLM | agreement | [profile](docusign.md) |
| adobe-acrobat-sign | Adobe Acrobat Sign | Adobe Sign, EchoSign | agreement | [profile](adobe-acrobat-sign.md) |
| dropbox-sign | Dropbox Sign | HelloSign | agreement | [profile](dropbox-sign.md) |
| pandadoc | PandaDoc | | agreement, quote | [profile](pandadoc.md) |
| ironclad | Ironclad | | agreement, company | [profile](ironclad.md) |
| juro | Juro | | agreement | [profile](juro.md) |
| contractworks | ContractWorks | | agreement | [profile](contractworks.md) |
| concord | Concord | Concord CLM | agreement | [profile](concord.md) |
| spotdraft | SpotDraft | | agreement | [profile](spotdraft.md) |

## HR, payroll and recruiting

| id | Name | Also known as | Comes in as | Profile |
|---|---|---|---|---|
| bamboohr | BambooHR | | person | **source-bamboohr** Skill |
| hibob | HiBob | Bob | person | [profile](hibob.md) |
| personio | Personio | | person, cost_centre | [profile](personio.md) |
| workday | Workday HCM | Workday | person, cost_centre | [profile](workday.md) |
| rippling | Rippling | | person | [profile](rippling.md) |
| gusto | Gusto | | person | [profile](gusto.md) |
| deel | Deel | | person, agreement | [profile](deel.md) |
| remote | Remote | Remote.com | person, agreement | [profile](remote.md) |
| sage-hr | Sage HR | CakeHR | person | [profile](sage-hr.md) |
| adp | ADP | ADP Workforce Now, ADP RUN, ADP iHCM, ADP Celergo | person | [profile](adp.md) |
| factorial | Factorial | Factorial HR | person | [profile](factorial.md) |
| justworks | Justworks | | person | [profile](justworks.md) |
| greenhouse | Greenhouse | Greenhouse Recruiting | person | [profile](greenhouse.md) |
| lever | Lever | Lever ATS | person | [profile](lever.md) |
| ashby | Ashby | | person | [profile](ashby.md) |
| workable | Workable | | person | [profile](workable.md) |
| teamtailor | Teamtailor | | person | [profile](teamtailor.md) |

## Work, projects and service desks

| id | Name | Also known as | Comes in as | Profile |
|---|---|---|---|---|
| jira | Jira | Jira Software, Jira Cloud | project | **source-jira** Skill |
| asana | Asana | | project | **source-asana** Skill |
| jira-service-management | Jira Service Management | JSM, Jira Service Desk | company, person, case, note | [profile](jira-service-management.md) |
| monday | monday.com | monday work management | project, note | [profile](monday.md) |
| clickup | ClickUp | | project, note | [profile](clickup.md) |
| trello | Trello | | project, note | [profile](trello.md) |
| linear | Linear | | project, note | [profile](linear.md) |
| notion | Notion | Notion databases, Notion pages | project, note, company, agreement | [profile](notion.md) |
| smartsheet | Smartsheet | | project, note, company | [profile](smartsheet.md) |
| wrike | Wrike | | project, note | [profile](wrike.md) |
| basecamp | Basecamp | | project, note | [profile](basecamp.md) |
| servicenow | ServiceNow | ServiceNow ITSM, ServiceNow CSM, Now Platform | case, note, agreement | [profile](servicenow.md) |
| freshservice | Freshservice | | note, agreement | [profile](freshservice.md) |
| zendesk | Zendesk | Zendesk Support, Zendesk Suite | company, person, case, note | [profile](zendesk.md) |
| freshdesk | Freshdesk | | company, person, case, note | [profile](freshdesk.md) |
| intercom | Intercom | Intercom Fin | company, person, case, note | [profile](intercom.md) |
| help-scout | Help Scout | | person, note | [profile](help-scout.md) |
| front | Front | Front App | person, note | [profile](front.md) |
| gorgias | Gorgias | | person, note | [profile](gorgias.md) |
| github-issues | GitHub Issues | GitHub Projects | project, note | [profile](github-issues.md) |
| gitlab-issues | GitLab Issues | GitLab | project, note | [profile](gitlab-issues.md) |

## Files, documents and data

| id | Name | Also known as | Comes in as | Profile |
|---|---|---|---|---|
| google-sheets | Google Sheets | | company, person, agreement, invoice, project | **source-google-sheets** Skill |
| excel | Microsoft Excel | Excel workbook, XLSX | company, person, agreement, invoice, project, product | **source-excel** Skill |
| airtable | Airtable | | company, person, agreement, invoice, project, product | **source-airtable** Skill |
| google-drive | Google Drive | Shared drives, Google Docs | agreement, company | **source-drive** Skill |
| sharepoint | Microsoft SharePoint | SharePoint Online, OneDrive, OneDrive for Business, Microsoft Lists | agreement, company | **source-sharepoint** Skill |
| csv | CSV or other export file | CSV, TSV, JSON export, data dump | company, person, agreement, invoice, project, product | [profile](csv.md) |
| dropbox | Dropbox | Dropbox Business | agreement, note | [profile](dropbox.md) |
| box | Box | | agreement, note | [profile](box.md) |
| confluence | Confluence | Atlassian Confluence | note | [profile](confluence.md) |
| coda | Coda | | project, note, company | [profile](coda.md) |
| snowflake | Snowflake | data warehouse | company, person, invoice, product | [profile](snowflake.md) |
| bigquery | Google BigQuery | BigQuery | company, person, invoice, product | [profile](bigquery.md) |

## Commerce and operations

| id | Name | Also known as | Comes in as | Profile |
|---|---|---|---|---|
| shopify | Shopify | Shopify Plus | product, invoice, payment | [profile](shopify.md) |
| woocommerce | WooCommerce | | product, invoice, payment | [profile](woocommerce.md) |
| amazon-seller-central | Amazon Seller Central | Amazon Seller, Seller Central | product, payment | [profile](amazon-seller-central.md) |
| adobe-commerce | Adobe Commerce | Magento, Magento Open Source | product, invoice, company | [profile](adobe-commerce.md) |
| bigcommerce | BigCommerce | | product, invoice, company | [profile](bigcommerce.md) |
| cin7 | Cin7 | Cin7 Core, Cin7 Omni, DEAR Inventory | product, purchase_order, company, invoice | [profile](cin7.md) |
| katana | Katana | Katana MRP | product, purchase_order, company | [profile](katana.md) |
| unleashed | Unleashed | Unleashed Software | product, purchase_order, company, invoice | [profile](unleashed.md) |
| shipstation | ShipStation | | note | [profile](shipstation.md) |

## Marketing

| id | Name | Also known as | Comes in as | Profile |
|---|---|---|---|---|
| mailchimp | Mailchimp | Intuit Mailchimp | person | [profile](mailchimp.md) |
| klaviyo | Klaviyo | | person | [profile](klaviyo.md) |
| marketo | Marketo Engage | Adobe Marketo, Marketo | person, company | [profile](marketo.md) |
| activecampaign | ActiveCampaign | | person, company, deal | [profile](activecampaign.md) |
| brevo | Brevo | Sendinblue | person, company, deal | [profile](brevo.md) |

## Directories, identity and compliance

| id | Name | Also known as | Comes in as | Profile |
|---|---|---|---|---|
| google-workspace | Google Workspace | G Suite, Google Admin directory | person | [profile](google-workspace.md) |
| microsoft-entra-id | Microsoft Entra ID | Azure Active Directory, Azure AD, AAD, Microsoft 365 users | person | [profile](microsoft-entra-id.md) |
| okta | Okta | Okta Workforce Identity | person, software_subscription | [profile](okta.md) |
| jumpcloud | JumpCloud | | person | [profile](jumpcloud.md) |
| vanta | Vanta | | company, software_subscription | [profile](vanta.md) |
| drata | Drata | | company | [profile](drata.md) |

## AI assistants (admin and usage)

| id | Name | Also known as | Comes in as | Profile |
|---|---|---|---|---|
| claude | Claude (Team and Enterprise admin) | Anthropic Claude | ai_subscription | **source-ai-usage** Skill |
| chatgpt | ChatGPT (Team, Business and Enterprise admin) | OpenAI ChatGPT | ai_subscription | **source-ai-usage** Skill |
| microsoft-365-copilot | Microsoft 365 Copilot usage reports | Copilot, M365 Copilot | ai_subscription | **source-ai-usage** Skill |
| gemini-workspace | Gemini for Google Workspace | Gemini, Duet AI | ai_subscription | **source-ai-usage** Skill |

## Legacy systems worked on screen

Use these when the system has no connector your assistant can use and no export that holds what is needed. Each profile has a "Working it by computer use" section; follow the **work-a-legacy-system** Skill. Where a newer product has its own row (SAP S/4HANA, Business Central, Dynamics 365 Finance, QuickBooks Online), prefer that row whenever a connector or export is available.

| id | Name | Also known as | Comes in as | Profile |
|---|---|---|---|---|
| sap-gui | SAP ECC through SAP GUI | SAP ERP 6.0, R/3, SAP GUI | company, invoice, purchase_order, goods_receipt, cost_centre | [profile](sap-gui.md) |
| oracle-ebs | Oracle E-Business Suite | Oracle EBS, Oracle Applications, Oracle Financials 11i, R12 | company, invoice, payment, purchase_order | [profile](oracle-ebs.md) |
| jd-edwards | JD Edwards | JDE, EnterpriseOne, E1, JD Edwards World | company, invoice, payment, purchase_order | [profile](jd-edwards.md) |
| ibm-i-5250 | IBM i green-screen applications | AS/400, iSeries, System i, 5250, green screen | company, invoice, payment, product | [profile](ibm-i-5250.md) |
| mainframe-3270 | Mainframe applications | IBM Z, z/OS, CICS, 3270, TN3270 | company, invoice, payment | [profile](mainframe-3270.md) |
| sage-200 | Sage 200 | Sage 200 Professional, Sage 200 Standard, Sage 200 Extra, Sage MMS | company, invoice, payment, purchase_order, product | [profile](sage-200.md) |
| sage-line-500 | Sage Line 500 | Sage 1000, Sage ERP 1000 | company, invoice, payment, purchase_order | [profile](sage-line-500.md) |
| dynamics-gp | Microsoft Dynamics GP | Great Plains, GP | company, invoice, payment, purchase_order, product | [profile](dynamics-gp.md) |
| dynamics-nav | Microsoft Dynamics NAV (on-premises, worked on screen) | Navision, NAV Classic client | company, invoice, payment, product, purchase_order | [profile](dynamics-nav.md) |
| dynamics-ax | Microsoft Dynamics AX (on-premises, worked on screen) | Axapta, AX 2009, AX 2012 | company, invoice, payment, purchase_order, cost_centre | [profile](dynamics-ax.md) |
| quickbooks-desktop | QuickBooks Desktop | QuickBooks Pro, Premier, Enterprise, QuickBooks hosted desktop | company, invoice, payment, product, purchase_order | [profile](quickbooks-desktop.md) |
| ms-access | Microsoft Access databases (in-house) | Access database, MDB, ACCDB | company, person, invoice, project, product | [profile](ms-access.md) |
| lotus-notes | HCL Notes and Domino applications | Lotus Notes, Domino, Notes databases | company, person, agreement, note | [profile](lotus-notes.md) |
| intranet-web-app | In-house intranet web applications | intranet, in-house web system, legacy portal | company, person, invoice, project, note | [profile](intranet-web-app.md) |
| citrix-published-app | Applications on Citrix or a remote desktop | Citrix, Citrix Workspace, Remote Desktop, RemoteApp, hosted desktop | company, invoice, payment | [profile](citrix-published-app.md) |
| infor-m3 | Infor M3 | Movex, M3, Infor CloudSuite (M3), M3 H5, Smart Office | company, invoice, sales_order, purchase_order, product | **source-infor-m3** Skill |
| epicor | Epicor ERP | Epicor Kinetic, Epicor 10, Epicor 9, Vantage, Vista | company, invoice, payment, purchase_order, product | [profile](epicor.md) |
| tally | TallyPrime | Tally, Tally.ERP 9 | company, invoice, payment, product | [profile](tally.md) |
| filemaker | Claris FileMaker solutions (in-house) | FileMaker Pro, FileMaker Server, WebDirect | company, person, invoice, project, product | [profile](filemaker.md) |
