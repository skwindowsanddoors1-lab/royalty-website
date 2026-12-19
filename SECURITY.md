# Security notes

This repository is a public static marketing site hosted on GitHub Pages.

## What this site does not have

There is no login, admin area, database, API, serverless function, or contact-form backend. Quote requests go through the published phone number and email address.

## Headers on GitHub Pages

GitHub Pages cannot set custom HTTP security headers. The HTML pages include a Content-Security-Policy meta tag and a Referrer-Policy meta tag as a fallback.

`_headers` and `vercel.json` are included so the same policy can be applied if the site is later hosted on Netlify, Cloudflare Pages, or Vercel. Do not change DNS as part of routine content updates.

## Secrets

Do not commit `.env` files, API keys, tokens, or passwords. This site currently uses no environment variables.

## Reporting

If you find a security issue, contact the site owner privately rather than opening a public issue with exploit details.
