# Outbound Calling Safety and Compliance Design

This document is an engineering control baseline, not legal advice. Applicable rules depend on the caller, recipient, purpose, channel, jurisdiction and technology. Obtain jurisdiction-specific legal review before enabling marketing calls.

## Default posture

Outbound campaigns are disabled until the workspace has a verified business identity, approved purpose, configured jurisdiction, caller identity and documented contact eligibility. Public availability of a phone number is not permission to make an automated marketing call.

## Required eligibility inputs

- Recipient country and relevant region.
- Natural person / corporate subscriber / business contact classification where known.
- Call purpose: requested callback, service communication, transactional, or marketing.
- Contact source and collection date.
- Consent or other legally reviewed permission evidence, where required.
- National and internal do-not-call screening result.
- Previous objections, opt-outs and complaints.
- Local time and permitted contact window.
- Frequency cap and last-contact timestamp.
- Caller ID identity and callback route.
- AI disclosure and recording configuration.

## Decision states

- ALLOW: all required evidence and controls pass.
- BLOCK: suppression, opt-out, prohibited contact, expired permission, outside hours, frequency cap or unsupported jurisdiction.
- REVIEW: ambiguous recipient type, missing evidence, uncertain legal basis or policy gap.

Only ALLOW may proceed. REVIEW is not a soft allow.

## Runtime controls

- Evaluate before adding a recipient to a campaign.
- Re-evaluate immediately before dialling.
- Detect opt-out language during the call and stop promptly.
- Persist suppression before any later retry.
- No retry after opt-out, complaint, wrong-party confirmation or hard policy block.
- Rate-limit by destination and workspace.
- Apply local time windows using the recipient's jurisdiction.
- Prevent caller ID spoofing and require accurate identity.
- Provide human escalation and a clear route to stop future contact.

## Ireland and EU implementation notes

Irish electronic marketing rules and GDPR apply to relevant direct marketing and personal-data processing. Mobile marketing calls have specific restrictions, including consent requirements and applicable National Directory Database conditions. Business-to-business context does not automatically remove GDPR obligations where an identifiable individual is involved.

EU AI Act transparency obligations under Article 50 apply from 2 August 2026, including disclosure when a person directly interacts with an AI system unless the context makes that obvious. Other rules may apply to recording, data protection, consumer protection and sector-specific activity.

## United States implementation notes

AI-generated voices can be treated as artificial or prerecorded voices under the TCPA. Consent, identification, opt-out and other federal/state requirements must be assessed before launch. State mini-TCPA and recording-consent laws may impose additional requirements.

## Release gate

No jurisdiction is enabled until counsel-reviewed policy configuration, test cases, evidence capture, suppression workflow, disclosure and monitoring are complete.

## Primary source references

These links are starting points for counsel and policy owners. They do not replace a current jurisdiction-by-jurisdiction legal review.

- Ireland DPC, mobile marketing calls: https://www.dataprotection.ie/en/faqs/direct-marketing/can-my-mobile-phone-be-targeted-marketing-phone-calls
- Ireland DPC, National Directory Database FAQs: https://dataprotection.ie/en/organisations/rules-electronic-and-direct-marketing/ndd-faqs
- Ireland DPC, electronic direct marketing rules: https://www.dataprotection.ie/en/faqs/direct-marketing/what-rules-apply-electronic-direct-marketing
- EU AI Act, Regulation (EU) 2024/1689, Article 50 and Article 113: https://eur-lex.europa.eu/eli/reg/2024/1689/oj
- US FCC Declaratory Ruling FCC 24-17 on AI-generated voices under the TCPA: https://docs.fcc.gov/public/attachments/FCC-24-17A1.pdf

The Irish DPC distinguishes mobile and landline rules and explains the NDD opt-out register. The EU AI Act requires people to be informed when directly interacting with an AI system unless that is obvious in context. The FCC has confirmed that AI-generated human voices fall within the TCPA's artificial or prerecorded voice restrictions. The exact obligations and exceptions depend on the call, recipient, purpose and jurisdiction.
