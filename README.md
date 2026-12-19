# Beltah Tech Bot Hosting

A Next.js control panel for managing BELTAH-MD WhatsApp bot instances on a dedicated VPS.

## Architecture
- Vercel hosts the web dashboard and authenticated control plane.
- A restricted VPS agent manages persistent, isolated bot processes.
- WhatsApp session credentials must be encrypted, never logged, and accessible only to their owner and the deployment service.

## Status
Initial repository bootstrap. Real deployments remain disabled until authentication, encrypted session storage, and the VPS agent are configured.
