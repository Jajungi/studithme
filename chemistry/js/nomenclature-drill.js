/* ligand / coordination nomenclature drill */
(function () {
  const MODES = [
    { id: "all", label: "전체 섞기" },
    { id: "classify", label: "유형 A/B/C" },
    { id: "ligand", label: "리간드 이름" },
    { id: "prefix", label: "개수 접두사" },
    { id: "order", label: "알파벳 순서" },
    { id: "ox", label: "산화수" },
    { id: "ate", label: "금속 -ate" },
    { id: "f2n", label: "식 → 이름" },
    { id: "n2f", label: "이름 → 식" },
    { id: "blank", label: "직접 쓰기" },
  ];

  const BANK = [{"mode": "classify", "prompt": "유형을 고르세요.<br><span class=\"nq-f\">$[\\mathrm{Co(NH_3)_4Cl_2}]\\mathrm{Cl}$</span>", "answer": "A", "choices": ["A", "B", "C"], "accept": [], "explain": "대괄호가 앞 → 착양이온 + 단순 음이온(Cl⁻).", "tag": "분류-1"}, {"mode": "classify", "prompt": "유형을 고르세요.<br><span class=\"nq-f\">$\\mathrm{K_2[PtCl_4]}$</span>", "answer": "B", "choices": ["A", "B", "C"], "accept": [], "explain": "대괄호가 뒤 → 단순 양이온(K⁺) + 착음이온.", "tag": "분류-2"}, {"mode": "classify", "prompt": "유형을 고르세요.<br><span class=\"nq-f\">$[\\mathrm{PtCl_2(NH_3)_2}]$</span>", "answer": "C", "choices": ["A", "B", "C"], "accept": [], "explain": "대괄호만 → 중성 착화합물(이름 한 단어).", "tag": "분류-3"}, {"mode": "classify", "prompt": "유형을 고르세요.<br><span class=\"nq-f\">$[\\mathrm{Ni(NH_3)_6}]\\mathrm{Br_2}$</span>", "answer": "A", "choices": ["A", "B", "C"], "accept": [], "explain": "착양이온 + Br⁻ counterion.", "tag": "분류-4"}, {"mode": "classify", "prompt": "유형을 고르세요.<br><span class=\"nq-f\">$\\mathrm{Na_2[MoOCl_4]}$</span>", "answer": "B", "choices": ["A", "B", "C"], "accept": [], "explain": "Na⁺ + 착음이온.", "tag": "분류-5"}, {"mode": "classify", "prompt": "유형을 고르세요.<br><span class=\"nq-f\">$[\\mathrm{Fe(CO)_5}]$</span>", "answer": "C", "choices": ["A", "B", "C"], "accept": [], "explain": "중성 오각형 카보닐 착물.", "tag": "분류-6"}, {"mode": "classify", "prompt": "유형을 고르세요.<br><span class=\"nq-f\">$\\mathrm{K_4[Fe(CN)_6]}$</span>", "answer": "B", "choices": ["A", "B", "C"], "accept": [], "explain": "착음이온 ferrate.", "tag": "분류-7"}, {"mode": "classify", "prompt": "유형을 고르세요.<br><span class=\"nq-f\">$[\\mathrm{Cr(H_2O)_4Cl_2}]\\mathrm{Cl}$</span>", "answer": "A", "choices": ["A", "B", "C"], "accept": [], "explain": "착양이온 + Cl⁻.", "tag": "분류-8"}, {"mode": "classify", "prompt": "유형을 고르세요.<br><span class=\"nq-f\">$[\\mathrm{Co(en)_3}]\\mathrm{Br_3}$</span>", "answer": "A", "choices": ["A", "B", "C"], "accept": [], "explain": "착양이온 + Br⁻.", "tag": "분류-9"}, {"mode": "classify", "prompt": "유형을 고르세요.<br><span class=\"nq-f\">$\\mathrm{(NH_4)_2[Co(C_2O_4)_2(H_2O)_2]}$</span>", "answer": "B", "choices": ["A", "B", "C"], "accept": [], "explain": "NH₄⁺ + 착음이온.", "tag": "분류-10"}, {"mode": "classify", "prompt": "유형을 고르세요.<br><span class=\"nq-f\">$[\\mathrm{Cu(NH_3)_4}]\\mathrm{SO_4}$</span>", "answer": "A", "choices": ["A", "B", "C"], "accept": [], "explain": "착양이온 + SO₄²⁻.", "tag": "분류-11"}, {"mode": "classify", "prompt": "유형을 고르세요.<br><span class=\"nq-f\">$\\mathrm{K[Ag(CN)_2]}$</span>", "answer": "B", "choices": ["A", "B", "C"], "accept": [], "explain": "K⁺ + 착음이온.", "tag": "분류-12"}, {"mode": "classify", "prompt": "유형을 고르세요.<br><span class=\"nq-f\">$[\\mathrm{Ni(CO)_4}]$</span>", "answer": "C", "choices": ["A", "B", "C"], "accept": [], "explain": "중성.", "tag": "분류-13"}, {"mode": "classify", "prompt": "유형을 고르세요.<br><span class=\"nq-f\">$[\\mathrm{Co(NH_3)_5Cl}]\\mathrm{Cl_2}$</span>", "answer": "A", "choices": ["A", "B", "C"], "accept": [], "explain": "착양이온 + Cl⁻.", "tag": "분류-14"}, {"mode": "classify", "prompt": "유형을 고르세요.<br><span class=\"nq-f\">$\\mathrm{Na_3[Co(NO_2)_6]}$</span>", "answer": "B", "choices": ["A", "B", "C"], "accept": [], "explain": "Na⁺ + 착음이온.", "tag": "분류-15"}, {"mode": "ligand", "prompt": "리간드 이름?<br><span class=\"nq-f\">$\\mathrm{H_2O}$</span>", "answer": "aqua", "choices": null, "accept": ["aqua"], "explain": "중성 리간드 필수 암기.", "tag": "리간드-1"}, {"mode": "ligand", "prompt": "리간드 이름?<br><span class=\"nq-f\">$\\mathrm{NH_3}$</span>", "answer": "ammine", "choices": null, "accept": ["ammine"], "explain": "m이 2개! amine(아민) 아님.", "tag": "리간드-2"}, {"mode": "ligand", "prompt": "리간드 이름?<br><span class=\"nq-f\">$\\mathrm{CO}$</span>", "answer": "carbonyl", "choices": null, "accept": ["carbonyl"], "explain": "중성.", "tag": "리간드-3"}, {"mode": "ligand", "prompt": "리간드 이름?<br><span class=\"nq-f\">$\\mathrm{NO}$</span>", "answer": "nitrosyl", "choices": null, "accept": ["nitrosyl"], "explain": "중성.", "tag": "리간드-4"}, {"mode": "ligand", "prompt": "리간드 이름?<br><span class=\"nq-f\">$\\mathrm{en}$</span>", "answer": "ethylenediamine", "choices": null, "accept": ["ethylenediamine", "en"], "explain": "다자리 → 그대로 쓰고 bis/tris와 함께.", "tag": "리간드-5"}, {"mode": "ligand", "prompt": "리간드 이름?<br><span class=\"nq-f\">$\\mathrm{F^-}$</span>", "answer": "fluoro", "choices": null, "accept": ["fluoro", "fluorido"], "explain": "음이온 → -o.", "tag": "리간드-6"}, {"mode": "ligand", "prompt": "리간드 이름?<br><span class=\"nq-f\">$\\mathrm{Cl^-}$</span>", "answer": "chloro", "choices": null, "accept": ["chloro", "chlorido"], "explain": "개념 노트는 chlorido.", "tag": "리간드-7"}, {"mode": "ligand", "prompt": "리간드 이름?<br><span class=\"nq-f\">$\\mathrm{Br^-}$</span>", "answer": "bromo", "choices": null, "accept": ["bromo", "bromido"], "explain": "→ bromo", "tag": "리간드-8"}, {"mode": "ligand", "prompt": "리간드 이름?<br><span class=\"nq-f\">$\\mathrm{I^-}$</span>", "answer": "iodo", "choices": null, "accept": ["iodo", "iodido"], "explain": "→ iodo", "tag": "리간드-9"}, {"mode": "ligand", "prompt": "리간드 이름?<br><span class=\"nq-f\">$\\mathrm{OH^-}$</span>", "answer": "hydroxo", "choices": null, "accept": ["hydroxo", "hydroxido"], "explain": "→ hydroxo", "tag": "리간드-10"}, {"mode": "ligand", "prompt": "리간드 이름?<br><span class=\"nq-f\">$\\mathrm{CN^-}$</span>", "answer": "cyano", "choices": null, "accept": ["cyano", "cyanido"], "explain": "→ cyano", "tag": "리간드-11"}, {"mode": "ligand", "prompt": "리간드 이름?<br><span class=\"nq-f\">$\\mathrm{O^{2-}}$</span>", "answer": "oxo", "choices": null, "accept": ["oxo", "oxido"], "explain": "→ oxo", "tag": "리간드-12"}, {"mode": "ligand", "prompt": "리간드 이름?<br><span class=\"nq-f\">$\\mathrm{C_2O_4^{2-}}$</span>", "answer": "oxalato", "choices": null, "accept": ["oxalato"], "explain": "옥살레이토.", "tag": "리간드-13"}, {"mode": "ligand", "prompt": "리간드 이름?<br><span class=\"nq-f\">$\\mathrm{CO_3^{2-}}$</span>", "answer": "carbonato", "choices": null, "accept": ["carbonato"], "explain": "→ carbonato", "tag": "리간드-14"}, {"mode": "ligand", "prompt": "리간드 이름?<br><span class=\"nq-f\">$\\mathrm{SO_4^{2-}}$</span>", "answer": "sulfato", "choices": null, "accept": ["sulfato", "sulphato"], "explain": "→ sulfato", "tag": "리간드-15"}, {"mode": "ligand", "prompt": "리간드 이름?<br><span class=\"nq-f\">$\\mathrm{NO_2^-}$ (N 결합)</span>", "answer": "nitro", "choices": null, "accept": ["nitro"], "explain": "N-결합 = nitro.", "tag": "리간드-16"}, {"mode": "ligand", "prompt": "리간드 이름?<br><span class=\"nq-f\">$\\mathrm{NO_2^-}$ (O 결합)</span>", "answer": "nitrito", "choices": null, "accept": ["nitrito"], "explain": "O-결합 = nitrito.", "tag": "리간드-17"}, {"mode": "ligand", "prompt": "리간드 이름?<br><span class=\"nq-f\">$\\mathrm{SCN^-}$ (S 결합)</span>", "answer": "thiocyanato", "choices": null, "accept": ["thiocyanato"], "explain": "S 결합.", "tag": "리간드-18"}, {"mode": "ligand", "prompt": "리간드 이름?<br><span class=\"nq-f\">$\\mathrm{SCN^-}$ (N 결합)</span>", "answer": "isothiocyanato", "choices": null, "accept": ["isothiocyanato"], "explain": "N 결합.", "tag": "리간드-19"}, {"mode": "ligand", "prompt": "리간드 이름?<br><span class=\"nq-f\">$\\mathrm{bipy}$</span>", "answer": "bipyridine", "choices": null, "accept": ["bipyridine", "2,2'-bipyridine", "bipy"], "explain": "복잡한 리간드 → bis(...) 접두사.", "tag": "리간드-20"}, {"mode": "ox", "prompt": "중심 금속 산화수 (로마 숫자)?<br><span class=\"nq-f\">$[\\mathrm{Co(NH_3)_4Cl_2}]^+$</span>", "answer": "III", "choices": ["0", "I", "II", "III", "IV", "V", "VI"], "accept": ["III", "(III)"], "explain": "x + 0 + 2(−1) = +1 → x = +3", "tag": "산화수-1"}, {"mode": "ox", "prompt": "중심 금속 산화수 (로마 숫자)?<br><span class=\"nq-f\">$[\\mathrm{PtCl_4}]^{2-}$</span>", "answer": "II", "choices": ["0", "I", "II", "III", "IV", "V", "VI"], "accept": ["II", "(II)"], "explain": "x + 4(−1) = −2 → x = +2", "tag": "산화수-2"}, {"mode": "ox", "prompt": "중심 금속 산화수 (로마 숫자)?<br><span class=\"nq-f\">$[\\mathrm{Ni(NH_3)_6}]^{2+}$</span>", "answer": "II", "choices": ["0", "I", "II", "III", "IV", "V", "VI"], "accept": ["II", "(II)"], "explain": "x + 0 = +2 → x = +2", "tag": "산화수-3"}, {"mode": "ox", "prompt": "중심 금속 산화수 (로마 숫자)?<br><span class=\"nq-f\">$[\\mathrm{Fe(CN)_6}]^{4-}$</span>", "answer": "II", "choices": ["0", "I", "II", "III", "IV", "V", "VI"], "accept": ["II", "(II)"], "explain": "x + 6(−1) = −4 → x = +2", "tag": "산화수-4"}, {"mode": "ox", "prompt": "중심 금속 산화수 (로마 숫자)?<br><span class=\"nq-f\">$[\\mathrm{Fe(CN)_6}]^{3-}$</span>", "answer": "III", "choices": ["0", "I", "II", "III", "IV", "V", "VI"], "accept": ["III", "(III)"], "explain": "x + 6(−1) = −3 → x = +3", "tag": "산화수-5"}, {"mode": "ox", "prompt": "중심 금속 산화수 (로마 숫자)?<br><span class=\"nq-f\">$[\\mathrm{Cr(H_2O)_4Cl_2}]^+$</span>", "answer": "III", "choices": ["0", "I", "II", "III", "IV", "V", "VI"], "accept": ["III", "(III)"], "explain": "x + 0 + 2(−1) = +1 → x = +3", "tag": "산화수-6"}, {"mode": "ox", "prompt": "중심 금속 산화수 (로마 숫자)?<br><span class=\"nq-f\">$[\\mathrm{Co(en)_3}]^{3+}$</span>", "answer": "III", "choices": ["0", "I", "II", "III", "IV", "V", "VI"], "accept": ["III", "(III)"], "explain": "en 중성, x = +3", "tag": "산화수-7"}, {"mode": "ox", "prompt": "중심 금속 산화수 (로마 숫자)?<br><span class=\"nq-f\">$[\\mathrm{MoOCl_4}]^{2-}$</span>", "answer": "IV", "choices": ["0", "I", "II", "III", "IV", "V", "VI"], "accept": ["IV", "(IV)"], "explain": "x + (−2) + 4(−1) = −2 → x = +4", "tag": "산화수-8"}, {"mode": "ox", "prompt": "중심 금속 산화수 (로마 숫자)?<br><span class=\"nq-f\">$[\\mathrm{Ni(CN)_4}]^{4-}$</span>", "answer": "0", "choices": ["0", "I", "II", "III", "IV", "V", "VI"], "accept": ["0", "(0)"], "explain": "x + 4(−1) = −4 → x = 0", "tag": "산화수-9"}, {"mode": "ox", "prompt": "중심 금속 산화수 (로마 숫자)?<br><span class=\"nq-f\">$[\\mathrm{Ag(CN)_2}]^-$</span>", "answer": "I", "choices": ["0", "I", "II", "III", "IV", "V", "VI"], "accept": ["I", "(I)"], "explain": "x + 2(−1) = −1 → x = +1", "tag": "산화수-10"}, {"mode": "ox", "prompt": "중심 금속 산화수 (로마 숫자)?<br><span class=\"nq-f\">$[\\mathrm{Cu(NH_3)_4}]^{2+}$</span>", "answer": "II", "choices": ["0", "I", "II", "III", "IV", "V", "VI"], "accept": ["II", "(II)"], "explain": "x = +2", "tag": "산화수-11"}, {"mode": "ox", "prompt": "중심 금속 산화수 (로마 숫자)?<br><span class=\"nq-f\">$[\\mathrm{PtCl_2(NH_3)_2}]$</span>", "answer": "II", "choices": ["0", "I", "II", "III", "IV", "V", "VI"], "accept": ["II", "(II)"], "explain": "중성: x − 2 = 0 → x = +2", "tag": "산화수-12"}, {"mode": "ox", "prompt": "중심 금속 산화수 (로마 숫자)?<br><span class=\"nq-f\">$[\\mathrm{Fe(CO)_5}]$</span>", "answer": "0", "choices": ["0", "I", "II", "III", "IV", "V", "VI"], "accept": ["0", "(0)"], "explain": "CO 중성, 전체 0 → x = 0", "tag": "산화수-13"}, {"mode": "ox", "prompt": "중심 금속 산화수 (로마 숫자)?<br><span class=\"nq-f\">$[\\mathrm{Co(NH_3)_5Cl}]^{2+}$</span>", "answer": "III", "choices": ["0", "I", "II", "III", "IV", "V", "VI"], "accept": ["III", "(III)"], "explain": "x − 1 = +2 → x = +3", "tag": "산화수-14"}, {"mode": "ox", "prompt": "중심 금속 산화수 (로마 숫자)?<br><span class=\"nq-f\">$[\\mathrm{Co(NO_2)_6}]^{3-}$</span>", "answer": "III", "choices": ["0", "I", "II", "III", "IV", "V", "VI"], "accept": ["III", "(III)"], "explain": "x + 6(−1) = −3 → x = +3", "tag": "산화수-15"}, {"mode": "ox", "prompt": "중심 금속 산화수 (로마 숫자)?<br><span class=\"nq-f\">$[\\mathrm{Zn(OH)_4}]^{2-}$</span>", "answer": "II", "choices": ["0", "I", "II", "III", "IV", "V", "VI"], "accept": ["II", "(II)"], "explain": "x + 4(−1) = −2 → x = +2", "tag": "산화수-16"}, {"mode": "ox", "prompt": "중심 금속 산화수 (로마 숫자)?<br><span class=\"nq-f\">$[\\mathrm{AuCl_4}]^-$</span>", "answer": "III", "choices": ["0", "I", "II", "III", "IV", "V", "VI"], "accept": ["III", "(III)"], "explain": "x + 4(−1) = −1 → x = +3", "tag": "산화수-17"}, {"mode": "ox", "prompt": "중심 금속 산화수 (로마 숫자)?<br><span class=\"nq-f\">$[\\mathrm{Cr(OH)_6}]^{3-}$</span>", "answer": "III", "choices": ["0", "I", "II", "III", "IV", "V", "VI"], "accept": ["III", "(III)"], "explain": "x + 6(−1) = −3 → x = +3", "tag": "산화수-18"}, {"mode": "order", "prompt": "알파벳 순으로 <strong>먼저</strong> 오는 리간드?<br><code>ammine vs chloro</code>", "answer": "ammine", "choices": ["ammine", "chloro"], "accept": [], "explain": "접두사 무시 → a < c → ammine 먼저.", "tag": "순서-1"}, {"mode": "order", "prompt": "알파벳 순으로 <strong>먼저</strong> 오는 리간드?<br><code>aqua vs cyano</code>", "answer": "aqua", "choices": ["aqua", "cyano"], "accept": [], "explain": "a < c.", "tag": "순서-2"}, {"mode": "order", "prompt": "알파벳 순으로 <strong>먼저</strong> 오는 리간드?<br><code>chloro vs cyano</code>", "answer": "chloro", "choices": ["chloro", "cyano"], "accept": [], "explain": "ch vs cy → h < y → chloro 먼저. (chlorido도 동일)", "tag": "순서-3"}, {"mode": "order", "prompt": "알파벳 순으로 <strong>먼저</strong> 오는 리간드?<br><code>ammine vs aqua</code>", "answer": "ammine", "choices": ["ammine", "aqua"], "accept": [], "explain": "ammine의 두 번째 m vs aqua의 q → ammine < aqua.", "tag": "순서-4"}, {"mode": "order", "prompt": "알파벳 순으로 <strong>먼저</strong> 오는 리간드?<br><code>ethylenediamine vs chloro</code>", "answer": "chloro", "choices": ["ethylenediamine", "chloro"], "accept": [], "explain": "c < e → chloro 먼저.", "tag": "순서-5"}, {"mode": "order", "prompt": "알파벳 순으로 <strong>먼저</strong> 오는 리간드?<br><code>oxo vs chloro</code>", "answer": "chloro", "choices": ["oxo", "chloro"], "accept": [], "explain": "c < o.", "tag": "순서-6"}, {"mode": "order", "prompt": "알파벳 순으로 <strong>먼저</strong> 오는 리간드?<br><code>nitro vs ammine</code>", "answer": "ammine", "choices": ["nitro", "ammine"], "accept": [], "explain": "a < n.", "tag": "순서-7"}, {"mode": "order", "prompt": "알파벳 순으로 <strong>먼저</strong> 오는 리간드?<br><code>hydroxo vs aqua</code>", "answer": "aqua", "choices": ["hydroxo", "aqua"], "accept": [], "explain": "a < h.", "tag": "순서-8"}, {"mode": "order", "prompt": "알파벳 순으로 <strong>먼저</strong> 오는 리간드?<br><code>carbonyl vs chloro</code>", "answer": "carbonyl", "choices": ["carbonyl", "chloro"], "accept": [], "explain": "ca < ch.", "tag": "순서-9"}, {"mode": "order", "prompt": "알파벳 순으로 <strong>먼저</strong> 오는 리간드?<br><code>bromo vs iodo</code>", "answer": "bromo", "choices": ["bromo", "iodo"], "accept": [], "explain": "b < i.", "tag": "순서-10"}, {"mode": "f2n", "prompt": "이름 고르기<br><span class=\"nq-f\">$[\\mathrm{Co(NH_3)_4Cl_2}]\\mathrm{Cl}$</span>", "answer": "tetraamminedichlorocobalt(III) chloride", "choices": ["tetraamminedichlorocobalt(III) chloride", "dichlorotetraamminecobalt(III) chloride", "tetraamminedichlorocobalt(II) chloride", "cobalt(III) tetraamminedichloride"], "accept": [], "explain": "유형 A. x−2=+1 → Co(III). ammine < chloro. counterion에 di- 금지.", "tag": "식→이름-1"}, {"mode": "f2n", "prompt": "이름 고르기<br><span class=\"nq-f\">$\\mathrm{K_2[PtCl_4]}$</span>", "answer": "potassium tetrachloroplatinate(II)", "choices": ["potassium tetrachloroplatinate(II)", "dipotassium tetrachloroplatinum(II)", "potassium tetrachloroplatinum(II)", "potassium tetrachloroplatinate(IV)"], "accept": [], "explain": "유형 B → platinate. K₂에 di- 붙이지 않음. x−4=−2 → Pt(II).", "tag": "식→이름-2"}, {"mode": "f2n", "prompt": "이름 고르기<br><span class=\"nq-f\">$[\\mathrm{PtCl_2(NH_3)_2}]$</span>", "answer": "diamminedichloroplatinum(II)", "choices": ["diamminedichloroplatinum(II)", "dichlorodiammineplatinum(II)", "diamminedichloroplatinum(IV)", "platinum(II) diamminedichloride"], "accept": [], "explain": "유형 C 한 단어. ammine < chloro. x−2=0 → Pt(II).", "tag": "식→이름-3"}, {"mode": "f2n", "prompt": "이름 고르기<br><span class=\"nq-f\">$[\\mathrm{Ni(NH_3)_6}]\\mathrm{Br_2}$</span>", "answer": "hexaamminenickel(II) bromide", "choices": ["hexaamminenickel(II) bromide", "nickel(II) hexaammine bromide", "hexaamminenickel(III) bromide", "hexaaminenickel(II) bromide"], "accept": [], "explain": "ammine m 2개. Ni(II). Br₂에 di- 금지.", "tag": "식→이름-4"}, {"mode": "f2n", "prompt": "이름 고르기<br><span class=\"nq-f\">$\\mathrm{K_4[Fe(CN)_6]}$</span>", "answer": "potassium hexacyanoferrate(II)", "choices": ["potassium hexacyanoferrate(II)", "potassium hexacyanoiron(II)", "tetrapotassium hexacyanoferrate(II)", "potassium hexacyanoferrate(III)"], "accept": [], "explain": "착음이온 → ferrate(철은 ironate 아님!). x−6=−4 → Fe(II).", "tag": "식→이름-5"}, {"mode": "f2n", "prompt": "이름 고르기<br><span class=\"nq-f\">$\\mathrm{K_3[Fe(CN)_6]}$</span>", "answer": "potassium hexacyanoferrate(III)", "choices": ["potassium hexacyanoferrate(III)", "potassium hexacyanoferrate(II)", "potassium hexacyanoironate(III)", "tripotassium hexacyanoferrate(III)"], "accept": [], "explain": "x−6=−3 → Fe(III).", "tag": "식→이름-6"}, {"mode": "f2n", "prompt": "이름 고르기<br><span class=\"nq-f\">$[\\mathrm{Cr(H_2O)_4Cl_2}]\\mathrm{Cl}$</span>", "answer": "tetraaquadichlorochromium(III) chloride", "choices": ["tetraaquadichlorochromium(III) chloride", "dichlorotetraaquachromium(III) chloride", "tetraaquadichlorochromium(II) chloride", "chromium(III) tetraaquadichloride"], "accept": [], "explain": "aqua < chloro. x−2=+1 → Cr(III).", "tag": "식→이름-7"}, {"mode": "f2n", "prompt": "이름 고르기<br><span class=\"nq-f\">$[\\mathrm{Co(en)_3}]\\mathrm{Br_3}$</span>", "answer": "tris(ethylenediamine)cobalt(III) bromide", "choices": ["tris(ethylenediamine)cobalt(III) bromide", "tri(ethylenediamine)cobalt(III) bromide", "tris(ethylenediamine)cobalt(II) bromide", "cobalt(III) tris(ethylenediamine) bromide"], "accept": [], "explain": "en은 복잡 → tris(...). Co(III).", "tag": "식→이름-8"}, {"mode": "f2n", "prompt": "이름 고르기<br><span class=\"nq-f\">$\\mathrm{Na_2[MoOCl_4]}$</span>", "answer": "sodium tetrachlorooxomolybdate(IV)", "choices": ["sodium tetrachlorooxomolybdate(IV)", "sodium oxotetrachloromolybdate(IV)", "disodium tetrachlorooxomolybdenum(IV)", "sodium tetrachlorooxomolybdate(VI)"], "accept": [], "explain": "chloro < oxo. 착음이온 → molybdate. x−2−4=−2 → Mo(IV).", "tag": "식→이름-9"}, {"mode": "f2n", "prompt": "이름 고르기<br><span class=\"nq-f\">$[\\mathrm{Fe(CN)_2(NH_3)_2(H_2O)_2}]^+$</span>", "answer": "diamminediaquadicyanoiron(III) ion", "choices": ["diamminediaquadicyanoiron(III) ion", "diaquadicyanodiammineiron(III) ion", "diamminediaquadicyanoiron(II) ion", "diamminediaquadicyanoferrate(III) ion"], "accept": [], "explain": "양이온 → iron. ammine < aqua < cyano. x−2=+1 → Fe(III).", "tag": "식→이름-10"}, {"mode": "f2n", "prompt": "이름 고르기<br><span class=\"nq-f\">$\\mathrm{K_4[Ni(CN)_4]}$</span>", "answer": "potassium tetracyanonickelate(0)", "choices": ["potassium tetracyanonickelate(0)", "potassium tetracyanonickel(0)", "potassium tetracyanonickelate(II)", "tetrapotassium tetracyanonickelate(0)"], "accept": [], "explain": "x−4=−4 → Ni(0). nickelate.", "tag": "식→이름-11"}, {"mode": "f2n", "prompt": "이름 고르기<br><span class=\"nq-f\">$[\\mathrm{Cu(NH_3)_4}]\\mathrm{SO_4}$</span>", "answer": "tetraamminecopper(II) sulfate", "choices": ["tetraamminecopper(II) sulfate", "tetraamminecuprate(II) sulfate", "copper(II) tetraammine sulfate", "tetraaminecopper(II) sulfate"], "accept": [], "explain": "양이온 → copper. Cu(II).", "tag": "식→이름-12"}, {"mode": "f2n", "prompt": "이름 고르기<br><span class=\"nq-f\">$\\mathrm{K[Ag(CN)_2]}$</span>", "answer": "potassium dicyanoargentate(I)", "choices": ["potassium dicyanoargentate(I)", "potassium dicyanosilver(I)", "potassium dicyanoargentate(II)", "silver(I) dicyanopotassium"], "accept": [], "explain": "Ag → argentate. x−2=−1 → Ag(I).", "tag": "식→이름-13"}, {"mode": "f2n", "prompt": "이름 고르기<br><span class=\"nq-f\">$[\\mathrm{Ni(CO)_4}]$</span>", "answer": "tetracarbonylnickel(0)", "choices": ["tetracarbonylnickel(0)", "nickel tetracarbonyl(0)", "tetracarbonylnickel(II)", "tetracarbonylnickelate(0)"], "accept": [], "explain": "중성 → nickel. Ni(0).", "tag": "식→이름-14"}, {"mode": "f2n", "prompt": "이름 고르기<br><span class=\"nq-f\">$[\\mathrm{Co(NH_3)_5Cl}]\\mathrm{Cl_2}$</span>", "answer": "pentaamminechlorocobalt(III) chloride", "choices": ["pentaamminechlorocobalt(III) chloride", "chloropentaamminecobalt(III) chloride", "pentaamminechlorocobalt(II) chloride", "pentaamminecobalt(III) chloride"], "accept": [], "explain": "ammine < chloro. x−1=+2 → Co(III).", "tag": "식→이름-15"}, {"mode": "f2n", "prompt": "이름 고르기<br><span class=\"nq-f\">$\\mathrm{Na_3[Co(NO_2)_6]}$</span>", "answer": "sodium hexanitrocobaltate(III)", "choices": ["sodium hexanitrocobaltate(III)", "sodium hexanitrocobalt(III)", "trisodium hexanitrocobaltate(III)", "sodium hexanitritocobaltate(III)"], "accept": [], "explain": "N-결합 nitro 가정. cobaltate. Co(III).", "tag": "식→이름-16"}, {"mode": "f2n", "prompt": "이름 고르기<br><span class=\"nq-f\">$[\\mathrm{Pt(en)_2Cl_2}]\\mathrm{Br_2}$</span>", "answer": "dichlorobis(ethylenediamine)platinum(IV) bromide", "choices": ["dichlorobis(ethylenediamine)platinum(IV) bromide", "bis(ethylenediamine)dichloroplatinum(IV) bromide", "dichlorobis(ethylenediamine)platinum(II) bromide", "dichlorodi(ethylenediamine)platinum(IV) bromide"], "accept": [], "explain": "chloro < en. bis. 전체 +2, x−2=+2 → Pt(IV).", "tag": "식→이름-17"}, {"mode": "f2n", "prompt": "이름 고르기<br><span class=\"nq-f\">$[\\mathrm{Cr(NH_3)_3(H_2O)_3}](\\\\mathrm{NO_3})_3$</span>", "answer": "triamminetriaquachromium(III) nitrate", "choices": ["triamminetriaquachromium(III) nitrate", "triaquatriamminenchromium(III) nitrate", "triamminetriaquachromium(II) nitrate", "chromium(III) triamminetriaqua nitrate"], "accept": [], "explain": "ammine < aqua. Cr(III).", "tag": "식→이름-18"}, {"mode": "f2n", "prompt": "이름 고르기<br><span class=\"nq-f\">$\\mathrm{Fe(CO)_5}$</span>", "answer": "pentacarbonyliron(0)", "choices": ["pentacarbonyliron(0)", "iron pentacarbonyl", "pentacarbonylferrate(0)", "pentacarbonyliron(II)"], "accept": [], "explain": "중성, Fe(0).", "tag": "식→이름-19"}, {"mode": "f2n", "prompt": "이름 고르기<br><span class=\"nq-f\">$[\\mathrm{Zn(OH)_4}]^{2-}$</span>", "answer": "tetrahydroxozincate(II)", "choices": ["tetrahydroxozincate(II)", "tetrahydroxozinc(II)", "tetrahydroxozincate(0)", "zinc tetrahydroxide(II)"], "accept": [], "explain": "착음이온 → zincate. Zn(II).", "tag": "식→이름-20"}, {"mode": "f2n", "prompt": "이름 고르기<br><span class=\"nq-f\">$[\\mathrm{AuCl_4}]^-$</span>", "answer": "tetrachloroaurate(III)", "choices": ["tetrachloroaurate(III)", "tetrachlorogold(III)", "tetrachloroaurate(I)", "gold tetrachloride(III)"], "accept": [], "explain": "Au → aurate. x−4=−1 → Au(III).", "tag": "식→이름-21"}, {"mode": "f2n", "prompt": "이름 고르기<br><span class=\"nq-f\">$[\\mathrm{Rh(NH_3)_4Cl_2}]\\mathrm{Cl}$</span>", "answer": "tetraamminedichlororhodium(III) chloride", "choices": ["tetraamminedichlororhodium(III) chloride", "dichlorotetraamminerhodium(III) chloride", "tetraamminedichlororhodium(II) chloride", "rhodium(III) tetraamminedichloride"], "accept": [], "explain": "Rh(III). ammine < chloro.", "tag": "식→이름-22"}, {"mode": "f2n", "prompt": "이름 고르기<br><span class=\"nq-f\">$\\mathrm{K_2[PtCl_6]}$</span>", "answer": "potassium hexachloroplatinate(IV)", "choices": ["potassium hexachloroplatinate(IV)", "potassium hexachloroplatinum(IV)", "dipotassium hexachloroplatinate(IV)", "potassium hexachloroplatinate(II)"], "accept": [], "explain": "x−6=−2 → Pt(IV).", "tag": "식→이름-23"}, {"mode": "f2n", "prompt": "이름 고르기<br><span class=\"nq-f\">$[\\mathrm{Co(H_2O)_6}]\\\\mathrm{Cl_3}$</span>", "answer": "hexaaquacobalt(III) chloride", "choices": ["hexaaquacobalt(III) chloride", "hexaaquacobalt(II) chloride", "cobalt(III) hexaaqua chloride", "hexaaquacobaltate(III) chloride"], "accept": [], "explain": "양이온 → cobalt. Co(III).", "tag": "식→이름-24"}, {"mode": "n2f", "prompt": "화학식 고르기<br><strong>tetraamminedichlorocobalt(III) chloride</strong>", "answer": "$[\\mathrm{Co(NH_3)_4Cl_2}]\\mathrm{Cl}$", "choices": ["$[\\mathrm{Co(NH_3)_4Cl_2}]\\mathrm{Cl}$", "$[\\mathrm{Co(NH_3)_4Cl_2}]\\mathrm{Cl_2}$", "$\\mathrm{Co(NH_3)_4Cl_3}$", "$[\\mathrm{Co(NH_3)_6}]\\mathrm{Cl_3}$"], "accept": [], "explain": "착이온 +1, counterion Cl⁻ 하나.", "tag": "이름→식-1"}, {"mode": "n2f", "prompt": "화학식 고르기<br><strong>potassium tetrachloroplatinate(II)</strong>", "answer": "$\\mathrm{K_2[PtCl_4]}$", "choices": ["$\\mathrm{K_2[PtCl_4]}$", "$\\mathrm{K[PtCl_4]}$", "$\\mathrm{K_2[PtCl_6]}$", "$[\\mathrm{K_2PtCl_4}]$"], "accept": [], "explain": "Pt(II)+4Cl → −2, K⁺ 둘.", "tag": "이름→식-2"}, {"mode": "n2f", "prompt": "화학식 고르기<br><strong>diamminedichloroplatinum(II)</strong>", "answer": "$[\\mathrm{PtCl_2(NH_3)_2}]$", "choices": ["$[\\mathrm{PtCl_2(NH_3)_2}]$", "$[\\mathrm{Pt(NH_3)_2Cl_2}]\\mathrm{Cl_2}$", "$\\mathrm{Pt(NH_3)_2Cl_4}$", "$[\\mathrm{Pt(NH_3)_4}]\\mathrm{Cl_2}$"], "accept": [], "explain": "중성 착물.", "tag": "이름→식-3"}, {"mode": "n2f", "prompt": "화학식 고르기<br><strong>hexaamminenickel(II) bromide</strong>", "answer": "$[\\mathrm{Ni(NH_3)_6}]\\mathrm{Br_2}$", "choices": ["$[\\mathrm{Ni(NH_3)_6}]\\mathrm{Br_2}$", "$[\\mathrm{Ni(NH_3)_6}]\\mathrm{Br_3}$", "$\\mathrm{Ni(NH_3)_6Br_2}$", "$[\\mathrm{NiBr_2(NH_3)_4}]$"], "accept": [], "explain": "Ni(II) → 착이온 +2, Br⁻ 둘.", "tag": "이름→식-4"}, {"mode": "n2f", "prompt": "화학식 고르기<br><strong>potassium hexacyanoferrate(II)</strong>", "answer": "$\\mathrm{K_4[Fe(CN)_6]}$", "choices": ["$\\mathrm{K_4[Fe(CN)_6]}$", "$\\mathrm{K_3[Fe(CN)_6]}$", "$\\mathrm{K_4[Fe(CN)_6]}$ ion", "$[\\mathrm{Fe(CN)_6}]\\mathrm{K_4}$"], "accept": [], "explain": "Fe(II)+6CN → −4, K⁺ 넷.", "tag": "이름→식-5"}, {"mode": "n2f", "prompt": "화학식 고르기<br><strong>tris(ethylenediamine)cobalt(III) bromide</strong>", "answer": "$[\\mathrm{Co(en)_3}]\\mathrm{Br_3}$", "choices": ["$[\\mathrm{Co(en)_3}]\\mathrm{Br_3}$", "$[\\mathrm{Co(en)_3}]\\mathrm{Br_2}$", "$[\\mathrm{Co(en)_2}]\\mathrm{Br_3}$", "$\\mathrm{Co(en)_3Br_3}$"], "accept": [], "explain": "Co(III) → +3, Br⁻ 셋.", "tag": "이름→식-6"}, {"mode": "n2f", "prompt": "화학식 고르기<br><strong>tetraamminecopper(II) sulfate</strong>", "answer": "$[\\mathrm{Cu(NH_3)_4}]\\mathrm{SO_4}$", "choices": ["$[\\mathrm{Cu(NH_3)_4}]\\mathrm{SO_4}$", "$[\\mathrm{Cu(NH_3)_4}]\\mathrm{(SO_4)_2}$", "$[\\mathrm{Cu(NH_3)_6}]\\mathrm{SO_4}$", "$\\mathrm{Cu(NH_3)_4SO_4}$"], "accept": [], "explain": "Cu(II) → +2, SO₄²⁻ 하나.", "tag": "이름→식-7"}, {"mode": "n2f", "prompt": "화학식 고르기<br><strong>potassium dicyanoargentate(I)</strong>", "answer": "$\\mathrm{K[Ag(CN)_2]}$", "choices": ["$\\mathrm{K[Ag(CN)_2]}$", "$\\mathrm{K_2[Ag(CN)_2]}$", "$[\\mathrm{Ag(CN)_2}]\\mathrm{K}$", "$\\mathrm{K[Ag(CN)_4]}$"], "accept": [], "explain": "Ag(I)+2CN → −1, K⁺ 하나.", "tag": "이름→식-8"}, {"mode": "n2f", "prompt": "화학식 고르기<br><strong>pentaamminechlorocobalt(III) chloride</strong>", "answer": "$[\\mathrm{Co(NH_3)_5Cl}]\\mathrm{Cl_2}$", "choices": ["$[\\mathrm{Co(NH_3)_5Cl}]\\mathrm{Cl_2}$", "$[\\mathrm{Co(NH_3)_5Cl}]\\mathrm{Cl}$", "$[\\mathrm{Co(NH_3)_4Cl_2}]\\mathrm{Cl}$", "$[\\mathrm{CoCl(NH_3)_5}]\\mathrm{Cl_3}$"], "accept": [], "explain": "착이온 +2 → Cl⁻ 둘.", "tag": "이름→식-9"}, {"mode": "n2f", "prompt": "화학식 고르기<br><strong>potassium hexachloroplatinate(IV)</strong>", "answer": "$\\mathrm{K_2[PtCl_6]}$", "choices": ["$\\mathrm{K_2[PtCl_6]}$", "$\\mathrm{K_2[PtCl_4]}$", "$\\mathrm{K_4[PtCl_6]}$", "$[\\mathrm{PtCl_6}]\\mathrm{K_2}$"], "accept": [], "explain": "Pt(IV)+6Cl → −2.", "tag": "이름→식-10"}, {"mode": "n2f", "prompt": "화학식 고르기<br><strong>tetracarbonylnickel(0)</strong>", "answer": "$[\\mathrm{Ni(CO)_4}]$", "choices": ["$[\\mathrm{Ni(CO)_4}]$", "$[\\mathrm{Ni(CO)_5}]$", "$\\mathrm{Ni(CO)_4Cl_2}$", "$[\\mathrm{Ni(CO)_4}]^{2-}$"], "accept": [], "explain": "중성 Ni(0).", "tag": "이름→식-11"}, {"mode": "n2f", "prompt": "화학식 고르기<br><strong>sodium tetrachlorooxomolybdate(IV)</strong>", "answer": "$\\mathrm{Na_2[MoOCl_4]}$", "choices": ["$\\mathrm{Na_2[MoOCl_4]}$", "$\\mathrm{Na[MoOCl_4]}$", "$\\mathrm{Na_2[MoO_2Cl_4]}$", "$[\\mathrm{MoOCl_4}]\\mathrm{Na_2}$"], "accept": [], "explain": "Mo(IV)+O²⁻+4Cl → −2.", "tag": "이름→식-12"}, {"mode": "n2f", "prompt": "화학식 고르기<br><strong>hexaaquacobalt(III) chloride</strong>", "answer": "$[\\mathrm{Co(H_2O)_6}]\\mathrm{Cl_3}$", "choices": ["$[\\mathrm{Co(H_2O)_6}]\\mathrm{Cl_3}$", "$[\\mathrm{Co(H_2O)_6}]\\mathrm{Cl_2}$", "$[\\mathrm{Co(H_2O)_4Cl_2}]\\mathrm{Cl}$", "$\\mathrm{Co(H_2O)_6Cl_3}$"], "accept": [], "explain": "Co(III) → Cl⁻ 셋.", "tag": "이름→식-13"}, {"mode": "n2f", "prompt": "화학식 고르기<br><strong>tetrachloroaurate(III)</strong>", "answer": "$[\\mathrm{AuCl_4}]^-$", "choices": ["$[\\mathrm{AuCl_4}]^-$", "$[\\mathrm{AuCl_4}]^{3-}$", "$[\\mathrm{AuCl_2}]^-$", "$\\mathrm{AuCl_4}$"], "accept": [], "explain": "Au(III)+4Cl → −1.", "tag": "이름→식-14"}, {"mode": "n2f", "prompt": "화학식 고르기<br><strong>tetraaquadichlorochromium(III) chloride</strong>", "answer": "$[\\mathrm{Cr(H_2O)_4Cl_2}]\\mathrm{Cl}$", "choices": ["$[\\mathrm{Cr(H_2O)_4Cl_2}]\\mathrm{Cl}$", "$[\\mathrm{Cr(H_2O)_4Cl_2}]\\mathrm{Cl_2}$", "$[\\mathrm{Cr(H_2O)_6}]\\mathrm{Cl_3}$", "$[\\mathrm{CrCl_2(H_2O)_4}]$"], "accept": [], "explain": "착이온 +1 → Cl⁻ 하나.", "tag": "이름→식-15"}, {"mode": "blank", "prompt": "영어 이름 직접 쓰기<br><span class=\"nq-f\">$[\\mathrm{Co(NH_3)_4Cl_2}]\\mathrm{Cl}$</span>", "answer": "tetraamminedichlorocobalt(III) chloride", "choices": null, "accept": ["tetraamminedichloridocobalt(III) chloride"], "explain": "유형 A · ammine→chloro · Co(III)", "tag": "직접입력-1"}, {"mode": "blank", "prompt": "영어 이름 직접 쓰기<br><span class=\"nq-f\">$\\mathrm{K_2[PtCl_4]}$</span>", "answer": "potassium tetrachloroplatinate(II)", "choices": null, "accept": ["potassium tetrachloridoplatinate(II)"], "explain": "platinate · Pt(II) · K에 di- 금지", "tag": "직접입력-2"}, {"mode": "blank", "prompt": "영어 이름 직접 쓰기<br><span class=\"nq-f\">$[\\mathrm{PtCl_2(NH_3)_2}]$</span>", "answer": "diamminedichloroplatinum(II)", "choices": null, "accept": ["diamminedichloridoplatinum(II)"], "explain": "중성 한 단어", "tag": "직접입력-3"}, {"mode": "blank", "prompt": "영어 이름 직접 쓰기<br><span class=\"nq-f\">$[\\mathrm{Ni(NH_3)_6}]\\mathrm{Br_2}$</span>", "answer": "hexaamminenickel(II) bromide", "choices": null, "accept": [], "explain": "hexaammine · m 2개", "tag": "직접입력-4"}, {"mode": "blank", "prompt": "영어 이름 직접 쓰기<br><span class=\"nq-f\">$\\mathrm{K_4[Fe(CN)_6]}$</span>", "answer": "potassium hexacyanoferrate(II)", "choices": null, "accept": ["potassium hexacyanidoferrate(II)"], "explain": "ferrate · Fe(II)", "tag": "직접입력-5"}, {"mode": "blank", "prompt": "영어 이름 직접 쓰기<br><span class=\"nq-f\">$[\\mathrm{Cr(H_2O)_4Cl_2}]\\mathrm{Cl}$</span>", "answer": "tetraaquadichlorochromium(III) chloride", "choices": null, "accept": ["tetraaquadichloridochromium(III) chloride"], "explain": "aqua < chloro", "tag": "직접입력-6"}, {"mode": "blank", "prompt": "영어 이름 직접 쓰기<br><span class=\"nq-f\">$[\\mathrm{Co(en)_3}]\\mathrm{Br_3}$</span>", "answer": "tris(ethylenediamine)cobalt(III) bromide", "choices": null, "accept": [], "explain": "tris(...)", "tag": "직접입력-7"}, {"mode": "blank", "prompt": "영어 이름 직접 쓰기<br><span class=\"nq-f\">$\\mathrm{K[Ag(CN)_2]}$</span>", "answer": "potassium dicyanoargentate(I)", "choices": null, "accept": ["potassium dicyanidoargentate(I)"], "explain": "argentate", "tag": "직접입력-8"}, {"mode": "blank", "prompt": "영어 이름 직접 쓰기<br><span class=\"nq-f\">$[\\mathrm{Ni(CO)_4}]$</span>", "answer": "tetracarbonylnickel(0)", "choices": null, "accept": [], "explain": "Ni(0)", "tag": "직접입력-9"}, {"mode": "blank", "prompt": "영어 이름 직접 쓰기<br><span class=\"nq-f\">$[\\mathrm{Cu(NH_3)_4}]\\mathrm{SO_4}$</span>", "answer": "tetraamminecopper(II) sulfate", "choices": null, "accept": ["tetraamminecopper(II) sulphate"], "explain": "copper (양이온)", "tag": "직접입력-10"}, {"mode": "blank", "prompt": "영어 이름 직접 쓰기<br><span class=\"nq-f\">$\\mathrm{K_2[PtCl_6]}$</span>", "answer": "potassium hexachloroplatinate(IV)", "choices": null, "accept": ["potassium hexachloridoplatinate(IV)"], "explain": "Pt(IV)", "tag": "직접입력-11"}, {"mode": "blank", "prompt": "영어 이름 직접 쓰기<br><span class=\"nq-f\">$[\\mathrm{Co(NH_3)_5Cl}]\\mathrm{Cl_2}$</span>", "answer": "pentaamminechlorocobalt(III) chloride", "choices": null, "accept": ["pentaamminechloridocobalt(III) chloride"], "explain": "pentaamminechloro", "tag": "직접입력-12"}, {"mode": "blank", "prompt": "영어 이름 직접 쓰기<br><span class=\"nq-f\">$[\\mathrm{AuCl_4}]^-$</span>", "answer": "tetrachloroaurate(III)", "choices": null, "accept": ["tetrachloridoaurate(III)"], "explain": "aurate", "tag": "직접입력-13"}, {"mode": "blank", "prompt": "영어 이름 직접 쓰기<br><span class=\"nq-f\">$[\\mathrm{Zn(OH)_4}]^{2-}$</span>", "answer": "tetrahydroxozincate(II)", "choices": null, "accept": ["tetrahydroxidozincate(II)"], "explain": "zincate", "tag": "직접입력-14"}, {"mode": "blank", "prompt": "영어 이름 직접 쓰기<br><span class=\"nq-f\">$\\mathrm{Fe(CO)_5}$</span>", "answer": "pentacarbonyliron(0)", "choices": null, "accept": [], "explain": "Fe(0)", "tag": "직접입력-15"}, {"mode": "blank", "prompt": "영어 이름 직접 쓰기<br><span class=\"nq-f\">$[\\mathrm{Rh(NH_3)_4Cl_2}]\\mathrm{Cl}$</span>", "answer": "tetraamminedichlororhodium(III) chloride", "choices": null, "accept": ["tetraamminedichloridorhodium(III) chloride"], "explain": "Rh(III)", "tag": "직접입력-16"}, {"mode": "blank", "prompt": "영어 이름 직접 쓰기<br><span class=\"nq-f\">$\\mathrm{Na_2[MoOCl_4]}$</span>", "answer": "sodium tetrachlorooxomolybdate(IV)", "choices": null, "accept": ["sodium tetrachloridooxidomolybdate(IV)", "sodium tetrachlorooxomolybdate(IV)"], "explain": "chloro < oxo · molybdate", "tag": "직접입력-17"}, {"mode": "blank", "prompt": "영어 이름 직접 쓰기<br><span class=\"nq-f\">$\\mathrm{K_3[Fe(CN)_6]}$</span>", "answer": "potassium hexacyanoferrate(III)", "choices": null, "accept": ["potassium hexacyanidoferrate(III)"], "explain": "Fe(III)", "tag": "직접입력-18"}, {"mode": "ate", "prompt": "착음이온일 때 금속 어미?<br><strong>Fe (착음이온일 때)</strong>", "answer": "ferrate", "choices": null, "accept": ["ferrate"], "explain": "ironate 아님!", "tag": "어미-1"}, {"mode": "ate", "prompt": "착음이온일 때 금속 어미?<br><strong>Cu (착음이온일 때)</strong>", "answer": "cuprate", "choices": null, "accept": ["cuprate"], "explain": "→ cuprate", "tag": "어미-2"}, {"mode": "ate", "prompt": "착음이온일 때 금속 어미?<br><strong>Ag (착음이온일 때)</strong>", "answer": "argentate", "choices": null, "accept": ["argentate"], "explain": "→ argentate", "tag": "어미-3"}, {"mode": "ate", "prompt": "착음이온일 때 금속 어미?<br><strong>Au (착음이온일 때)</strong>", "answer": "aurate", "choices": null, "accept": ["aurate"], "explain": "→ aurate", "tag": "어미-4"}, {"mode": "ate", "prompt": "착음이온일 때 금속 어미?<br><strong>Pb (착음이온일 때)</strong>", "answer": "plumbate", "choices": null, "accept": ["plumbate"], "explain": "→ plumbate", "tag": "어미-5"}, {"mode": "ate", "prompt": "착음이온일 때 금속 어미?<br><strong>Sn (착음이온일 때)</strong>", "answer": "stannate", "choices": null, "accept": ["stannate"], "explain": "→ stannate", "tag": "어미-6"}, {"mode": "ate", "prompt": "착음이온일 때 금속 어미?<br><strong>Pt (착음이온일 때)</strong>", "answer": "platinate", "choices": null, "accept": ["platinate"], "explain": "영어 이름 + -ate", "tag": "어미-7"}, {"mode": "ate", "prompt": "착음이온일 때 금속 어미?<br><strong>Co (착음이온일 때)</strong>", "answer": "cobaltate", "choices": null, "accept": ["cobaltate"], "explain": "→ cobaltate", "tag": "어미-8"}, {"mode": "ate", "prompt": "착음이온일 때 금속 어미?<br><strong>Ni (착음이온일 때)</strong>", "answer": "nickelate", "choices": null, "accept": ["nickelate"], "explain": "→ nickelate", "tag": "어미-9"}, {"mode": "ate", "prompt": "착음이온일 때 금속 어미?<br><strong>Zn (착음이온일 때)</strong>", "answer": "zincate", "choices": null, "accept": ["zincate"], "explain": "→ zincate", "tag": "어미-10"}, {"mode": "ate", "prompt": "착음이온일 때 금속 어미?<br><strong>Cr (착음이온일 때)</strong>", "answer": "chromate", "choices": null, "accept": ["chromate"], "explain": "→ chromate", "tag": "어미-11"}, {"mode": "ate", "prompt": "착음이온일 때 금속 어미?<br><strong>Mo (착음이온일 때)</strong>", "answer": "molybdate", "choices": null, "accept": ["molybdate"], "explain": "→ molybdate", "tag": "어미-12"}, {"mode": "prefix", "prompt": "접두사 포함 표기?<br><span class=\"nq-f\">$\\mathrm{NH_3}$ 4개</span>", "answer": "tetraammine", "choices": null, "accept": ["tetraammine"], "explain": "모음 겹쳐도 aa 유지.", "tag": "접두사-1"}, {"mode": "prefix", "prompt": "접두사 포함 표기?<br><span class=\"nq-f\">$\\mathrm{Cl^-}$ 2개</span>", "answer": "dichloro", "choices": null, "accept": ["dichloro", "dichlorido"], "explain": "", "tag": "접두사-2"}, {"mode": "prefix", "prompt": "접두사 포함 표기?<br><span class=\"nq-f\">$\\mathrm{H_2O}$ 6개</span>", "answer": "hexaaqua", "choices": null, "accept": ["hexaaqua"], "explain": "aa 유지.", "tag": "접두사-3"}, {"mode": "prefix", "prompt": "접두사 포함 표기?<br><span class=\"nq-f\">$\\mathrm{en}$ 2개</span>", "answer": "bis(ethylenediamine)", "choices": null, "accept": ["bis(ethylenediamine)", "bis(ethylenediamine)"], "explain": "복잡 → bis", "tag": "접두사-4"}, {"mode": "prefix", "prompt": "접두사 포함 표기?<br><span class=\"nq-f\">$\\mathrm{en}$ 3개</span>", "answer": "tris(ethylenediamine)", "choices": null, "accept": ["tris(ethylenediamine)"], "explain": "tris", "tag": "접두사-5"}, {"mode": "prefix", "prompt": "접두사 포함 표기?<br><span class=\"nq-f\">$\\mathrm{CN^-}$ 6개</span>", "answer": "hexacyano", "choices": null, "accept": ["hexacyano", "hexacyanido"], "explain": "", "tag": "접두사-6"}, {"mode": "prefix", "prompt": "접두사 포함 표기?<br><span class=\"nq-f\">$\\mathrm{CO}$ 5개</span>", "answer": "pentacarbonyl", "choices": null, "accept": ["pentacarbonyl"], "explain": "", "tag": "접두사-7"}, {"mode": "prefix", "prompt": "접두사 포함 표기?<br><span class=\"nq-f\">바깥 $\\mathrm{Cl_2}$ (counterion)</span>", "answer": "chloride (접두사 없음)", "choices": null, "accept": ["chloride", "chloride (접두사 없음)", "chloride (no prefix)"], "explain": "counterion에는 di- 절대 금지!", "tag": "접두사-8"}, {"mode": "prefix", "prompt": "접두사 포함 표기?<br><span class=\"nq-f\">바깥 $\\mathrm{K_2}$ (counterion)</span>", "answer": "potassium (접두사 없음)", "choices": null, "accept": ["potassium", "potassium (접두사 없음)", "potassium (no prefix)"], "explain": "dipotassium 아님.", "tag": "접두사-9"}, {"mode": "prefix", "prompt": "접두사 포함 표기?<br><span class=\"nq-f\">$\\mathrm{bipy}$ 3개</span>", "answer": "tris(bipyridine)", "choices": null, "accept": ["tris(bipyridine)", "tris(2,2'-bipyridine)"], "explain": "복잡 → tris", "tag": "접두사-10"}];

  function norm(s) {
    return String(s || "")
      .toLowerCase()
      .replace(/[\u2013\u2014]/g, "-")
      .replace(/\s+/g, " ")
      .replace(/[.]/g, "")
      .trim()
      .replace(/\bchlorido\b/g, "chloro")
      .replace(/\bfluorido\b/g, "fluoro")
      .replace(/\bbromido\b/g, "bromo")
      .replace(/\biodido\b/g, "iodo")
      .replace(/\bcyanido\b/g, "cyano")
      .replace(/\bhydroxido\b/g, "hydroxo")
      .replace(/\boxido\b/g, "oxo")
      .replace(/\bsulphate\b/g, "sulfate")
      .replace(/\bion\b/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  function isCorrect(q, given) {
    const g = norm(given);
    if (!g) return false;
    const pool = [q.answer].concat(q.accept || []).map(norm);
    return pool.some((a) => a === g);
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function texToHtml(tex) {
    if (!window.katex) return String(tex || "");
    const clean = String(tex || "").replace(/^\$|\$/g, "").trim();
    try {
      return katex.renderToString(clean, { throwOnError: false, displayMode: false });
    } catch (_) {
      return String(tex || "");
    }
  }

  function renderMath(root) {
    if (!window.katex) return;
    root.querySelectorAll(".nq-f").forEach((el) => {
      el.innerHTML = texToHtml(el.textContent || "");
    });
  }

  function choiceHtml(raw) {
    const s = String(raw);
    if (s.includes("$") || s.includes("\\mathrm") || s.includes("^")) {
      return texToHtml(s);
    }
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function el(tag, cls, html) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }

  function boot() {
    const root = document.getElementById("nom-drill");
    if (!root) return;

    let mode = "all";
    let deck = [];
    let idx = 0;
    let score = { ok: 0, bad: 0 };
    let locked = false;

    const ui = {
      modes: root.querySelector("[data-modes]"),
      meta: root.querySelector("[data-meta]"),
      prompt: root.querySelector("[data-prompt]"),
      choices: root.querySelector("[data-choices]"),
      inputWrap: root.querySelector("[data-input-wrap]"),
      input: root.querySelector("[data-input]"),
      feedback: root.querySelector("[data-feedback]"),
      btnCheck: root.querySelector("[data-check]"),
      btnNext: root.querySelector("[data-next]"),
      btnReveal: root.querySelector("[data-reveal]"),
      btnShuffle: root.querySelector("[data-shuffle]"),
      progress: root.querySelector("[data-progress]"),
    };

    MODES.forEach((m) => {
      const b = el("button", "nom-chip" + (m.id === mode ? " is-on" : ""), m.label);
      b.type = "button";
      b.dataset.mode = m.id;
      b.addEventListener("click", () => {
        mode = m.id;
        ui.modes.querySelectorAll(".nom-chip").forEach((c) => c.classList.toggle("is-on", c.dataset.mode === mode));
        rebuild();
      });
      ui.modes.appendChild(b);
    });

    function rebuild() {
      const src = mode === "all" ? BANK : BANK.filter((q) => q.mode === mode);
      deck = shuffle(src);
      idx = 0;
      score = { ok: 0, bad: 0 };
      locked = false;
      show();
    }

    function updateMeta() {
      const total = deck.length;
      const cur = total ? idx + 1 : 0;
      ui.meta.textContent = `${cur} / ${total} · 맞음 ${score.ok} · 틀림 ${score.bad}`;
      ui.progress.style.width = total ? `${(cur / total) * 100}%` : "0%";
    }

    function clearAnswerArea() {
      ui.choices.innerHTML = "";
      ui.feedback.innerHTML = "";
      ui.feedback.className = "nom-feedback";
      ui.input.value = "";
      locked = false;
    }

    function show() {
      clearAnswerArea();
      updateMeta();
      if (!deck.length) {
        ui.prompt.innerHTML = "이 모드에 문제가 없습니다.";
        ui.inputWrap.hidden = true;
        return;
      }
      if (idx >= deck.length) {
        ui.prompt.innerHTML = `<strong>세트 완료!</strong> 맞음 ${score.ok} / 틀림 ${score.bad}. 다시 섞거나 다른 모드로 전환하세요.`;
        ui.inputWrap.hidden = true;
        ui.choices.innerHTML = "";
        return;
      }
      const q = deck[idx];
      ui.prompt.innerHTML = `<span class="nom-tag">${q.tag || q.mode}</span>${q.prompt}`;
      renderMath(ui.prompt);

      const hasChoices = q.choices && q.choices.length;
      ui.inputWrap.hidden = !!hasChoices;
      ui.btnCheck.hidden = !!hasChoices;

      if (hasChoices) {
        const opts = shuffle(q.choices);
        opts.forEach((c) => {
          const b = el("button", "nom-choice", choiceHtml(c));
          b.type = "button";
          b.dataset.value = c;
          b.addEventListener("click", () => pick(c, b));
          ui.choices.appendChild(b);
        });
      } else {
        ui.input.focus();
      }
    }

    function finish(ok, given) {
      if (locked) return;
      locked = true;
      const q = deck[idx];
      if (ok) score.ok += 1;
      else score.bad += 1;
      updateMeta();
      const ansHtml = choiceHtml(q.answer);
      ui.feedback.className = "nom-feedback " + (ok ? "is-ok" : "is-bad");
      ui.feedback.innerHTML = ok
        ? `<strong>정답</strong> · ${ansHtml}${q.explain ? `<br>${q.explain}` : ""}`
        : `<strong>오답</strong> · 입력: <code>${escapeHtml(given || "(없음)")}</code><br>정답: <strong>${ansHtml}</strong>${q.explain ? `<br>${q.explain}` : ""}`;
      ui.choices.querySelectorAll(".nom-choice").forEach((b) => {
        const val = b.dataset.value || b.textContent;
        const correct = isCorrect(q, val);
        if (correct) b.classList.add("is-right");
        if (val === given && !ok) b.classList.add("is-wrong");
        b.disabled = true;
      });
    }

    function pick(choice, btn) {
      const q = deck[idx];
      const ok = isCorrect(q, choice);
      finish(ok, choice);
      if (btn) btn.classList.add(ok ? "is-right" : "is-wrong");
    }

    function escapeHtml(s) {
      return String(s)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
    }

    ui.btnCheck.addEventListener("click", () => {
      const q = deck[idx];
      if (!q || locked) return;
      const given = ui.input.value;
      finish(isCorrect(q, given), given);
    });
    ui.input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        ui.btnCheck.click();
      }
    });
    ui.btnReveal.addEventListener("click", () => {
      const q = deck[idx];
      if (!q || locked) return;
      finish(false, "(보기)");
    });
    ui.btnNext.addEventListener("click", () => {
      if (idx < deck.length) idx += 1;
      show();
    });
    ui.btnShuffle.addEventListener("click", rebuild);

    rebuild();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
