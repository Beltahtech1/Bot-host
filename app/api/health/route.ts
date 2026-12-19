import { NextResponse } from 'next/server';
export const runtime = 'nodejs';
export async function GET(){return NextResponse.json({ok:true,service:'beltah-tech-bot-hosting',deploymentAgentConfigured:Boolean(process.env.VPS_AGENT_URL&&process.env.VPS_AGENT_TOKEN),databaseConfigured:Boolean(process.env.DATABASE_URL),authConfigured:Boolean(process.env.AUTH_SECRET)});}
