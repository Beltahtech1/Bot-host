# Beltah Tech Bot Hosting

A Next.js control panel for managing BELTAH-MD WhatsApp bot instances on a dedicated VPS.

## Architecture
- Vercel hosts the web dashboard and authenticated control plane.
- A restricted VPS agent manages persistent, isolated bot processes.
- WhatsApp session credentials must be encrypted, never logged, and accessible only to their owner and the deployment service.

## Status
Initial repository bootstrap. Real deployments remain disabled until authentication, encrypted session storage, and the VPS agent are configured.


## Current deployment state
The responsive dashboard is deployed on Vercel. The VPS agent, authentication, encrypted session storage, and process monitoring are intentionally not enabled yet. The session upload control remains locked until those services are configured and tested. Do not paste live WhatsApp session credentials into the preview dashboard.
