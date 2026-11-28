# SAP Financial Management AMS Support Component Explorer

Lab 09 · FI01–FI02

[Open the explorer](index.html) · [Master CSV](SAP-Financial-Management-Master-Components.csv) · [Excel workbook](SAP-Financial-Management-Component-Master.xlsx) · [Source registry](Source-Verification-Registry.csv)

| Stream | Pathway | Verified codes | Products |
| --- | --- | ---: | --- |
| FI01 | [Autonomous Financial Close](https://github.com/nbnayak88/learning-township/tree/main/03-FI-Finance-Capability-Academy-Finance-Wednesday/FI01-AFR1-Architecting-Autonomous-Financial-Close) | 27 | General Ledger · Advanced Financial Closing · Group Reporting |
| FI02 | [Autonomous Payables](https://github.com/nbnayak88/learning-township/tree/main/03-FI-Finance-Capability-Academy-Finance-Wednesday/FI02-APT2-Architecting-Autonomous-Payables) | 27 | Accounts Payable · Logistics Invoice Verification · Bank Accounting |

## SAP documentation portfolio

- [Financial planning and analysis](https://help.sap.com/docs/portfolio-category/FINANCIAL_PLANNING_AND_ANALYSIS). Adjacent planning portfolio. Detailed planning components are outside FI01–FI02.
- [Accounting and financial close](https://help.sap.com/docs/portfolio-category/ACCOUNTING_AND_FINANCIAL_CLOSE). Core SAP documentation for ledger accounting, closing, consolidation and payables.
- [Tax management](https://help.sap.com/docs/portfolio-category/TAX_MANAGEMENT). Related portfolio for tax issues. The FI02 register covers only sourced payables withholding-tax touchpoints.
- [Treasury management](https://help.sap.com/docs/portfolio-category/TREASURY_MANAGEMENT). Downstream banking and treasury context. FI02 explicitly includes sourced payment forms.
- [Accounts receivable, billing and revenue management](https://help.sap.com/docs/portfolio-category/ACCOUNTS_RECEIVABLE_BILLING_AND_REVENUE_MANAGEMENT). Adjacent order-to-cash portfolio. Customer receivables and billing fall outside FI02 supplier payables.
- [Governance, risk, compliance and cybersecurity](https://help.sap.com/docs/portfolio-category/GRC_AND_CYBERSECURITY). Adjacent controls portfolio. S/4HANA posting and payment routines remain mapped to FI01 and FI02.
- [SAP S/4HANA Accounts Payable](https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/651d8af3ea974ad1a4d74449122c620e/4d3818c3010c2303e10000000a15822b.html). Supplier open items, postings and payments.
- [SAP S/4HANA Group Financial Close](https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/4ebf1502064b406c964b0911adfb3f01/4bd4e6f16fde424cac273a8ffd4ce3e6.html?locale=en-us). Close and consolidation reference.
- [Integration with SAP Advanced Financial Closing](https://help.sap.com/docs/SAP_S4HANA_ONPREMISE/651d8af3ea974ad1a4d74449122c620e/6f0b22e69daa4a9c89923b773ba8258d.html). Connect SAP S/4HANA task execution with SAP Advanced Financial Closing.

The register reflects public SAP Help and KBA component evidence reviewed on 28 November 2026 IST. It covers the two requested pathways. Codes with Public Cloud-specific evidence are identified where documented by the component label or suffix. Complete component trees and current customer-specific selection require SAP for Me. For blocked invoice payment, identify whether the failure is in Logistics Invoice Verification, the FI payable or the payment run before selecting the component.
