# Voice infrastructure decision memo

**Status:** vendor shortlist only. No provider selected, connected, or paid for.

Research checked 10 December 2026. Public list prices change and are not directly comparable: voice engine, LLM, speech recognition, speech synthesis, phone carrier, number rental, recording, transcription, transfers and taxes can be billed separately.

## Shortlist

| Provider | What it offers | Public pricing signal | Fit and open questions |
|---|---|---|---|
| Telnyx | Voice API, SIP trunking, numbers and a bundled AI voice-agent runtime | Telnyx lists its voice engine at $0.05/min, with LLM token billing and telephony charged separately. Its Voice API lists $0.002/min plus destination-dependent SIP charges. | Strong first technical pilot because carrier and AI runtime can be consolidated. Verify Irish number inventory, Ireland inbound/outbound tariffs, caller ID rules, language quality, regional media routing, data terms and recording controls before choosing. |
| Twilio | Mature programmable voice, number inventory, ConversationRelay and broad ecosystem | Ireland pricing page lists local outbound at $0.0483/min, mobile outbound at $0.0945/min, local inbound at $0.0100/min and local numbers at $1.80/month. ConversationRelay is listed at $0.07/min, separately from telephony. | Strong fallback and useful benchmark for Irish numbers. The full AI call cost can rise when carrier, relay, transcription, recording and model costs are combined. |
| Retell AI | Hosted voice-agent platform with model, voice and telephony choices | Public pricing gives a broad $0.07-$0.31/min range. Its calculator shows component pricing, including $0.055/min voice infrastructure, model, TTS, telephony and add-ons. | Fastest path to compare call quality and reduce integration work. Need to verify Irish number options, data residency, DPA, subprocessors, concurrency, transfer billing and portability. |

## Recommendation

Keep the product's voice layer provider-neutral. Build one adapter contract and test two implementations in a sandbox:

1. **Telnyx first technical evaluation:** potentially lower consolidated cost and fewer vendor hand-offs.
2. **Retell comparison:** hosted agent runtime as the managed alternative, with an apples-to-apples call script and scorecard.
3. **Twilio as Ireland telephony benchmark and fallback:** its published Ireland rate card is comparatively clear and gives a useful cost floor for local numbers and calls.

Do not hard-code the product around a vendor or claim a provider is cheapest until an Ireland-specific cost model and test calls are complete. A 60-second minimum or per-call rounding can materially change short-call economics.

## Required provider scorecard

- Irish local and mobile number availability, porting, caller ID and inbound/outbound destination rates.
- Thai and English speech quality, code-switching, accents, interruption handling and latency.
- Call transfers, SIP support, webhooks, idempotency, retry semantics and delivery guarantees.
- Recording and transcription controls, opt-out support, retention/deletion, DPA, subprocessors and data-region options.
- Call concurrency, rate limits, SLA, support and incident history.
- Complete cost per connected minute, including LLM, STT, TTS, telephony, number rental, recordings, transfers and taxes.
- Exit path: number portability, prompt export, transcript export and no proprietary lock-in.

## Sources

- Twilio Ireland Voice pricing: https://www.twilio.com/en-us/voice/pricing/ie (page states pricing current as of August 2026).
- Telnyx AI voice agent pricing: https://telnyx.com/pricing/voice-ai-agents (vendor comparison and pricing claims, July/August 2026).
- Telnyx Voice API pricing: https://telnyx.com/pricing/voice-api.
- Retell AI pricing: https://www.retellai.com/pricing.

Vendor pricing is self-published, not independently audited. Validate exact destination rates and legal/data terms directly before production procurement.
