# Research gap register

## Authenticated SAP for Me registry

The public research pass was completed on 28 November 2026 IST. The component selector and customer-specific product entitlements were unavailable. SAP describes the permissions needed to view or submit support cases in [KBA 2193754](https://userapps.support.sap.com/sap/support/knowledge/en/2193754). Registry completeness, exact hierarchy edges, component selectability, entitlement and deactivation dates still require authenticated validation. SAP KBA previews may expose their component metadata while requiring sign-in for the full resolution.

## Module-specific follow-up

| Workstream | Open verification |
| --- | --- |
| Employee Central | Check historical guide entries and reconcile label changes with the live tree. |
| Recruiting Management | Check coverage outside the public metadata, including configuration and candidate flows. |
| Recruiting Marketing and Posting | Check routing boundaries between RMK, RPO and RCM for integrated issues. |
| Onboarding | Verify the legacy OBD tree and transition eligibility for each customer against SAP KBA 3759198. |
| Performance and Goals | Verify Calibration ownership and any additional Goal Management leaves. |
| Compensation and Variable Pay | Check additional permissions, import and statement component leaves. |
| Learning | Check partner connector and customer-specific integration routing. |
| Succession and Career Development | Verify people development, mentoring and shared talent component boundaries. |
| Employee Central Payroll | Verify the proposed umbrella code, country payroll and Payroll Control Center selectors for the customer's HCM deployment. This dataset includes public ECP-related codes with explicit evidence. |
| Time Management | Verify Time Off, Time Sheet, Time Tracking and replication routes against system entitlements. |
| People Analytics | Verify historical reporting versus current Story reporting selection. |
| Platform and Security | Check Identity Authentication and external identity-provider routing for each deployment. |
| Integration | Resolve module API versus platform API and middleware ownership based on failure location. |
| Metadata Framework | Verify coexistence and current routing for the suite MDF and EC migration components. |
| Talent Intelligence Hub | Check Job Profile Builder, migration and Growth Portfolio boundaries. |
| Opportunity Marketplace | Verify remaining assignment and platform integration leaves. |
| People Profile | Verify availability for legacy profiles and Full Profile experiences. |
| Work Zone | Confirm routing between the SuccessFactors layer and the SAP Build Work Zone layer. SAP identifies EP-WZ-ADMIN-TOOLS as deactivated in KBA 3673380. |
| Supplementary areas | Verify SmartRecruiters parent and entitlements, SAP Jam historical selection, engagement and recognition coverage, and Best Practices support routing. |

## Unverified candidates

The following candidates are excluded from the verified CSV and workbook master. Some are umbrella prefixes whose exact code could not be validated.

| Module | Candidate |
| --- | --- |
| Onboarding | LOD-SF-ONB |
| Employee Central Payroll | LOD-EC-ECP |
| Time Management | LOD-SF-EC-TTR |
| SmartRecruiters | MNA-SR |

## Hierarchy and lifecycle

The explorer nests each code under its closest documented prefix. This is an inferred display relationship. Public SAP metadata can establish the code and label, while a signed-in lookup is required to confirm whether it is active and selectable. Legacy is assigned to the Onboarding 1.0 family and to codes for which SAP explicitly says to stop using the component. For example, SAP marks LOD-SF-EC-RUL as DO NOT USE in KBA 2518755 and directs LOD-SF-EP-PP3 cases to an appropriate People Profile subcomponent in KBA 2317347. SAP Jam Collaboration is in maintenance mode with a planned January 2027 sunset. Current selectability of all codes remains unconfirmed.
