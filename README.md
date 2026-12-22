<div align="center">

# Legal Metrology AI Compliance System

### AI-Powered Compliance Checking for Packaged Commodities

**Smart India Hackathon 2026 | SIH26034**

**Team ID: SIH277 | Team BitByBit**

**Team members: Jiya Dasoar | Manvi Sharama | Dhara Mehta | Aditi Singh | Sanjhi Jain | Kunjal Saharan**

</div>

---
DEPLOYED LINK OF PROTOTYPE: https://legalmetrologyai-production.up.railway.app/
## 📌 Overview

The **Legal Metrology AI Compliance System** is an AI-powered solution designed to assist in checking packaged commodity labels against applicable requirements under the **Legal Metrology (Packaged Commodities) Rules, 2011**.

The system combines **AI, OCR, Computer Vision and a Rule-Based Compliance Engine** to extract important information from product labels, validate the information against applicable requirements, and highlight potential compliance issues with supporting evidence.

> This system is designed as an inspection-support tool. Final legal verification and enforcement decisions remain with the authorized Legal Metrology authorities.

---

## 🎯 Problem Statement

Manual inspection of packaged commodity labels can be:

- Time-consuming and repetitive
- Difficult to scale across large numbers of products
- Challenging for curved, reflective or poorly captured packaging
- Difficult to maintain when regulatory requirements change
- Dependent on manual documentation and reporting

Our Solution automates the repetitive parts of label inspection and provides structured, evidence-based results.

---

## 💡 Our Solution

The system follows a simple workflow:

**SCAN → EXTRACT → VALIDATE → HIGHLIGHT → REPORT**

### 1. 📷 Scan Product
Capture product/package images from multiple angles.

### 2. 🔍 Extract Information
AI and OCR extract important declarations such as:

- Maximum Retail Price (MRP)
- Net quantity
- Manufacturer / Packer details
- Date-related information
- Consumer care information
- Other applicable declarations

### 3. ⚖️ Validate Against Legal Rules
The extracted information is checked against applicable Legal Metrology requirements using a structured rule engine.

### 4. 🚨 Identify Potential Violations
The system highlights missing, inconsistent or potentially non-compliant declarations and provides supporting evidence.

### 5. 📊 Generate Report
Inspection results are presented through a digital interface for easier review and reporting.

---

## ✨ Key Features

- 📷 Multi-Angle Smart Product Scan
- 🔍 OCR-Based Label Information Extraction
- 🤖 AI-Powered Label Analysis
- ⚖️ Legal Metrology Compliance Rule Engine
- 🌐 Multilingual Label Parsing
- 📐 Font & Spatial Analysis
- 🛡️ Potential Label Alteration Detection
- 📊 Compliance Scoring
- 💬 Explain My Violation
- 👨‍💼 Inspector Dashboard
- 👥 Citizen Reporting Support
- 📱 Web/Mobile-Ready Architecture
- 🔄 Dynamic & Versioned Compliance Rules
- 📡 Offline-First Architecture

---

##  System Workflow

```text
             PRODUCT / PACKAGE
                    │
                    ▼
           MULTI-ANGLE CAPTURE
                    │
                    ▼
          IMAGE PREPROCESSING
       (Crop / Resize / Enhance)
                    │
                    ▼
           OBJECT DETECTION
                    │
                    ▼
                   OCR
                    │
                    ▼
        STRUCTURED INFORMATION
                    │
                    ▼
          COMPLIANCE RULE ENGINE
                    │
                    ▼
          AI COMPLIANCE ANALYSIS
                    │
             ┌──────┴──────┐
             ▼             ▼
        COMPLIANT     POTENTIAL ISSUE
                           │
                           ▼
                  EVIDENCE & EXPLANATION
                           │
                           ▼
                 INSPECTOR / CITIZEN
                       DASHBOARD
