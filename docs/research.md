# What the checker can establish

Research date 27 December 2026. A passing result concerns the supplied characters. For a registry search use [MCA](https://www.mca.gov.in/content/mca/global/en/mca/fo-llp-services/company-llp-name-search.html). The app never contacts that service.

## Evidence

- [Annual Survey of Industries instructions §3.3.3](https://des.delhi.gov.in/sites/default/files/DES/generic_multiple_files/asi_instruction_manual_1.pdf#page=24) and [FIU-IND FINGate reports manual, pp. 87–88](https://www.fiuindia.gov.in/pdfs/quicklinks/User_Manual_Reports_FINGate_Portal.pdf#page=87) describe a fixed 21-character CIN. Positions 1, 2–6, 7–8, 9–12, 13–15 and 16–21 give listing (L listed, U unlisted), five industry digits, two state letters, four year digits, three ownership letters and six ROC registration digits. Preserve leading zeros. Public limited and listed are separate properties.
- The manuals support PLC, PTC, GOI, SGC, NPL, ULL, ULT, GAP, GAT, FTC and FLC. Use broad labels where terms differ. ASI describes FLC as foreign public limited while FIU describes financial leasing. Show the raw code and a warning. [CAG Annexure XXII](https://www.cag.gov.in/uploads/download_audit_report/2021/13_Annexures-061c1b9cd751e70.53281461.pdf#page=50) pairs U74140DL2015OPC284935 with a one-person company, supporting OPC beyond the manuals.
- [MCA 2009 registrations](https://www.mca.gov.in/Ministry/pdf/List%20of%20LLPs-2009.pdf#page=1) show AAA-0001 and AAA-0010. FIU counts seven alphanumeric characters. We require the displayed ASCII hyphen between three letters and four digits. This is an input convention. No evidence here supports deriving company fields from an LLPIN. Foreign identifiers are out of scope.

## Product decisions and gaps

- The [Supreme Court, paragraph 15.16](https://api.sci.gov.in/supremecourt/2020/212/212_2020_31_1503_27229_Judgement_26-Mar-2021.pdf#page=104) discusses the 1850 legislation. We use 1850 through the supplied calendar year inclusive as a plausibility check. This is no guarantee of an MCA minimum. Earlier entities may need manual review. The browser shell supplies the Indian calendar year.
- Only digit structure is checked for industry and serials. No checksum, reserved ranges, historical NIC catalogue or listing/type combinations are assumed.
- No exhaustive MCA codebook or transition dates established. Unknown correctly shaped codes pass format with review warnings and null labels. Wrong character classes fail. CG, UT and SK come only from the [secondary CIN guide](https://learn.cspratik.com/docs/other-resources/state-codes-cin-format/) and require review. Do not infer codes from vehicle plates or assume UK, OD or LA. Keep DD and DN as recorded, even after [territorial merger](https://ramp.msme.gov.in/ramp/index.php/state-collaboration/dadra-and-nagar-haveli-and-daman-and-diu). Do not convert AP to TG/TS by year. PN and TZ reflect regional registrations.
- The table combines that guide with observed examples, including CT, UR, TS, PN and TZ. A link documents an occurrence, not a complete allocation rule. Government-hosted filings may be third-party submissions. AN is evidenced by a mirrored document. No claim of current registration is made.

| Code | Geography | Example or coverage |
|---|---|---|
| AN | Andaman and Nicobar Islands | [U74999AN1988SGC000028](<https://www.tmdicai.org/post_view.php?id=YnE1SHhlZXRteDFzWkJJdGFHYWpxT051cW84KzBHWm4zWEhka1ovTXZiOD0%3D#page=1>) |
| AP | Andhra Pradesh | [U40109AP1998SGC109187](<https://apgenco.gov.in/>) |
| AR | Arunachal Pradesh | [U40102AR2008PTC008252](<https://ibbi.gov.in/uploads/order/2026-05-08-171250-j0di3-fbcc0808163afaeb8c17b9c0a6c554e1.pdf#page=2>) |
| AS | Assam | [U75112AS1965SGC001246](<https://industries.assam.gov.in/sites/default/files/swf_utility_folder/departments/aidc_industry_uneecopscloud_com_oid_20/menu/document/annual_return_2020-21.pdf#page=2>) |
| BR | Bihar | [U45203BR2009SGC014434](<https://bsrdcl.bihar.gov.in/secretary.aspx>) |
| CG | Chhattisgarh | Secondary guide only |
| CH | Chandigarh | [U45202CH1974SGC003415](<https://gmch.gov.in/sites/default/files/2025-01/207.pdf#page=1>) |
| CT | Chhattisgarh | [U27320CT2017PLC007918](<https://www.sebi.gov.in/sebi_data/attachdocs/jul-2025/1751438540958.pdf#page=126>) |
| DD | Daman and Diu | [U65923DD1992SGC001221](<https://cdnbbsr.s3waas.gov.in/s371e09b16e21f7b6919bbfc43f6a5b2f0/uploads/2026/05/202605052063227801.pdf#page=1>) |
| DL | Delhi | [U40103DL2001SGC111529](<https://dtl.gov.in/WriteReadData/userfiles/file/ANNUAL%20RETURN%20FOR%20FINANCIAL%20YEAR%202020-21.pdf#page=1>) |
| DN | Dadra and Nagar Haveli | [U65999DN1993GOI000051](<https://cdn.s3waas.gov.in/s35878a7ab84fb43402106c575658472fa/uploads/2024/01/2024011260.pdf#page=1>) |
| GA | Goa | [L65921GA1967PLC000157](<https://rera.goa.gov.in/reraApp/download?DOC_ID=rDc0o6aO40oF6xs3NGMFAQ%3D%3D#page=20>) |
| GJ | Gujarat | [U91110GJ1969SGC001582](<https://gaic.gujarat.gov.in/ViewFile?fileName=cQpcd58Qi5u%E2%9C%BFl4WiDeVQI9KtOrcW06SrcC3urV8KbHZ4ItAkDZvPCDnXs68lUZy%E2%9C%A4agaUmqWZXetVW72TE%E2%9C%A4WzUCBS6lDNqdSoEPDgisEEb5P3WMMBn%E2%9C%BFNd843f0YvioLO9zjgp6d4EUDqhxJk2HfF0eQ%E2%99%AC%E2%99%AC#page=234>) |
| HP | Himachal Pradesh | [U45203HP1999SGC022670](<https://services.hp.gov.in/hpridc/welcome.html>) |
| HR | Haryana | [U70109HR2006PLC036416](<https://haryanarera.gov.in/project/view_uploaded_Document_open/afb303a115NDIwNw%3D%3D#page=2>) |
| JH | Jharkhand | [U27100JH1971PLC000912](<https://www.greentribunal.gov.in/sites/default/files/news_updates/1732508839_pagenumber.pdf#page=20>) |
| JK | Jammu and Kashmir | [U40101JK1996SGC001418](<https://erpc.gov.in/wp-content/uploads/2023/08/49th-CCM.-minutes.pdf#page=87>) |
| KA | Karnataka | [U49223KA2019PTC128932](<https://www.tnprivatejobs.tn.gov.in/candidate/Home/employer_profile_single/2251208161137702>) |
| KL | Kerala | [U10792KL2024SGC085539](<https://kcl.kerala.gov.in/>) |
| LD | Lakshadweep | [U92490LD2018GOI024313](<https://cdn.s3waas.gov.in/s358238e9ae2dd305d79c2ebc8c1883422/uploads/2022/05/2022052315.pdf#page=1>) |
| MH | Maharashtra | [U74999MH1978SGC020479](<https://mpbcdc.maharashtra.gov.in/Upload/PDF/MGT-7%20FY2019-20%20%5BTo%20be%20uploaded%20on%20websire%5D.pdf#page=1>) |
| ML | Meghalaya | [U85300ML2022SGC013895](<https://www.meghealth.gov.in/docs/Ad%20with%20TOR.pdf#page=4>) |
| MN | Manipur | [U40101MN2013SGC008344](<https://nerpc.gov.in/wp-content/uploads/2026/10/MoM-of-35th-NETeST-along-with-annexures.pdf#page=200>) |
| MP | Madhya Pradesh | [U21012MP1947GOI000636](<https://www.heavyindustries.gov.in/sites/default/files/2025-12/nepa_annual_report_2024-25_eng.pdf#page=40>) |
| MZ | Mizoram | [U45201MZ1990PTC003417](<https://www.mca.gov.in/LLP/dca/EES_Companies_List/CompanyListM_R.pdf#page=110>) |
| NL | Nagaland | [U75112NL1970SGC001312](<https://nidc.nagaland.gov.in/contact-us/>) |
| OR | Odisha | [U63090OR2000PLC006379](<https://www.sebi.gov.in/sebi_data/attachdocs/mar-2025/1743161406536_745.pdf#page=56>) |
| PB | Punjab | [U63040PB2003PTC026209](<https://www.sebi.gov.in/sebi_data/attachdocs/jul-2025/1753428604476_881.pdf#page=57>) |
| PN | Maharashtra | [U77309PN2024PLC227226](<https://www.sebi.gov.in/sebi_data/attachdocs/sep-2024/1727695807706_522.pdf#page=61>) |
| PY | Puducherry | [U15511PY1971SGC000113](<https://www.py.gov.in/sites/default/files/pdl3112025tn.pdf#page=1>) |
| RJ | Rajasthan | [U13100RJ1969SGC001263](<https://riico.rajasthan.gov.in/Directory.aspx>) |
| SK | Sikkim | Secondary guide only |
| TG | Telangana | [U74999TG2017SGC117624](<https://www.tihcl.telangana.gov.in/pdf/mgt%207%20signed.pdf#page=1>) |
| TN | Tamil Nadu | [U02001TN1974SGC006636](<https://www.tafcorn.tn.gov.in/mt7.pdf#page=1>) |
| TR | Tripura | [U40101TR2004SGC007434](<https://tripura.gov.in/sites/default/files/Notification_82.pdf#page=1>) |
| TS | Telangana | [U21001TS2023PTC171372](<https://efiling.nclt.gov.in/nclt/public/order_view.php?path=L0VmaWxlX0RvY3VtZW50L25jbHRkb2MvY2FzZWRvYy8zNjA3MTMwMDUzMjkyMDI0LzA0L09yZGVyLUNoYWxsZW5nZS8wNF9vcmRlci1DaGFsbGFuZ2VfMDA0XzE3NDE3NjAwMjEyMDE0MDY0NzMyNjdkMTI2MTViNjE5YS5wZGY%3D#page=2>) |
| TZ | Tamil Nadu | [U60231TZ1978PTC000801](<https://www.tnprivatejobs.tn.gov.in/candidate/Home/employer_profile_single/2260120125827242>) |
| UP | Uttar Pradesh | [U72200UP1974SGC003880](<https://uplc.up.gov.in/>) |
| UR | Uttarakhand | [U40109UR2001SGC025867](<https://cdnbbsr.s3waas.gov.in/s303412aef4dcdee4f934f7bf599f89783/uploads/2025/05/20250505219647380.pdf#page=3>) |
| UT | Uttarakhand | Secondary guide only |
| WB | West Bengal | [U45400WB2007PTC114961](<https://efiling.nclt.gov.in/nclt/public/order_view.php?path=L0VmaWxlX0RvY3VtZW50L25jbHRkb2MvY2FzZWRvYy8xOTA4MTM0MDM4MTIyMDIxLzA0L09yZGVyLUNoYWxsZW5nZS8wNF9vcmRlci1DaGFsbGFuZ2VfMDA0XzE3MDMwNjY5MzcxOTExMzI0NzQ3NjU4MmJkMzljNTA2ZS5wZGY%3D#page=3>) |

## Audit follow-up

The [MoSPI ASI manual, 2023–24](https://mospi.gov.in/sites/default/files/asi_results/Instruction-Manual-2023-24.pdf#page=23) also describes the segments and NIC-2004 context. Keep the original five digits. This reference alone cannot establish whether a particular industry code was allocated.

The audit could not retrieve every document directly. In particular, the Assam annual return link returned 404, the MCA links returned 403 and the FIU response did not contain the manual. Treat those as provenance with access limitations. See the access results in [the audit](final-audit.md). An indexed example alone cannot settle a complete code list.

For U12345ZZ2020XYZ000123, the two unknown codes lead to **Valid format — Needs review**. Neither label can be supplied from the local tables. A syntactically wrong segment still produces an error.

## Targeted source recheck

The Supreme Court judgment above at paragraph 15.16 discusses the 1850 Joint Stock Companies legislation. It establishes historical context. Neither that paragraph nor the CIN field descriptions examined establish a minimum year for an MCA identifier. The four-digit year is structural. The range 1850 through the current year in India is a separate local policy. A structurally correct pre-1850 year fails this check and requires independent review. No change was made to acceptance criteria.

- [Maharashtra ASI instructions 2024–25, page 25](https://mahaces.maharashtra.gov.in/files/survey/ASI%20Manual%202024-25.pdf#page=25) confirm the six fields and distinguish FLC and FTC. [FIU reports manual, page 70](https://fiuindia.gov.in/pdfs/quicklinks/User_Manual_Reports_FINGate_Portal.pdf#page=70) was accessible without www. Its FLC meaning conflicts with ASI. The checker leaves FLC unresolved. FTC retains the broad foreign-linked private label without claiming a precise legal relationship.
- [National Single Window System guide, page 8](https://www.nsws.gov.in/s3fs/2022-05/Fill%20Common%20Registration%20Form.pdf#page=8) illustrates LLPIN with AAB-4321. This replaces the blocked MCA list in the on-page guide. The example supports the display convention only.
- A fresh check of the example links found direct text for DD and TS among others. The DN and UR documents returned PDFs without extractable exact hits. CT, OR, TG, PN and TZ probes returned 503. No exhaustive allocation list or date-based equivalence was established. CG, UT and SK remain secondary-only. Keep the raw codes, warnings and recorded geography. The Assam reference remains inaccessible.
