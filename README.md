# Commercial Yard Partners

Static marketing website for **Commercial Yard Partners** (Matthew Izzo), a partner that helps commercial and industrial property owners turn unused gravel, fenced, or paved yard space into predictable monthly income from vetted commercial truckers.

Live on GitHub Pages: https://izzoengineering.github.io/commercial-yard-partners/
Target custom domain: `commercialyardpartners.com`

## Files

| File | Purpose |
| --- | --- |
| `index.html` | The whole single-page site: header, hero, income estimator, ideal properties, how it works, intake form, FAQ, footer |
| `styles.css` | All styling (mobile-first, responsive) |
| `app.js` | Estimator math, estimator-to-form pre-fill, and contact-email wiring |
| `favicon.svg` | Site icon |
| `README.md` | This file |

No build step and no dependencies. GitHub Pages serves these files directly from the root of the `main` branch.

To preview locally:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Contact details

- Name: Matthew Izzo
- Phone: (919) 268-7491
- Email (current): truckparkingbudd@gmail.com

### How to change the contact email (one place)

Open `index.html` and edit the single line near the top of `<body>`:

```html
<meta name="cyp-contact-email" content="truckparkingbudd@gmail.com" />
```

Change the `content` value to the new address, for example `matthew@commercialyardpartners.com`. On page load, `app.js` uses that value to update every email link on the page (intake form fallback, form sidebar, footer) **and** the intake form's destination (`https://formsubmit.co/<email>`).

The HTML also contains the current email as plain fallback text and in the form `action`, so the page still works if JavaScript is disabled. If you change the email, update those fallback spots too (search `index.html` for the old address) so non-JS visitors and the no-JS form submission go to the right place.

## Intake form (FormSubmit)

The "Check Your Yard's Potential" form posts to [FormSubmit](https://formsubmit.co), which forwards submissions to the contact email.

**One-time activation required:** the first time someone submits the form, FormSubmit sends an activation email to the destination inbox (currently `truckparkingbudd@gmail.com`). Open it and click the activation link. Until that is done, submissions are not delivered. If the contact email changes later, the new address must be activated the same way.

Hidden fields: `_subject` = "New Yard Evaluation Request — Commercial Yard Partners", `_template` = "table", `_captcha` = "false".

## Income estimator

Illustrative only. Per-spot monthly ranges used in `app.js`:

| Lot condition | Near Major Interstate | Secondary / Industrial Area |
| --- | --- | --- |
| Gravel / Unpaved | $170 – $220 | $140 – $180 |
| Paved / Striped | $200 – $260 | $170 – $220 |
| Fenced + Gated + Lit | $260 – $320 | $220 – $270 |

Monthly = spots × rate; annual = monthly × 12.

## Connecting commercialyardpartners.com to GitHub Pages

1. **Register the domain** at a registrar (e.g. Namecheap, Cloudflare, Porkbun, GoDaddy, Google Domains successor Squarespace).
2. **Add DNS records** in the registrar's DNS settings:

   For the apex domain `commercialyardpartners.com`, add four **A** records with host `@`:

   | Type | Host | Value |
   | --- | --- | --- |
   | A | @ | 185.199.108.153 |
   | A | @ | 185.199.109.153 |
   | A | @ | 185.199.110.153 |
   | A | @ | 185.199.111.153 |

   Optional IPv6 **AAAA** records with host `@`:

   | Type | Host | Value |
   | --- | --- | --- |
   | AAAA | @ | 2606:50c0:8000::153 |
   | AAAA | @ | 2606:50c0:8001::153 |
   | AAAA | @ | 2606:50c0:8002::153 |
   | AAAA | @ | 2606:50c0:8003::153 |

   For `www`, add one **CNAME** record:

   | Type | Host | Value |
   | --- | --- | --- |
   | CNAME | www | izzoengineering.github.io |

   Remove any existing parking/forwarding A or CNAME records on `@` or `www` that conflict.

3. **Tell GitHub the custom domain** by adding a file named `CNAME` (no extension) to the repo root containing one line:

   ```
   commercialyardpartners.com
   ```

   Or set it in GitHub: repository **Settings → Pages → Custom domain**. Commit and push if using the file.

4. **Verify** (DNS can take minutes to a few hours to propagate):

   ```bash
   dig commercialyardpartners.com +noall +answer -t A
   dig www.commercialyardpartners.com +noall +answer -t CNAME
   ```

5. **Enforce HTTPS:** once GitHub issues the certificate (can take up to ~24 hours after DNS resolves), go to **Settings → Pages** and check **Enforce HTTPS**.

6. **Optional — verify the domain** under GitHub account **Settings → Pages → Add a domain** to prevent domain takeover.

## Custom email (e.g. matthew@commercialyardpartners.com)

Registering the domain does not create email by itself. To use `matthew@commercialyardpartners.com`:

1. Sign up for an email host for the domain (e.g. Google Workspace, Zoho Mail, Microsoft 365), or use the registrar's email forwarding to forward `matthew@` to an existing Gmail inbox.
2. Add the MX records (and any SPF/DKIM TXT records) the email provider gives you to the domain's DNS.
3. Update the contact email on the site as described above, and activate the new address with FormSubmit.
