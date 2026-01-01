# BEEFSTACK - Logan's Model Routing System

**What it is:** Logan's personal multi-provider model routing system with fallback redundancy.

## Overview
- "Beefy stack" of models across multiple routers and providers
- Fallback system: when one provider runs out (Claude) or fails, BEEFSTACK fails over to next option
- Currently routes to: mistralai/mistral-medium-3-5 (via OpenRouter)

## Current state (as of last update)
- **Active provider:** OpenRouter
- **Active model:** mistral-medium-3-5
- **Fallback chain:** Multiple providers configured, fails over automatically
- **Hermes Agent integration:** Hermes Agent runs on whatever model BEEFSTACK provides

## Key characteristics
- Provider-agnostic routing layer
- Redundancy across multiple API endpoints
- Automatic failover on quota exhaustion or API failures
- Used to power Logan's Hermes Agent instance

## User context
- Logan expects this routing to be reliable
- Has experienced hit-or-miss behavior with Hermes gateways and tool setup
- Actively tunes OpenRouter backend settings to improve reliability
- Prefers to fall back to alternative models when primary providers are exhausted

## Important note
BEEFSTACK = model routing system
Hermes Agent = the agent framework (from Nous Research)
These are separate concerns - Hermes Agent is the agent, BEEFSTACK is Logan's model selection/fallback mechanism that Hermes uses.

## Related concepts
- **Nous Research:** Creator of Hermes Agent
- **Hermes Agent:** The self-improving AI agent being used
- **OpenRouter:** One of the providers in BEEFSTACK's rotation
- **mistral-medium-3-5:** Current active model via BEEFSTACK routing
