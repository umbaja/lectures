import type { Course, Module, SupplementaryMaterial } from "../course";

/**
 * AGRI-TOUR MOOC — "Agritourism applied in the Pacific: Applied Green Deal
 * and Farm to Fork" (Erasmus+ CBHE Strand 1, WP3).
 *
 * Structure (8 modules; each has its learning units followed by the proficiency test as the last lesson —
 * usually 5 units + test, or 6 units + test where the partner delivered six) and per-module
 * requirements come from the project's Application Form and the D3.2
 * Practical Guidelines for Preparing Educational Materials: each module
 * needs an intro (~100-150 words), 6 core learning-unit scripts, at least
 * 4 supplementary materials spanning at least 3 different formats, a
 * 10-item proficiency test (4 alternatives, pass ≥ 7/10) and a reference
 * list. Modules 1–7 are final (D3.2 content accepted by the module-owner
 * partners). Module 8 follows NUV's draft document of Dec 2026; that document
 * has no proficiency test, so m8-q1…q10 were written from its text and, like
 * the corrections made to the draft, await NUV's validation.
 *
 * Note: M2's owner is UCSC (Università Cattolica del Sacro Cuore, also
 * abbreviated "UNICATT" in the D3.2 guidelines table), confirmed by the
 * project team. An earlier version wrongly listed it as UNISG.
 */

function noteMaterial(
  id: string,
  type: SupplementaryMaterial["type"],
  title: string,
  note: string,
): SupplementaryMaterial {
  return { id, type, title, note };
}

/** The same four reflection prompts close every D3.2 Module 4 worksheet. */
const WORKSHEET_REFLECTION_QUESTIONS = [
  "Reflection — what is the strongest part of your idea?",
  "Reflection — what would be difficult for a real farmer?",
  "Reflection — how could the activity be simplified?",
  "Reflection — how does the idea connect precision agriculture with agritourism?",
];

function worksheetMaterial(id: string, title: string, fields: string[]): SupplementaryMaterial {
  return {
    id,
    type: "worksheet",
    title,
    note: "Real, fillable worksheet — D3.2 Module 4 Worksheets",
    worksheetFields: [...fields, ...WORKSHEET_REFLECTION_QUESTIONS],
  };
}

/** D3.2 Module 4 Scripts & Annexes, Section 2 — reused for both the glossary list and the matching game. */
const MODULE4_GLOSSARY: Array<{ term: string; definition: string }> = [
  { term: "Precision agriculture", definition: "Use of observation, data and technology to support better farm decisions. In the module, the focus is on practical, affordable and locally relevant use on micro-farms." },
  { term: "Micro-farm", definition: "A small farm with limited land, labour and financial resources, often closely connected with local customers, visitors and community life." },
  { term: "Farm monitoring", definition: "The regular observation or measurement of conditions on a farm, such as soil moisture, weather, crop condition or production activities." },
  { term: "Farm data", definition: "Information collected from observations, sensors, weather stations, digital records, maps or other farm-management tools and used to support decisions." },
  { term: "Data-driven decision-making", definition: "Making a farm-management decision on the basis of relevant observations and data instead of relying only on routine or assumptions." },
  { term: "Decision cycle", definition: "A five-step process used in the module: Measure, Understand, Act, Evaluate and Communicate." },
  { term: "Soil moisture sensor", definition: "A tool that helps farmers understand whether water is available in the soil and whether irrigation may be needed." },
  { term: "Weather station", definition: "A device or set of sensors that records local weather conditions such as temperature, rainfall, wind, humidity or solar radiation." },
  { term: "Soil and water management", definition: "Farm practices aimed at monitoring and managing soil and water resources efficiently, including decisions about when and how much to irrigate." },
  { term: "Smart irrigation", definition: "Irrigation supported by observation, sensors, rainfall information, schedules or timers so that water is used only when and where it is needed." },
  { term: "Digital farm diary", definition: "A simple digital record of planting, irrigation, fertilisation, pests, harvest, quality, weather and visitor feedback." },
  { term: "Drone imagery", definition: "Images or video taken from above to observe the farm, identify visible patterns and support communication or promotion." },
  { term: "QR code", definition: "A scannable code that connects a physical product or farm location with digital information, for example product origin, production methods or the farm story." },
  { term: "Smart agritourism", definition: "Agritourism that uses real farming practices and simple technologies as learning points for visitors." },
  { term: "Authenticity", definition: "The quality of keeping the farmer, land, product, culture and human story at the centre, while using technology only as support." },
  { term: "Climate resilience", definition: "The capacity of a farm to respond and adapt to conditions such as drought, heat, irregular rainfall and changing pest pressures." },
  { term: "Sustainability", definition: "In this module, the responsible management of resources and farming practices that can reduce water use, protect soil, improve input efficiency, reduce losses and strengthen resilience." },
];

/** D3.2 Module 1 Scripts & Annexes, Glossary of terms — reused for the glossary list and the matching game. */
const MODULE1_GLOSSARY: Array<{ term: string; definition: string }> = [
  { term: "Agritourism", definition: "A tourism activity connected with a farm or agricultural setting; discussed within multifunctional farming." },
  { term: "Multifunctional farming", definition: "Farming that combines production with additional services such as accommodation, food service, education, recreation or social activities." },
  { term: "Eco-gastronomy", definition: "A practical connection between food, territory, sustainability, local production and visitor experience." },
  { term: "Educational marketing", definition: "Communication that helps customers understand the value and characteristics of a product through useful learning." },
  { term: "Cognitive bias", definition: "A systematic tendency in decision-making associated with the use of mental shortcuts." },
  { term: "Limited rationality", definition: "The idea that decisions are made under limits of attention, working memory, information and calculation." },
  { term: "Reward circuit", definition: "Neural systems involved in pleasure, motivation and preference." },
  { term: "Framing", definition: "Presenting equivalent or similar information in different ways that can alter evaluation or choice." },
  { term: "Expectation", definition: "A prior belief about a product or experience that can influence attention and evaluation." },
  { term: "Sensory cue", definition: "A feature such as taste, smell, texture, appearance, sound or context that contributes to perception." },
  { term: "Geographical origin", definition: "The place associated with the production or identity of a food product." },
  { term: "Sustainable consumption", definition: "Food choice and use connected with local production, responsible resource use and reduced waste." },
];

function worksheetMaterialM1(id: string, title: string, fields: string[]): SupplementaryMaterial {
  return {
    id,
    type: "worksheet",
    title,
    note: "Real, fillable worksheet — D3.2 Module 1 Scripts & Annexes",
    worksheetFields: fields,
  };
}

/** D3.2 Module 3 Scripts & Annexes, Glossary of terms — reused for the glossary list and the matching game. */
const MODULE3_GLOSSARY: Array<{ term: string; definition: string }> = [
  { term: "Agritourism 2.0", definition: "A presentation concept that connects agriculture, tourism and experience/education so that visitors move from only watching to actively doing, learning and sharing." },
  { term: "Authentic experience", definition: "A visitor experience rooted in real local products, people, knowledge, traditions and everyday rural life." },
  { term: "Kastom", definition: "The term used in the presentation for local customary knowledge, stories, practices and cultural traditions that can form part of an agritourism experience." },
  { term: "Product – Culture – People", definition: "The three-pillar framework used in the presentation: a local product, the cultural story around it and the people who host and interpret the experience." },
  { term: "Value-added product", definition: "A farm or local product that gains additional value through processing, presentation, experience, branding or direct sale." },
  { term: "Living museum", definition: "A rural heritage concept where buildings, collections, activities and people are used to interpret culture as a living visitor experience." },
  { term: "Social hub", definition: "A small community place where local people and visitors can meet, exchange information and connect with regional products or services." },
  { term: "Digital footprint", definition: "The visible online presence of a place or business through maps, reviews, social media and tourism platforms." },
  { term: "Pocket marketing", definition: "The presentation term for low-barrier marketing through mobile-first channels such as social media, reviews and online discovery platforms." },
  { term: "Nambawan Experience Challenge", definition: "The workshop format in the presentation that asks learners to design a memorable island experience around a hook, a hands-on action, a Kastom element and a takeaway." },
];

function worksheetMaterialM3(id: string, title: string, fields: string[]): SupplementaryMaterial {
  return {
    id,
    type: "worksheet",
    title,
    note: "Real, fillable worksheet — D3.2 Module 3 Worksheets",
    worksheetFields: fields,
  };
}

/** Glossary from the FNU D3.2 Module 6 scripts & annexes (Women's Empowerment and Leadership in Fiji). */
const MODULE6_GLOSSARY: Array<{ term: string; definition: string }> = [
  { term: "Agritourism", definition: "Combining agricultural production with visitor experiences, including farm tours, traditional cooking, food demonstrations and tasting activities" },
  { term: "Biodiversity conservation", definition: "Protecting, managing and restoring the variety of life on Earth - from genes and species to entire ecosystems—in order to prevent extinction, keep natural systems healthy, and ensure resources can be used sustainably" },
  { term: "Blue-Green Entrepreneurship", definition: "Sustainable businesses using marine, coastal and terrestrial resources, including aquaculture, agroforestry and ecotourism" },
  { term: "Climate change adaptation", definition: "The process of changing our human or natural systems to real time or forecasted climate change effects so as to reduce associated harm or extract beneficial opportunities" },
  { term: "Climate Smart Agriculture (CSA)", definition: "An integrated approach to managing croplands, livestock, forests, and fisheries to simultaneously boost food security and combat climate change" },
  { term: "Climate resilience", definition: "The ability of communities, economies, ecosystems and infrastructure to prepare for, withstand, adapt to, and recover from climate impacts while maintaining essential functions" },
  { term: "Community-Based Tourism (CBT)", definition: "Locally owned or managed tourism businesses that generate community benefits while respecting cultural and environmental heritage" },
  { term: "Digital literacy", definition: "The ability to safely, effectively and responsibly access, understand, evaluate, communicate and create information using digital technologies" },
  { term: "Digital storytelling", definition: "The practice of crafting and sharing narratives online using digital media—such as text, audio, video, and interactive elements—to inform, engage, or persuade an audience" },
  { term: "Entrepreneurship", definition: "The process of identifying market opportunities, mobilising financial, natural and human resources, and developing viable businesses that create economic and social value" },
  { term: "Environmental sustainability", definition: "Responsibly managing natural resources and ecosystems to meet today's human needs without compromising future generations" },
  { term: "Financial literacy", definition: "The combination of financial awareness, practical skills, and self-assurance required to manage resources and make informed economic decisions both for now and for the long term" },
  { term: "Food systems", definition: "The complete network of people, resources, activities, and policies that move food from production to consumption and disposal, shaped by the surrounding economic, social, and natural environments" },
  { term: "Food Value-Adding", definition: "Transforming agricultural and marine products into higher-value goods through processing, packaging, preservation and branding" },
  { term: "Gender Equality", definition: "The state in which people of all genders have equal rights, responsibilities, opportunities and access to resources" },
  { term: "Gender Equity", definition: "Fair treatment of people based on specific needs, barriers and circumstances to achieve fair and equal outcomes across all genders" },
  { term: "Indigenous knowledge", definition: "The intergenerational knowledge, skills, innovations, practices and worldviews developed by Indigenous Peoples through their interactions with their natural and social environments" },
  { term: "Intersectionality", definition: "A framework explaining how overlapping social identities - such as race, gender, and class - combine to create unique experiences of discrimination or privilege" },
  { term: "Kerekere", definition: "An iTaukei concept that translates to ‘please’ and/or ‘request’ and is a polite way of asking. It is based on the fact that in the village no one has everything, resources are communally owned and blood ties allow relatives to ask and receive resources" },
  { term: "Livelihood diversification", definition: "The process of diversifying activities, skills, assets and social networks to meet basic needs, improve living standards and manage risks" },
  { term: "Natural capital", definition: "The world’s natural resources, including soil, water, air, geology and living organisms, that provide essential ecosystem services for human well-being and economic activity" },
  { term: "Quality of life", definition: "A broad, multidimensional measure of an individual's overall satisfaction, comfort, and general well-being" },
  { term: "Social capital", definition: "The value and support gained through social networks, relationships and shared community norms, built on trust, cooperation and reciprocity" },
  { term: "Solesolevaki", definition: "ITaukei concept of communal contribution of resources toward one project, irrespective of whether the contributor benefits from it or not. It is rooted in kinship relations with the understanding that your participation will be reciprocated" },
  { term: "Sustainable livelihoods", definition: "The capabilities, assets and activities needed to earn a living, withstand and recover from shocks, and maintain or enhance resources for future generations without depleting the natural resource base" },
  { term: "Value-Chain", definition: "The series of value-adding steps - from production and processing to marketing, delivery and support - that an enterprise uses to bring a product or service to customers" },
  { term: "Value-Chain Integration", definition: "Connecting farmers, fishers and food processors with hotels, restaurants and tourism operators to strengthen market access" },
  { term: "Vanua", definition: "While it literally means land, it is a deeply interconnected concept encompassing the communal ownership and dynamic bonds between people, culture, land and spirit – past, present and future" },
  { term: "Women’s agency", definition: "Women’s ability to make independent choices and exercise control over their lives and circumstances" },
  { term: "Women's empowerment", definition: "The process of strengthening women's agency, rights, capabilities, economic independence and participation in decision-making" },
  { term: "Women’s entrepreneurship", definition: "The process by which women establish, manage and operate businesses, taking financial risks to generate income, drive innovation and create employment" },
  { term: "Wellbeing", definition: "How a person feels and functions daily across emotional, mental, physical, and social areas" },
];

/** Glossary from the final NUS D3.2 "Samoan Food Culture" scripts & annexes (pronunciation in brackets). */
const MODULE5_GLOSSARY: Array<{ term: string; definition: string }> = [
  { term: "Fa'a Samoa (Fah-ah Sah-moh-ah)", definition: "The Samoan way of life" },
  { term: "Aiga (Eye-ngah)", definition: "Extended family" },
  { term: "Matai (MAH-tie)", definition: "Chief or titleholder who represents and leads a family" },
  { term: "Nu'u (NOO-oo)", definition: "Village" },
  { term: "Fono (FOH-noh)", definition: "Village council" },
  { term: "Lotu (LOH-too)", definition: "Church or worship" },
  { term: "Tulafale (too-lah-FAH-leh)", definition: "Orator chief, who often speaks for a chief or host at formal events" },
  { term: "Fa'aaloalo (fah-ah-loh-AH-loh)", definition: "Respect" },
  { term: "Alofa (ah-LOH-fah)", definition: "Love, care, compassion" },
  { term: "Tautua (tow-TOO-ah)", definition: "Service to family, village and church" },
  { term: "To'ona'i (toh-oh-NAH-ee)", definition: "The Sunday feast after church" },
  { term: "Umu (OO-moo)", definition: "Traditional earth oven using heated stones and leaves" },
  { term: "Talo (TAH-loh)", definition: "Taro" },
  { term: "Ta'amu (tah-AH-moo)", definition: "Giant taro" },
  { term: "Ulu (OO-loo)", definition: "Breadfruit" },
  { term: "Fa'i (FAH-ee)", definition: "Banana" },
  { term: "Ufi (OO-fee)", definition: "Yam" },
  { term: "Niu (NEE-oo)", definition: "Coconut" },
  { term: "Lu'au (loo-AH-oo)", definition: "Young taro leaves" },
  { term: "Palusami (pah-loo-SAH-mee)", definition: "Taro leaves baked with coconut cream" },
  { term: "Oka (OH-kah)", definition: "Raw fish marinated in citrus juice, with coconut cream" },
  { term: "Koko Samoa (KOH-koh sah-moh-AH)", definition: "Samoan cocoa drink made from roasted local cocoa" },
  { term: "Panipopo (pah-nee-POH-poh)", definition: "Sweet bread rolls baked in coconut cream" },
  { term: "Pisupo (pee-soo-POH)", definition: "Tinned corned beef" },
  { term: "Palolo (pah-LOH-loh)", definition: "Marine worm that rises once a year and is eaten as a delicacy" },
  { term: "'Ava (AH-vah)", definition: "Kava; the ceremonial drink served in order of rank" },
  { term: "'Ie toga (EE-eh TOH-ngah)", definition: "Fine mats exchanged at important family events" },
  { term: "Fa'alavelave (fah-ah-lah-veh-LAH-veh)", definition: "Family event or obligation involving the exchange of food, fine mats and money" },
  { term: "Fa'ato'aga (fah-ah-toh-AH-ngah)", definition: "Plantation" },
  { term: "Malaga (mah-LAH-ngah)", definition: "Journey or visiting party" },
  { term: "Sa (SAH)", definition: "Evening prayer time observed in villages" },
  { term: "Umete (oo-MEH-the)", definition: "Wooden bowl" },
  { term: "Alia (ah-LEE-ah)", definition: "Large double-hulled canoe" },
  { term: "Pasifika Whole of Life", definition: "A holistic cultural framework emphasising balance, respect and community" },
  { term: "Agritourism", definition: "Tourism focused on farming, food and cultural experiences" },
  { term: "Benefit-sharing", definition: "Agreed distribution of income, credit and decisions with the community" },
  { term: "Climate change", definition: "Long-term changes in the Earth's climate that affect people, plants, animals, and the environment" },
  { term: "Climate-smart", definition: "Farming and using resources in ways that prepare for climate change, protect the environment, and support future food production" },
  { term: "Commensality", definition: "Eating together as a social act" },
  { term: "Cultural appropriation", definition: "Using a culture's elements without credit, consent or fair benefit" },
  { term: "Farm-to-table", definition: "A short, transparent chain from producer to plate" },
  { term: "Farm to Fork", definition: "EU strategy for fairer, healthier and more sustainable food systems" },
  { term: "Foodways", definition: "Practices around growing, preparing, sharing and remembering food" },
  { term: "Gastronomy tourism", definition: "Tourism in which the experience is linked to food and related activities" },
  { term: "Intangible cultural heritage", definition: "Living knowledge, skills and practices passed between generations" },
  { term: "Leakage", definition: "Income that leaves the local economy" },
  { term: "Non-communicable disease (NCD)", definition: "Long-term diseases that are not passed between people, such as type 2 diabetes and heart disease" },
  { term: "Nutrition transition", definition: "Shift from traditional diets to diets with many processed foods" },
  { term: "Sense of place (terroir)", definition: "The link between a food's qualities and its environment and tradition" },
  { term: "Staged authenticity", definition: "A performance that looks like everyday life but is arranged for visitors" },
  { term: "Staple foods", definition: "Main foods that provide energy and nutrients, such as taro, breadfruit and seafood" },
  { term: "Sustainability", definition: "Taking care of our resources today so they will still be available tomorrow" },
  { term: "Value added", definition: "Turning a basic product into a more valuable product that can earn more income" },
  { term: "Value chain", definition: "The steps that turn a crop or catch into a product, and the people involved" },
];

function worksheetMaterialM5(id: string, title: string, fields: string[]): SupplementaryMaterial {
  return {
    id,
    type: "worksheet",
    title,
    note: "Real, fillable worksheet — NUS D3.2 \"Samoan Food Culture\", Practical worksheets and learner activities",
    worksheetFields: fields,
  };
}

/** Key terms from the UCSC Module 2 annex ("Key terminology & EU regulatory framework"). */
const MODULE2_GLOSSARY: Array<{ term: string; definition: string }> = [
  { term: "FIC Regulation (EU) No 1169/2011", definition: "The foundational EU act governing food labelling, legibility, allergens, origin declarations and consumer protection" },
  { term: "Regulation (EC) No 1924/2006", definition: "Harmonises nutrition and health claims such as \"low fat\" or \"rich in vitamin C\"; claims need scientific substantiation evaluated by EFSA" },
  { term: "Farm to Fork Strategy", definition: "A European Green Deal programme accelerating the transition to fair, healthy and environmentally friendly food systems" },
  { term: "Brussels Effect", definition: "EU standards becoming de facto global standards because multinationals harmonise products to keep access to the EU market" },
  { term: "Information asymmetry", definition: "An imbalance where producers know a product's composition, origin and safety, while consumers have limited access to this data" },
  { term: "QUID", definition: "Quantitative Ingredients Declaration: the percentage of an ingredient must be stated if it is named, highlighted visually or characterises the food" },
  { term: "Traceability", definition: "\"One step back, one step forward\": identifying the immediate supplier of an ingredient and the immediate business customer of the product" },
  { term: "\"Use by\" date", definition: "A safety deadline for perishable products; eating food after it risks foodborne illness" },
  { term: "\"Best before\" date", definition: "A quality indicator; food remains safe after it but may lose flavour, crispness or colour" },
  { term: "Greenwashing", definition: "Marketing with vague, unsubstantiated or self-invented environmental claims or symbols without verified third-party criteria" },
  { term: "PDO", definition: "Protected Designation of Origin: every production step takes place in the defined region" },
  { term: "PGI", definition: "Protected Geographical Indication: at least one production, processing or preparation stage takes place in the defined area" },
  { term: "TSG", definition: "Traditional Speciality Guaranteed: protects a traditional recipe or method, not a place" },
];

/** Glossary from the USP Module 7 package (revised edition). */
const MODULE7_GLOSSARY: Array<{ term: string; definition: string }> = [
  { term: "Micro-agritourism", definition: "Small-scale, low-impact visitor experiences connected to active family or village farming, food production, agricultural knowledge or rural life." },
  { term: "Micro-enterprise", definition: "A small, locally operated activity, often using existing resources and limited infrastructure." },
  { term: "Subsistence-plus model", definition: "A model in which household food production and cultural obligations remain primary while limited visitor activity adds supplementary cash income." },
  { term: "Community-led development", definition: "Development in which local people set priorities, decide what is shared and influence the distribution of benefits and responsibilities." },
  { term: "Customary land tenure", definition: "Land governance based on customary, collective or ancestral rights and decision-making rather than purely individual commercial ownership." },
  { term: "Fa'a Samoa", definition: "The Samoan cultural and social framework referenced in the USP module as relevant to community obligations and governance." },
  { term: "Vanua", definition: "A Pacific/Fijian concept referenced by USP in relation to land, community, identity and collective governance." },
  { term: "Kerekere", definition: "A reciprocity practice referenced in the USP module when discussing collective obligations." },
  { term: "Food sovereignty", definition: "The capacity of communities to protect and prioritise their own food production, food needs and food-related decision-making." },
  { term: "Agrobiodiversity", definition: "The diversity of crops, varieties, farming systems and associated biological resources used in agriculture." },
  { term: "Landrace", definition: "A locally adapted crop variety maintained through long-term cultivation and community practice." },
  { term: "Agroforestry", definition: "A land-use system that intentionally combines trees with crops and/or livestock." },
  { term: "Value addition", definition: "Processing, presenting or transforming a farm product so that it gains additional economic or visitor value." },
  { term: "Cultural interpretation", definition: "Explaining the meaning of local farming, food, craft or ecological practices to visitors in a respectful and context-aware way." },
  { term: "Tapu/Tabu boundary", definition: "A sacred, private or otherwise restricted area or body of knowledge that should not be opened to visitors without appropriate authority and consent." },
  { term: "Off-grid hospitality", definition: "Visitor services designed to function with limited or no conventional electricity, piped water, sewerage or other municipal infrastructure." },
  { term: "Standard Operating Procedure (SOP)", definition: "A written step-by-step procedure for managing a recurring operational or safety situation." },
  { term: "Biosecurity", definition: "Measures that reduce the introduction or spread of pests, diseases, invasive species and other biological threats." },
  { term: "Biosecurity checkpoint", definition: "A controlled entry point where footwear or equipment can be cleaned or otherwise managed to reduce biological risk." },
  { term: "Climate-smart agriculture", definition: "Farm practices that support adaptation and resilience to climate variability while protecting productive resources." },
  { term: "Carrying capacity", definition: "The level of visitor activity a place can accommodate without unacceptable harm to community life, ecosystems or operations." },
  { term: "Benefit-sharing", definition: "A transparent approach to distributing tourism-related economic benefits among those who contribute land, labour, products, services or community resources." },
  { term: "Village Development Fund", definition: "A community-benefit mechanism used in the USP example for directing an agreed share of tourism revenue toward shared priorities." },
  { term: "Value-chain partnership", definition: "A working relationship with other actors, such as local suppliers, tourism operators, lodges or extension services, that helps deliver the visitor offer." },
  { term: "Opportunity cost", definition: "The value of the next-best activity forgone; in this module it includes the value of farmer time moved away from normal production." },
  { term: "Break-even point", definition: "The level of sales or guest numbers at which total revenue covers total costs." },
  { term: "Seasonality", definition: "Predictable variation in visitor arrivals, crop availability, weather or operating conditions over the year." },
  { term: "Low-bandwidth marketing", definition: "Promotion and booking methods that remain practical where internet access is slow, intermittent or expensive." },
  { term: "Feedback loop", definition: "A simple process for collecting visitor responses and using them, together with seasonal farm realities, to improve the offer." },
  { term: "Village Micro-Agritourism Concept Plan", definition: "The 10-page capstone portfolio that integrates the six unit outputs into one coherent venture concept." },
];

function worksheetMaterialM7(id: string, title: string, fields: string[]): SupplementaryMaterial {
  return {
    id,
    type: "worksheet",
    title,
    note: "Real, fillable worksheet — USP Module 7 package (revised edition), Worksheets",
    worksheetFields: fields,
  };
}

/** NUV Module 8 document, Glossary of terms — reused for the glossary list and the matching game. */
const MODULE8_GLOSSARY: Array<{ term: string; definition: string }> = [
  { term: "Traditional knowledge", definition: "Practical know-how, skills, stories and ecological practices passed down across generations within Indigenous and local communities." },
  { term: "Traditional indicator", definition: "A natural sign — such as plant flowering, animal behaviour, wind shifts or sky patterns — that communities observe over generations to forecast seasons, weather and extreme events." },
  { term: "Remote Pacific community", definition: "Rural villages and outer-island settlements across Oceania." },
  { term: "Environmental justice", definition: "Fair treatment and meaningful involvement of all people in environmental laws, regulations and policies, so that no community bears a disproportionate share of environmental hazards." },
  { term: "Environmental challenge", definition: "An issue or threat that degrades the natural environment, disrupts ecosystems, or harms human health and livelihoods." },
  { term: "Climate change adaptation", definition: "Adjusting ecological, social or economic systems to reduce harm and build resilience against current and projected climate impacts." },
  { term: "Climate change mitigation", definition: "Human action to cut greenhouse gas emissions or boost carbon sinks so that global warming stays as low as possible." },
  { term: "Climate resilience", definition: "The ability of ecosystems, communities, economies and infrastructure to anticipate, absorb, adapt to and recover from climate shocks while keeping essential functions running." },
  { term: "Marine spatial planning", definition: "A public process for mapping and scheduling when and where human activities happen in the ocean, to balance economic use with ecosystem health." },
  { term: "Framework", definition: "A basic conceptual structure, set of rules or organised system used to guide thinking, decision-making or building something." },
  { term: "Locally based solution", definition: "A locally led nature-based solution or ecosystem-based adaptation that uses local knowledge, forests, reefs, mangroves and watersheds to handle climate risks and build livelihoods." },
  { term: "Watershed", definition: "A region of land where all rainfall and surface runoff drain into a common outlet, such as a river, lake, wetland, aquifer or ocean." },
  { term: "Good practice", definition: "A proven, widely accepted method or standard of work that reliably produces strong results, manages risk and fits its real-world context." },
  { term: "Marine protected area", definition: "An ocean or coastal zone managed for the long-term conservation of marine life, ecosystems or cultural heritage." },
  { term: "Biodiversity", definition: "The variety of all living things on Earth — genes, species and ecosystems — and the ecological and evolutionary processes that keep them connected." },
  { term: "Sustainability", definition: "The ability to keep something going over a long period of time." },
];

function worksheetMaterialM8(id: string, title: string, fields: string[]): SupplementaryMaterial {
  return {
    id,
    type: "worksheet",
    title,
    note: "Real, fillable worksheet — NUV Module 8 document, applied learning activities and Annex A",
    worksheetFields: fields,
  };
}

const modules: Module[] = [
  {
    id: "m1",
    title: "Module 1: Neuroscience of Food (IVI)",
    owner: "IVI",
    intro:
      "Food choice is not determined by taste alone — it emerges from sensory information, reward, memory, " +
      "expectations and the social and commercial context in which food is encountered. This module, built " +
      "directly on IVI's official D3.2 scripts for Module 1, applies these principles to agritourism, " +
      "eco-gastronomy and sustainable food choices across six units: eco-gastronomy and sustainable food " +
      "systems; food, community and wellbeing; local food and educational marketing; food choice and cognitive " +
      "bias; sensory experience and food labels; and behaviour-change design. Six real case studies (a cheese " +
      "maker, a bread-reuse workshop, a territory-led restaurant, a wild-fermentation brewer and a chef) show " +
      "the same principles applied in practice.",
    lessons: [
      {
        id: "m1-l1",
        title: "1.1 Eco-gastronomy, agritourism and sustainable food systems",
        content: `<h3>Learning objectives</h3>
<ul>
<li>Explain the relationship between agriculture, tourism and eco-gastronomy.</li>
<li>Describe how local production can become part of a visitor experience.</li>
<li>Identify the four food-system areas highlighted in the lecture: production, processing/distribution, consumption, and food-loss/waste prevention.</li>
<li>Recognise practical agritourism activities that connect local food with education and sustainability.</li>
</ul>
<h3>Introduction to unit</h3>
<p>Food choices are shaped not only by individual preferences but also by the systems in which food is produced, communicated and experienced. This unit introduces eco-gastronomy as a practical framework linking agriculture, tourism, local food, health, culture and environmental sustainability. Students will examine how farm-to-fork approaches, local sourcing, food-waste prevention and direct contact with producers can influence both the value of food and the visitor experience. Particular attention is given to agritourism as a setting in which food can become an educational experience rather than a simple product. The unit also introduces a systemic perspective: individual choices are affected by communities, businesses, policies and wider food environments. By connecting these levels, students will begin to understand why sustainable food behaviour depends on more than information alone and why local food experiences can become tools for learning, cultural preservation and responsible tourism.</p>
<h3>Eco-gastronomy as a bridge between agriculture and tourism</h3>
<p>The starting point is the relationship between the producer, the territory, the food product and the visitor. An agritourism experience can therefore combine farming, hospitality, food service, learning and recreation. The lecture repeatedly stresses that local ingredients are not simply inputs for a meal. They are part of the identity of a place and can become the basis of an educational experience. The Foggia example is used to make this idea concrete. The lecture describes a territory with agricultural production, coastal areas, mountains, lakes and local products such as tomatoes and olive oil. The teaching point is transferable: every territory should identify what is genuinely local, seasonal and distinctive, rather than copying a generic tourism offer. In remote or island contexts, the available biodiversity, fishing traditions, local crops and community knowledge can become the content of the visitor experience.</p>
<h3>From farm to fork as a practical framework</h3>
<p>The lecture situates agritourism inside wider strategies for sustainable food systems. It refers to the European Farm to Fork approach and compares it with farm-to-table language used in the Pacific context. The important educational idea is the chain from production to consumption. Sustainability is not treated as a single action at the end of the chain. It can be considered at each step.</p>
<table><thead><tr><th>Food-system area</th><th>Meaning in the lecture</th><th>Possible agritourism application</th></tr></thead><tbody><tr><td>Sustainable production</td><td>How food is grown, harvested or produced.</td><td>Farm visits, seasonal harvesting, local crop interpretation.</td></tr><tr><td>Processing and distribution</td><td>How products are transformed, packaged and sold.</td><td>Olive-oil processing demonstrations, bread workshops, direct sales.</td></tr><tr><td>Sustainable consumption</td><td>How visitors choose and use food.</td><td>Tastings, explanations of ingredients, menus based on local products.</td></tr><tr><td>Food-loss and waste prevention</td><td>How unused food or by-products can be reduced or reused.</td><td>Workshops on traditional reuse, such as recipes using older bread.</td></tr></tbody></table>
<div class="micro-quiz-slot" data-micro-quiz-id="m1-l1-mq1"></div>
<h3>The educational function of agritourism</h3>
<p>A recurring principle in the scripts is that an agritourism business can educate while it provides a service. The visitor may learn while walking through a farm, tasting food, observing processing, eating in a restaurant or participating in a recreational activity. Education does not need to be separated into a formal classroom session. The experience itself can carry knowledge.</p>
<p>This approach can extend the value of a visit. A traveller who learns how a product is made, why a local ingredient is used, or how a traditional technique works can take away more than a pleasant memory. The lecture refers to both physical souvenirs, such as a bottle of olive oil, and intangible souvenirs, such as knowledge that can be used after the trip.</p>
<h3>Practical examples from the lectures</h3>
<p><strong>Wild-herb and ethnobotany activities: </strong>participants can be guided by a qualified expert to recognise local edible plants and understand how they have been used. The educational focus is on local knowledge, seasonality and responsible use.</p>
<p><strong>Bread and baking workshops:</strong> traditional bread and focaccia are presented as examples of products that connect agricultural ingredients, processing skills and local identity.</p>
<p><strong>Farm-to-table or farm-to-fork cooking: </strong>visitors can collect or observe ingredients at the source and then see how they are transformed into a dish.</p>
<p><strong>Fishing and coastal food experiences: </strong>the lecture proposes links between tourism, hospitality and fisheries, especially where fishing traditions form part of the local economy and culture.</p>
<p><strong>Food-waste learning: </strong>traditional reuse of older bread is used as an example of how an agritourism activity can teach practical waste prevention.</p>
<h3>Sustainability needs rules, skills, and communication</h3>
<p>The lecture also emphasises that sustainability claims should not be vague. It discusses the need for rules and verification when businesses describe products as local, green or sustainable. For students, the practical lesson is that sustainability communication should be connected to identifiable practices: origin of ingredients, seasonality, production methods, transport, waste prevention, and the role of the producer. A convincing agritourism offer therefore combines what the business does with what it can explain and demonstrate.</p>
<h3>Application to island and remote contexts</h3>
<p>The lecture repeatedly invites adaptation rather than copying. A Pacific island, rural community or remote region may have different products, regulations and visitor expectations from Italy. The transferable method is to start from the local system: identify producers, foods, traditions, landscapes and skills; then design activities that make these visible and understandable to visitors. The objective is to use the same logic as the European product to valorise what is locally meaningful.</p>
<h3>Neuroscience link: sensory cues, value, and the food environment</h3>
<p>Eco-gastronomy is a question of how the visitor perceives and values the food once it is presented. Sight, smell, taste and texture provide strong food-related signals, while external information such as origin, labels, price and presentation can influence valuation. A local ingredient therefore enters the visitor experience through both sensory qualities and contextual meaning.</p>
<p>This is particularly relevant to agritourism because the production environment provides contextual information that a supermarket or standard restaurant may not provide. The visitor can see the field, orchard, dairy, fishing area or processing space before tasting the product. That sequence can change what the visitor attends to. A tomato tasted after seeing the crop and hearing about seasonality is not encountered in the same informational context as an anonymous tomato on a plate. The sensory product may be similar, but the experience includes additional cues about place, production and meaning.</p>
<p>For educational design, the objective should be to connect these cues transparently. The guide can first invite direct observation, then add information about origin or production, and finally ask the visitor to compare their impressions. This makes the experience interactive and demonstrates that food valuation is constructed from several sources of information.</p>
<h3>Applied learning activity: build a local eco-gastronomy pathway</h3>
<p>Choose one real territory and design a short pathway that links production, processing, consumption and waste prevention. Begin by identifying one local product and its season. Name the producer or type of producer, the place where the visitor can observe production, and the stage where the product changes form. Then design one tasting or practical action. The activity should show how the same product moves through the food system rather than presenting disconnected attractions.</p>
<p>Next, identify one sustainability message that can be demonstrated. It may concern seasonality, local sourcing, reuse of food, reduced packaging or another practice that is visible in the experience. Avoid using broad labels such as 'green' unless you can explain what the term refers to in the activity. Add one local person or community actor whose knowledge strengthens the experience.</p>
<p>Finally, write the visitor journey in three moments. Before the visit, state what information creates realistic expectations. During the visit, state what the visitor sees, does and learns. After the visit, state what the visitor takes away, such as a product, recipe, short guide or repeatable practice. Review the design and remove any element that does not contribute to the learning objective.</p>
<p>This activity can be completed individually or in a group. The final output should fit on one page and should include a simple map or sequence. The goal is to practise the logic of eco-gastronomy using a local context rather than copying a specific example from the lecture</p>
<h3>Unit completion check</h3>
<h4>Key takeaways</h4>
<ul>
<li>Eco-gastronomy links food, territory, tourism and learning.</li>
<li>Local products can become both food and educational content.</li>
<li>Visitors can learn during ordinary tourism activities, not only in formal lessons.</li>
<li>Sustainable production, processing, consumption and waste prevention can all be built into an agritourism experience.</li>
<li>Transfer to another region requires adaptation to local products, culture and regulations.</li>
</ul>
<h4>Self-check</h4>
<ul>
<li>I can explain the main concept of this unit in my own words.</li>
<li>I can apply the concept to one local or island agritourism example.</li>
<li>I can distinguish observable practice from promotional claim.</li>
<li>I can identify one practical improvement to a food or visitor experience.</li>
</ul>
<h4>Reflection questions</h4>
<ul>
<li>Which local ingredient in your region could become the focus of an agritourism activity?</li>
<li>Where in the food chain could visitors learn something that is usually invisible to them?</li>
<li>How could a waste-reduction practice be turned into a practical visitor activity?</li>
<li>Write a 150–200 words response applying the unit to one real or hypothetical agritourism or local-food setting.</li>
</ul>
<details class="self-study">
<summary>Additional self-study notes</summary>
<h4>Identifying the territorial food system</h4>
<p>A practical way to apply eco-gastronomy is to begin with a territorial inventory. The lecture repeatedly uses Foggia as an example because the territory contains agricultural production, fisheries, different landscapes and recognisable ingredients. The same method can be transferred to another region. Students can list crops, fisheries, food-processing skills, traditional recipes, seasonal products, natural resources and visitor activities that already exist. The purpose is to understand what the territory can genuinely offer before designing a tourism product. This reduces the risk of creating an experience that is attractive in theory but disconnected from local production. The inventory should distinguish between resources that are continuously available and resources that depend on season. Seasonality is not presented in the lecture as a weakness. It can become part of the educational value of the experience. A workshop based on mushrooms, seafood, wild herbs, fruit or a harvest can change during the year and therefore encourage repeat visits. It can also help students understand that sustainable gastronomy is connected with biological and agricultural cycles rather than with permanent availability of every ingredient.</p>
<p>The territorial inventory can also identify people, not only products. A botanist, baker, farmer, fisher, chef, food artisan or producer can become part of the learning experience. In this way, eco-gastronomy is built through a network of local competencies. The visitor receives a more complete picture of the food system because production, knowledge and culture are represented by people who practise them.</p>
<h4>From product to experience</h4>
<p>A local product becomes a tourism experience when the visitor can observe, understand or participate in part of its story. The lectures provide several examples. Olive oil can be connected with harvesting, processing and tasting. Bread can be connected with grain, dough, baking and traditional recipes. Wild herbs can be connected with identification, responsible collection and culinary preparation. Fishing can be connected with local practices, coastal landscapes and hospitality. The educational design should make visible at least three elements: origin, transformation and use. Origin answers where the product comes from. Transformation shows what happens between the raw material and the final food. Use explains how the product is eaten, prepared, stored or combined with other ingredients. These three elements create a simple learning sequence that can be used in many contexts.</p>
<p>An operator can then decide how active the visitor should be. Some experiences are observational, for example a guided visit to a production area. Others are participatory, for example a cooking or bread-making workshop. A stronger learning design often combines both: first observe a real process, then practise one element, and finally reflect through a tasting or discussion. This is consistent with the lecture's emphasis on practical learning rather than passive information.</p>
<h4>Local food and the visitor journey</h4>
<p>The lecture does not treat the tourism experience as a single moment. The visitor may first encounter the agritourism business online, then arrive at the site, participate in activities, purchase food and later remember or reuse what was learned. Eco-gastronomy can therefore be planned across a visitor journey. Before arrival, communication can introduce the territory, season and local products. During the visit, the business can make the production environment visible and give visitors opportunities to ask questions. At the table, menus and staff explanations can connect dishes with ingredients and producers. At departure, a product, recipe or short guide can extend the learning. This sequence transforms a meal into a broader educational pathway.</p>
<p>For remote or island contexts, the visitor journey may also include transport and accessibility. The lecture notes that remoteness can be an obstacle, but uniqueness can compensate for it when the experience is strongly linked to place. This is an important planning principle. A destination that is difficult to reach should not attempt to compete only on convenience. It can emphasise authenticity, landscape, local knowledge and a food experience that cannot be reproduced elsewhere.</p>
<h4>Food waste as educational content</h4>
<p>Food-loss and waste prevention appears in the lecture as both an internal management issue and an educational opportunity. A small producer or agritourism business may have more direct control over quantities than a large hospitality operation, but waste can still occur. The business can therefore review purchasing, storage, menu planning and use of leftovers. At the same time, traditional practices for reusing food can become part of the visitor programme. The example of older bread is useful because it shows how a product that has lost its original texture can still be transformed. The educational value is not limited to saving money. It communicates an attitude towards resources. Traditional recipes often developed because communities needed to use food carefully. In a modern tourism setting, these practices can be reinterpreted without romanticising poverty. The message can focus on creativity, respect for food and practical waste reduction.</p>
<p>A good activity could ask participants to compare a standard recipe with a reuse recipe, identify which ingredients would otherwise be discarded, and discuss how similar practices could be applied at home. This creates a direct link between heritage and contemporary sustainability.</p>
<h4>Sustainability communication</h4>
<p>The lectures repeatedly warn that terms such as green, sustainable or healthy can become vague when they are not connected with evidence or clear practices. For a learning unit on eco-gastronomy, this creates an important distinction between a claim and a demonstration. A claim says that a product is sustainable. A demonstration shows the local origin, production practice, reduced transport, seasonal use, waste-prevention method or other concrete feature that supports the statement. Students should therefore practise translating broad claims into observable information. Instead of writing 'our menu is sustainable', an operator can explain that the menu changes with the harvest, that a named percentage of ingredients is sourced from local producers if such data are verified, or that a specific by-product is reused. If exact evidence is not available, the communication should remain descriptive and avoid unsupported numerical claims.</p>
<p>This principle is especially important in educational marketing because learners may later repeat the information. Clear and verifiable communication protects both the visitor and the credibility of the business.</p>
<h4>Practical planning template</h4>
<p>To design an eco-gastronomy learning experience, begin with a specific place and product. Define the visitor group and the main reason the product matters locally. Then identify one production stage that can be observed, one practical action the visitor can perform, and one sensory experience that makes the product memorable. Add one sustainability message and one cultural or community message. Finally, decide what the visitor will take away. A simple example might be a local olive-oil experience. The origin stage is the olive grove; the transformation stage is milling or an explanation of milling; the practical element is guided tasting; the sustainability message concerns seasonality or local sourcing; the cultural message concerns the role of olive production in the territory; the take-away may be a small product or a tasting guide. The same structure can be adapted to fish, fruit, root crops, bread, herbs or another local product.</p>
<p>The design should remain proportionate. A short visit does not need to cover the entire food system. It should instead give a coherent experience in which the visitor can understand one local product more deeply.</p>
</details>
`,
        video: {
          youtubeId: "C_xXZOio-E0",
          checkpoints: [
            {
              id: "m1-l1-cp1",
              atSeconds: 710,
              rewindToSeconds: 602,
              question: {
                id: "m1-l1-cp1-q",
                question: "According to this video, who guides the ethnobotany (wild-herb recognition) workshop example from Foggia?",
                options: [
                  "A qualified botanist",
                  "A professional chef only, with no botanist involved",
                  "A random tourist guide",
                  "A government food-safety inspector",
                ],
                correctIndex: 0,
              },
            },
          ],
        },
        aiSummaryPrompt:
          "Answer: which local ingredient in your region could become the focus of an agritourism activity, " +
          "and where in the food chain (production, processing, consumption, or waste prevention) could " +
          "visitors learn something that is usually invisible to them? Write 150–200 words applying the unit " +
          "to one real or hypothetical agritourism or local-food setting.",
        microQuizzes: [
          {
            id: "m1-l1-mq1",
            question: "According to this unit, which four areas make up the eco-gastronomy food-system framework used in the lecture?",
            options: [
              "Sustainable production, processing & distribution, consumption, and food-loss & waste prevention",
              "Only farming and retail",
              "Marketing, finance, logistics and HR",
              "Only consumption and waste",
            ],
            correctIndex: 0,
          },
        ],
      },
      {
        id: "m1-l2",
        title: "1.2 Food, community and wellbeing: a systemic perspective",
        content: `<h3>Learning objectives</h3>
<ul>
<li>Describe the Roseto example as it is used in the lecture.</li>
<li>Explain why the lecture moves from individual food choices to a systemic perspective.</li>
<li>Identify individual, community, economic and policy influences on food and tourism behaviour.</li>
<li>Apply a systemic map to an agritourism or local-food context.</li>
</ul>
<h3>Introduction to unit</h3>
<p>Eating is a social as well as a biological activity. Food choices can be influenced by the behaviour, expectations and norms of other people, and research on social modelling shows that individuals often use other people's eating behaviour as a guide for what and how much they consume (Cruwys et al., 2015). This unit moves beyond an exclusively individual view of food and examines how relationships, communities and environments contribute to food-related behaviour and well-being. The Roseto case is used as a historical example to introduce the relationship between social cohesion, community context and health. In the lectures, the case is used to illustrate the importance of considering social conditions alongside dietary and medical factors. Students will then explore a broader systemic model in which individual choices are embedded within families, communities, businesses and public policies. Agritourism is considered as one possible setting where food, social interaction, culture, nature and recreational activity intersect.</p>
<h3>Why is food behaviour more than nutrition</h3>
<p>The second eco-gastronomy lecture introduces a case about the community of Roseto, Pennsylvania. The lecture uses the case to illustrate a broader point: health and food-related behaviour cannot always be understood by looking only at individual diet. Social relationships, work, community life and the wider environment may also shape well-being. In the teaching narrative, this becomes a reason to think about agritourism as a social experience rather than only as accommodation and food consumption.</p>
<h3>The Roseto teaching case</h3>
<p>The lecture describes a community formed by migrants from Roseto Valfortore in southern Italy. It presents historical observations of unusually low cardiovascular disease in the community and explains that researchers considered several possible explanations, including diet, occupation, physical activity and alcohol consumption. The lecture then highlights social cohesion and family or community support as the distinctive element used to interpret the observations. For this module, the importance of the case is not to treat one historical community as a universal model. Its role in the lecture is conceptual. It illustrates how a food or health experience is embedded in social life. Eating takes place with other people, within families, communities and cultural expectations. A meal can therefore carry social meaning as well as nutritional content.</p>
<div class="micro-quiz-slot" data-micro-quiz-id="m1-l2-mq1"></div>
<h3>From person to system</h3>
<p>The lecture proposes a systemic perspective. The person makes choices, but those choices take place inside a community. The community may support, discourage or normalise particular behaviours. Local policy and economic conditions can make some choices easier or harder. National and international trends can also affect what food is available, how it is priced, and which tourism or farming models are financially viable.</p>
<table><thead><tr><th>Level</th><th>Questions to ask</th><th>Agritourism example</th></tr></thead><tbody><tr><td>Individual</td><td>What does the visitor know, value and prefer?</td><td>Taste preferences, prior knowledge, motivation to learn.</td></tr><tr><td>Community</td><td>What norms and relationships influence behaviour?</td><td>Shared meals, local hosts, family traditions, community events.</td></tr><tr><td>Local economy and policy</td><td>What makes sustainable action easier or harder?</td><td>Support for local producers, incentives, rules, infrastructure.</td></tr><tr><td>Wider system</td><td>Which national or global forces shape choices?</td><td>Food prices, tourism trends, supply chains, sustainability standards.</td></tr></tbody></table>
<h3>Agritourism as a social and educational space</h3>
<p>The lessons frame agritourism as a place where several dimensions meet: food, outdoor activity, contact with nature, local culture and social interaction. Because the visitor spends time in a production environment, the business can show how food is produced and can also create conditions for conversation, shared meals and contact with local people. This gives agritourism a different educational potential from a standard retail transaction. A visitor buying a food product in a shop may see only a package. In an agritourism setting, the same product can be connected with the field, producer, preparation, history and tasting. The lecture treats this combination as a way to make food meaning more visible. The social setting matters because people learn not only from written information but also from observation, participation and interaction.</p>
<h3>Well-being, nature, and experience</h3>
<p>The lecture links agritourism with well-being by referring to fresh air, nature-based activities, food quality and social experiences. In the logic of the script, the visitor is not simply purchasing a room or meal. The stay can be designed as a form of self-care and learning, combining local food with outdoor or recreational activities. For a remote or island destination, this can be especially relevant because the natural environment and local community may already be central to the tourism offer.</p>
<h3>Applied learning activity: map the social system around a food experience</h3>
<p>Select one food-related visitor experience, for example a shared meal, farm visit, market tour or community cooking activity. Draw four circles labelled individual, community, business/local economy and wider system. In the individual circle, write the visitor's motivations, prior knowledge, preferences and possible barriers. In the community circle, identify families, producers, guides, cultural groups or local organisations that influence the experience.</p>
<p>In the business and local-economy circle, identify the services, prices, supply conditions, staffing needs and local partnerships required. In the wider-system circle, list regulations, transport, national tourism conditions, market trends or supply-chain issues that affect the activity. Use arrows to show where one level influences another.</p>
<p>Then choose one desired outcome, such as increased understanding of a local product or stronger participation by local producers. Ask whether the outcome can be achieved through information alone. If not, identify one change in the system, such as a partnership, menu redesign, access solution or community role.</p>
<p>The purpose of the exercise is to avoid reducing the problem to the visitor's personal choice. A strong agritourism design recognises that behaviour occurs inside a social and economic context. The final map should show at least two relationships between levels and one practical change that would strengthen the experience.</p>
<h4>Practical systemic mapping exercise</h4>
<p>Choose one local-food or agritourism experience and complete the following map.</p>
<ul>
<li>Individual: What does the visitor already know and what might motivate the visit?</li>
<li>Community: Which local people, families, producers or traditions are part of the experience?</li>
<li>Business: Which services generate value while remaining connected to the farm or local food system?</li>
<li>Policy and infrastructure: Which rules, incentives or constraints influence the activity?</li>
<li>Learning: What can the visitor understand or do differently after the experience?</li>
</ul>
<h3>Social learning, shared attention and food memory</h3>
<p>The Roseto example in the lecture is useful because it directs attention towards factors that sit outside the food itself. A visitor does not encounter a meal in isolation. The meal is embedded in relationships, expectations, memories and the physical setting. These elements can alter what the visitor notices and remembers about the experience. In agritourism, the social context can therefore be treated as part of the learning design. A shared table, contact with a producer, or a story told by a local host can connect information with a person and a place. A practical implication is that educational content should not be separated completely from the social experience. Rather than presenting a long lecture before a meal, the operator can distribute information across the visit: one short explanation in the field, one story at the table, and one reflective question at the end. This reduces information overload while keeping the learning connected with direct experience.</p>
<p>The historical Roseto literature is also a reminder to distinguish observation from causation. The classic Roseto findings generated hypotheses about social cohesion and health, but a modern educational module should not present one historical community as proof that social relationships alone determine health outcomes. For this course, the case is best used as an example of systemic thinking: individual behaviour, community structure and broader conditions can interact, so food and well-being should not be reduced to a single variable.</p>
<p>Food experiences are frequently social, and this has practical consequences for learning. A visitor may discover a product while observing another person, listening to a producer, sharing a table or comparing reactions with other participants. In these situations, attention is partly guided by the group. A host who points out an aroma, a family member who explains a tradition, or another visitor who asks a question can change which aspect of the experience becomes memorable.</p>
<p>For agritourism, this means that the social setting can be intentionally structured without becoming artificial. Small-group tastings, producer conversations and shared preparation tasks can create opportunities for learning through participation. The operator should still avoid assuming that all visitors want the same level of interaction. Social learning works best when participation is invited rather than forced.</p>
<p>Memory is also strengthened when information is connected with a distinctive context. A fact about a product may be difficult to remember on its own. The same fact can become easier to recall when it is linked with a person, a place, a smell, a dish or a story experienced during the visit. This is another reason why agritourism can function as an educational environment: knowledge is embedded in a concrete episode rather than delivered only as abstract information.</p>
<p>A useful design question is therefore: what will the visitor associate with this information later? If the answer is only a paragraph of text, the experience may be weak. If the information is connected with a tasting, a person, a landscape or a practical action, the visitor has several cues that may support recall.</p>
<h3>Unit completion check</h3>
<h4>Key takeaways</h4>
<ul>
<li>Food decisions occur inside social and economic systems.</li>
<li>Community relationships can be part of the meaning of a food experience.</li>
<li>Agritourism can combine food, nature, learning and social interaction.</li>
<li>Systemic analysis helps avoid reducing sustainable food behaviour to individual willpower alone.</li>
</ul>
<h4>Self-check</h4>
<ul>
<li>I can explain the main concept of this unit in my own words.</li>
<li>I can apply the concept to one local or island agritourism example.</li>
<li>I can distinguish observable practice from promotional claim.</li>
<li>I can identify one practical improvement to a food or visitor experience.</li>
</ul>
<h4>Reflection questions</h4>
<ul>
<li>Which community relationships would strengthen an agritourism experience in your region?</li>
<li>Which local policy or economic factor most affects sustainable food choices?</li>
<li>How could a shared meal be designed as a learning activity rather than only a service?</li>
<li>Write a 150–200 word response applying the unit to one real or hypothetical agritourism or local-food setting.</li>
</ul>
<details class="self-study">
<summary>Additional self-study notes</summary>
<h4>Why the Roseto case matters pedagogically?</h4>
<p>The Roseto story is used in the lecture as a teaching device for moving beyond a narrow view of food and health. The case begins with an apparent health pattern and then considers possible explanations. The lecture explains that diet, work, physical activity and alcohol were examined before attention moved to social cohesion. This sequence is useful because it shows how a researcher or practitioner can test multiple levels of explanation. For students, the case should not be read as proof that social cohesion alone determines health. The educational value lies in the shift of perspective. A food-related intervention may fail if it assumes that behaviour is only an individual choice. Social expectations, family habits, community support and the environment can change what people do. This is relevant in agritourism because meals are often shared and because the visitor interacts with hosts, producers and other travellers. A practical exercise is to take one behaviour, such as choosing a local seasonal dish, and ask which factors influence it at each level. The individual may need to like the taste. The group may influence what is ordered. The menu and price shape availability. Local producers determine supply. Policies and infrastructure affect whether the business can source locally. This map makes the systemic idea concrete.</p>
<h4>Social meaning at the table</h4>
<p>The lecture emphasises the table as a social setting. Food is eaten with people, often according to routines and cultural expectations. In agritourism, a shared meal can therefore be designed as part of the learning experience. The host can explain the origin of a dish, invite a producer to speak, encourage conversation about preparation, or structure the meal around seasonal courses. The educational value comes from interaction. A visitor may remember information more easily when it is connected with a story, a person or a direct experience. Social interaction can also create trust. Meeting the producer can make the origin of food more tangible than reading a label alone. However, participation should remain voluntary and appropriate to the audience. Some travellers prefer quiet or private experiences. A systemic approach does not mean forcing social interaction. It means recognising that social context is one of the variables that can influence learning and enjoyment.</p>
<h4>Community as a resource and responsibility</h4>
<p>Local communities are not simply part of the scenery for tourism. The lectures connect agritourism with local actors and with the preservation of rural culture. This implies that community participation should create value locally. Producers, guides, craftspeople and other residents can contribute knowledge and services, while the tourism activity can support demand for local products. The operator should therefore ask who benefits from the experience. If a food tour uses local stories but purchases products elsewhere, the link with the community is weak. If it pays local producers, uses local guides and explains the real production context, the relationship is stronger. This is especially relevant in remote areas where economic opportunities may be limited and where visitor spending can have visible local effects. Students can map stakeholders and identify their contribution, benefit and possible concern. This turns the abstract idea of community-based tourism into a practical planning tool.</p>
<h4>Wellbeing as a multidimensional offer</h4>
<p>The lecture connects agritourism with food, nature, outdoor activity and social experience. This can be understood as a multidimensional well-being offer. A visitor may value fresh air, walking, contact with animals or crops, quiet, local food or social connection. Different visitors will prioritise different elements. For planning purposes, the business can avoid claiming medical benefits and instead describe the actual features of the experience. For example, it can offer a guided walk, a farm breakfast, a cooking activity or time in a natural environment. These are concrete services. The visitor decides what value they have. The systemic perspective also reminds operators that well-being is affected by accessibility, affordability and inclusion. An activity that is physically demanding may exclude some visitors. A shared meal may need to consider dietary restrictions. A remote site may need clear transport information. Designing for well-being therefore includes practical conditions, not only attractive messages.</p>
<h4>Policy and economic conditions</h4>
<p>The lecture states that behaviour is influenced by economic and policy conditions. For agritourism, this includes rules defining what businesses can do, incentives for agricultural diversification, food-safety requirements, transport infrastructure and the economic viability of local sourcing. The same idea applies in the Pacific or other island contexts, although the legal details will differ. Students should separate two questions. First, what behaviour do we want to support? Second, what system makes that behaviour possible or difficult? If a business wants to serve more local food but local supply is irregular, the solution may not be consumer education alone. It may require coordination with producers or seasonal menu planning. If visitors cannot reach the site without private transport, accessibility becomes part of the system. This way of thinking prevents over-reliance on communication as the only solution. Information matters, but infrastructure, supply and regulation can be equally important.</p>
<h4>Systemic evaluation</h4>
<p>A systemic evaluation can be kept simple. After an activity, collect information at several levels. At the visitor level, ask what was learned and enjoyed. At the community level, record which local actors participated. At the business level, examine whether the activity generated value and was manageable. At the environmental level, review local sourcing or waste practices where relevant. At the policy level, note any constraints that need clarification. The purpose is not to create a complex research project for every tourism activity. It is to avoid measuring success only by visitor numbers. An agritourism activity may also aim to preserve knowledge, support producers, diversify farm income or improve understanding of sustainable food. A systemic</p>
</details>
`,
        video: {
          youtubeId: "vl6Gn6YODYw",
          checkpoints: [
            {
              id: "m1-l2-cp1",
              atSeconds: 620,
              rewindToSeconds: 522,
              question: {
                id: "m1-l2-cp1-q",
                question: "What did Dr. Stewart Wolf conclude was the real protective factor in Roseto, Pennsylvania — after ruling out diet, profession and alcohol consumption?",
                options: [
                  "Social cohesion and community support at the table",
                  "A unique local climate",
                  "Higher average income",
                  "Genetic differences between the two communities",
                ],
                correctIndex: 0,
              },
            },
            {
              id: "m1-l2-cp2",
              atSeconds: 828,
              rewindToSeconds: 711,
              question: {
                id: "m1-l2-cp2-q",
                question: "According to the systemic approach presented in this video, which levels — beyond the individual — shape food and tourism behaviour?",
                options: [
                  "Community, local economy/policy, and the wider national or global system",
                  "Only the weather and soil quality",
                  "Only government military policy",
                  "Only global stock markets",
                ],
                correctIndex: 0,
              },
            },
          ],
        },
        aiSummaryPrompt:
          "Answer: which community relationships (families, local hosts, producers, traditions) would " +
          "strengthen an agritourism experience in your region, and which local policy or economic factor most " +
          "affects sustainable food choices there? Write 150–200 words applying the unit to one real or " +
          "hypothetical agritourism or local-food setting.",
        microQuizzes: [
          {
            id: "m1-l2-mq1",
            question: "What did researchers consider and set aside before highlighting social cohesion as the distinctive factor in the Roseto case?",
            options: [
              "Diet, occupation, physical activity and alcohol consumption",
              "The exact street layout of the town",
              "Only the average age of the population",
              "Nothing — social cohesion was the only explanation ever considered",
            ],
            correctIndex: 0,
          },
        ],
      },
      {
        id: "m1-l3",
        title: "1.3 Local food, haute cuisine and educational marketing",
        content: `<h3>Learning objectives</h3>
<ul>
<li>Explain the lecture's concept of local haute cuisine.</li>
<li>Describe multifunctional farming and the role of additional agritourism services.</li>
<li>Explain educational marketing in an agritourism context.</li>
<li>Design a food experience that communicates why a local product is distinctive.</li>
</ul>
<h3>Introduction to unit</h3>
<p>The perceived value of food depends not only on its intrinsic sensory properties but also on the information and meanings associated with it. Research on food valuation shows that external information—including brands, labels, prices and other contextual cues—can contribute to the subjective value assigned to food products (Motoki &amp; Suzuki, 2020). This unit explores how these principles can be applied to local gastronomy and agritourism. It presents an alternative model of haute cuisine in which quality and distinction are built around local ingredients, biodiversity, seasonality and territorial identity rather than rarity or imported products. The unit also introduces educational marketing: communicating information that is both useful and sufficiently novel to attract attention and help visitors understand the value behind a food product or experience. Students will consider how storytelling, demonstrations, tastings and producer knowledge can transform a local product into a meaningful learning experience.</p>
<h3>Rethinking luxury through locality</h3>
<p>The haute cuisine lectures propose a specific interpretation of high-quality gastronomy. Instead of defining luxury through rare imported ingredients, the lecture argues for an experience built around sustainability, local territory and the creative use of local products. An ingredient can be ordinary in its own region but unfamiliar to a visitor. The role of the food professional is to reveal its qualities through preparation, presentation and explanation.</p>
<div class="micro-quiz-slot" data-micro-quiz-id="m1-l3-mq1"></div>
<h3>Agritourism and multifunctional farming</h3>
<p>The lecture explains Italian agritourism through the idea of multifunctional farming. Production remains the core activity, but the farm can add other functions, including meals, accommodation, educational activities, social agriculture, culture, recreation and sport. These activities diversify the offer and require skills beyond agricultural production. For students, the important distinction is between producing a high-quality product and creating a service around that product. A farmer may know how to grow olives, grain, fruit or vegetables. An agritourism operator also needs to know how to present the product, host visitors, explain production, organise a tasting, manage an activity and connect the experience with the place.</p>
<h3>Educational marketing</h3>
<p>The second haute cuisine lecture introduces educational marketing as a central horizontal skill. The objective is not only to say that a product is tasty or attractive. The operator transfers useful knowledge that helps the customer understand the value of the offer. Education can take place before, during and after the visit.</p>
<table><thead><tr><th>Moment</th><th>Educational opportunity</th><th>Example</th></tr></thead><tbody><tr><td>Before</td><td>Shape expectations with accurate information.</td><td>Website or social media explains the product, producer and local context.</td></tr><tr><td>During</td><td>Turn the experience into active learning.</td><td>Farm visit, tasting, menu explanation, practical demonstration.</td></tr><tr><td>After</td><td>Extend the experience beyond the visit.</td><td>Product souvenir, recipe, knowledge or technique the visitor can use at home.</td></tr></tbody></table>
<h3>Useful and novel information</h3>
<p>The lecture proposes a simple matrix based on usefulness and novelty. Information that is already known and not useful is unlikely to hold attention. Information that is new but irrelevant may also have little value. The strongest educational content is both new to the visitor and useful. This requires the operator to think about the audience. A technical detail may be interesting to a specialist but unnecessary for a general traveller. One practical question from the lecture is: what makes your product unique? This directs attention away from generic statements. Instead of saying only that vegetables are healthy or that a product is local, the operator should identify what is specifically distinctive about this ingredient, variety, method, landscape or tradition.</p>
<h3>Food as an educational medium</h3>
<p>The lecture uses a haute cuisine example based on Parmigiano Reggiano prepared in different ages, textures and temperatures. The pedagogical point is that the dish itself can communicate information. By experiencing the same ingredient in several forms, the customer learns through taste, texture and comparison. The lesson for agritourism is that education does not always require a long explanation. A well-designed tasting can make differences perceptible.</p>
<h3>Authenticity and communication</h3>
<p>Educational marketing is most credible when it grows from what the business actually does. The lecture repeatedly connects communication with local production, geographical identity and real practices. An agritourism operator should therefore avoid building a story that is disconnected from the farm, producer or territory. The strongest narrative is one that can be demonstrated through the visitor's direct experience.</p>
<h3>Designing an educational tasting</h3>
<ul>
<li>Choose one local product with a clear connection to the territory.</li>
<li>Identify one or two differences that a visitor can directly perceive: variety, age, preparation, texture, aroma or origin.</li>
<li>Decide what information is both useful and likely to be new for the target visitor.</li>
<li>Create a comparison or tasting sequence that makes the difference perceptible.</li>
<li>Add a short explanation linking the sensory experience to production, culture or sustainability.</li>
<li>End with one practical takeaway the visitor can remember or use later.</li>
</ul>
<h3>Applied learning activity: create an educational marketing script</h3>
<p>Choose one local product and prepare a two-minute explanation for visitors. Start with one sentence answering: why this product and not another? The answer should identify a real feature, such as a local variety, production method, seasonal characteristic, connection with the landscape or cultural use.</p>
<p>Next, select three pieces of information. At least two should be both useful and likely to be new for the target visitor. Avoid filling the script with technical facts that do not help the visitor understand or use the product. Include one sensory prompt that asks the visitor to notice something directly, such as aroma, texture, flavour or appearance.</p>
<p>Add one sentence connecting the product with the producer or territory. Then add one practical takeaway, for example how to taste, store, prepare or combine the product. Read the script aloud. If it takes more than two minutes, reduce it. Educational marketing depends on selection and clarity.</p>
<p>As a final check, underline every claim that would need a source or verification before publication. Distinguish between what the visitor can observe directly and what requires external evidence. The final result should be concise, accurate and linked to the real product rather than to generic promotional language.</p>
<h3>Neuroscience link: why context and information can change value</h3>
<p>Educational marketing is especially relevant to a neuroscience-of-food module because food value is not computed from taste alone. Research in decision neuroscience shows that the brain integrates intrinsic food characteristics with external information such as price, brand, labels and packaging. In practical terms, this means that the same ingredient can be evaluated differently depending on what the visitor knows before tasting it. This does not justify exaggeration. It supports the opposite approach: provide accurate contextual information that helps the visitor notice genuine product qualities. If a cheese has a particular ageing process, the explanation can direct attention towards texture and aroma. If an olive oil comes from a specific local variety, the guide can invite the visitor to compare sensory characteristics while explaining the production context. Information becomes educational when it increases the visitor's ability to perceive and interpret what is actually present. A useful principle is to separate three layers of communication. The first is observable: what the visitor can see, smell or taste. The second is production knowledge: how the product is made, where it comes from and who produces it. The third is interpretation: why the product matters culturally or environmentally. Keeping these layers distinct helps the operator avoid turning interpretation into unsupported fact. It also creates a clearer and more memorable educational sequence.</p>
<h4>Worked example: from generic promotion to educational marketing</h4>
<ul>
<li>Generic statement: “This is a premium local cheese.” This statement is short but does not teach the visitor what makes the cheese distinctive.</li>
<li>Educational version: “This cheese is produced locally and aged for a defined period. Before tasting, notice the firmness and aroma. After tasting, compare the flavour with a younger version and consider how ageing changes texture and intensity.”</li>
</ul>
<p>The second version gives the visitor a task, connects information with perception and creates a comparison. The same structure can be used with olive oil, bread, fruit, beer, wine, herbs or another local product. The goal is not longer communication. It is more useful communication.</p>
<h3>From storytelling to verifiable learning</h3>
<p>Storytelling is often used in food tourism, but a strong educational experience needs more than an attractive narrative. The story should help the visitor understand something that can be connected with the product, producer or territory. This means distinguishing between three types of content: direct observation, documented information and interpretation. Direct observation includes what the visitor can see or taste. Documented information includes facts about origin, production or certification. Interpretation includes cultural meaning, memories or the producer's own perspective. Keeping these categories clear makes educational marketing more credible. For example, a producer can say that a specific herb grows in the surrounding area if this can be demonstrated. The guide can explain how the herb is used in a local preparation if that practice is documented or part of the producer's experience. The visitor may then be invited to reflect on what the ingredient represents for the territory. The final reflection is valuable, but it should not be confused with an objective scientific claim.</p>
<p>This approach is especially important when neuroscience or health information is added to food communication. Statements about brain activity, nutrition or health require reliable sources and should be presented with appropriate limits. Educational marketing should increase understanding, not create a scientific appearance around claims that have not been verified.</p>
<p>A practical rule is to review every important sentence and ask: can the visitor observe this, can we document this, or is this our interpretation? The answer determines how confidently the information should be presented.</p>
<h3>Unit completion check</h3>
<h4>Key takeaways</h4>
<ul>
<li>Local ingredients can support a high-quality gastronomic experience without relying on exotic imports.</li>
<li>Multifunctional farming adds services around production.</li>
<li>Educational marketing helps visitors understand the value behind a product.</li>
<li>Useful and novel information is more likely to hold attention.</li>
<li>Sensory comparison can be an educational method in itself.</li>
</ul>
<h4>Self-check</h4>
<ul>
<li>I can explain the main concept of this unit in my own words.</li>
<li>I can apply the concept to one local or island agritourism example.</li>
<li>I can distinguish observable practice from promotional claim.</li>
<li>I can identify one practical improvement to a food or visitor experience.</li>
</ul>
<h4>Reflection questions</h4>
<ul>
<li>What local product in your region has qualities that visitors may not immediately notice?</li>
<li>What information about that product is likely to be new and useful to a traveller?</li>
<li>How could you demonstrate the difference through a tasting rather than only through words?</li>
<li>Write a 150–200 word response applying the unit to one real or hypothetical agritourism or local-food setting.</li>
</ul>
<details class="self-study">
<summary>Additional self-study notes</summary>
<h4>Locality as a quality signal</h4>
<p>The haute cuisine lecture challenges the assumption that quality must be associated with rarity or distance. A local ingredient can be distinctive because of its variety, production method, season, landscape or cultural history. For a visitor, something ordinary to residents may be completely new. The role of the operator is to make the difference perceptible. This requires precise communication. Saying 'local product' is only a starting point. A stronger explanation identifies the producer, area, variety or method and connects this information with the sensory experience. The visitor can then understand why the product belongs to that place. The same principle can support destinations that do not have internationally recognised foods. A small island or rural community can focus on ingredients that are meaningful locally even if they are not famous globally. Uniqueness is created through the connection between product, place and experience, not only through market recognition.</p>
<h4>Multifunctionality and skills</h4>
<p>Multifunctional farming creates new opportunities but also new competency requirements. Production knowledge does not automatically include hospitality, teaching, marketing or experience design. The lecture explicitly separates the competence of producing a product from the competence of valorising it. A farm that opens to visitors may therefore need skills in communication, food service, accommodation, safety, activity planning and customer care. If it offers cultural activities, historical or anthropological knowledge may be useful. If it offers sport or recreation, additional technical competencies may be necessary. The operator should identify which activities can be delivered internally and which require external specialists. This is a useful planning exercise for students because it shifts attention from ideas to implementation. A creative experience is not enough; the business must have the people, time, permissions and skills to deliver it consistently.</p>
<h4>Before, during, and after the experience</h4>
<p>Educational marketing is strongest when it follows the complete visitor journey. Before arrival, the business creates expectations. This can include an explanation of the product, location, season or activity. The information should be accurate because unrealistic expectations can reduce satisfaction. During the experience, the visitor receives direct evidence. The guide can show the farm, explain a production process, invite tasting or participation, and answer questions. This is the most important moment for connecting words with reality. After the visit, the experience can continue through a product, recipe, photograph, short guide or knowledge that can be used at home. The lecture describes this as extending the travel experience. A physical souvenir and an educational souvenir can reinforce each other. The visitor remembers not only what was bought, but what was learned.</p>
<h4>Usefulness and novelty in practice</h4>
<p>The usefulness-novelty matrix can be applied before any presentation or tour. List the facts you plan to communicate. For each fact, ask two questions: Is this likely to be new for this audience? Is it useful for understanding or using the product? If the answer is no to both, remove it. If it is useful but obvious, mention it briefly. If it is new but not useful, consider whether it adds cultural interest. Give most attention to information that is both new and useful. Audience knowledge matters. A group of culinary students may need technical details that would overwhelm a general tourist. International visitors may need basic explanations of a local ingredient that domestic visitors already know. Children may benefit from a practical activity rather than terminology. The matrix therefore supports audience adaptation. It also reduces the tendency to communicate every fact the producer knows. Educational quality depends on selection, not volume.</p>
<h4>Sensory comparison as teaching</h4>
<p>The lecture's haute cuisine examples show how one ingredient can be presented in different forms to demonstrate its potential. This is a powerful educational method because it turns an abstract explanation into a direct comparison. The same method can be simplified for agritourism. A farm could offer two varieties of the same fruit, two olive oils, two bread preparations or the same ingredient prepared fresh and preserved. The guide asks participants to identify differences before giving the explanation. This activates observation and creates curiosity. The explanation then has a clear purpose because it answers a question the visitor has just experienced. The comparison does not need to be expensive or complex. The key is that the difference relates to a learning objective. A tasting should not become a random collection of samples.</p>
<h4>Authenticity and trust</h4>
<p>Educational marketing can lose credibility if the story is stronger than the underlying product or practice. The lecture repeatedly connects good communication with real local production. This means the operator should be able to show or explain the evidence behind claims. Trust also depends on acknowledging limits. If an ingredient is partly sourced from outside the farm, this can be stated clearly. If a tradition has been adapted for visitors, the adaptation can be explained. Transparency can strengthen the educational value because students learn how modern agritourism balances heritage, business and practical constraints. A useful rule is that every key message should answer the question: what can the visitor see, taste, verify or understand that supports this statement?</p>
</details>
`,
        video: {
          youtubeId: "xBExtEmr6tY",
          checkpoints: [
            {
              id: "m1-l3-cp1",
              atSeconds: 1100,
              rewindToSeconds: 1032,
              question: {
                id: "m1-l3-cp1-q",
                question: "According to the ISMEA 2024 report cited in this video, what share of the value in Italian agriculture comes from secondary (non-production) activities like agritourism?",
                options: [
                  "About 19.6%",
                  "About 2%",
                  "About 90%",
                  "None — all value comes from production",
                ],
                correctIndex: 0,
              },
            },
            {
              id: "m1-l3-cp2",
              atSeconds: 1300,
              rewindToSeconds: 1239,
              question: {
                id: "m1-l3-cp2-q",
                question: "According to this video, approximately how many regional and national laws regulate multifunctional farming in Italy?",
                options: [
                  "116",
                  "Around 10",
                  "Exactly 1 (a single national law)",
                  "Over 1,000",
                ],
                correctIndex: 0,
              },
            },
          ],
        },
        aiSummaryPrompt:
          "Answer: what local product in your region has qualities that visitors may not immediately notice, " +
          "and what information about that product is likely to be both new and useful to a traveller? Write " +
          "150–200 words applying the unit to one real or hypothetical agritourism or local-food setting.",
        microQuizzes: [
          {
            id: "m1-l3-mq1",
            question: "According to this unit, how does the lecture redefine \"luxury\" in local haute cuisine?",
            options: [
              "Luxury is built around local ingredients, biodiversity, seasonality and territorial identity rather than rare imports",
              "Luxury only means imported, rare ingredients",
              "Luxury means the most expensive menu possible",
              "Luxury has no place in local food tourism",
            ],
            correctIndex: 0,
          },
        ],
      },
      {
        id: "m1-l4",
        title: "1.4 Food choice, limited rationality and cognitive bias",
        content: `<h3>Learning objectives</h3>
<ul>
<li>Explain limited rationality in food decision-making.</li>
<li>Define cognitive bias in the context used by the lecture.</li>
<li>Identify common drivers of food choice discussed in the lecture.</li>
<li>Analyse how price, taste and context can shape food decisions.</li>
</ul>
<h3>Introduction to unit</h3>
<p>Food decisions often have to be made quickly and in environments containing large amounts of information. Consumers may need to consider taste, price, health, convenience, origin, familiarity and many other characteristics simultaneously. Because attention, working memory and information-processing capacity are limited, people often rely on simplified decision rules and salient cues rather than analysing every option in detail. This unit introduces the behavioural concepts of limited rationality, mental shortcuts and cognitive bias and applies them to food choice. The teaching material uses these concepts to explain why consumers may simplify decisions when confronted with variables such as price, taste, nutritional value and provenance. The neuroscience of food decision-making also shows that subjective food value can incorporate multiple attributes. For example, Hare et al. (2009) found that value-related activity in the ventromedial prefrontal cortex reflected both taste and health information among participants exercising dietary self-control. Students will apply these ideas to menus, pricing, descriptions and choice architecture while considering the ethical distinction between supporting informed decisions and manipulating consumers.</p>
<h3>Food choice: a complex decision</h3>
<p>The third Eco-Gastronomy in Action lecture turns from agritourism services to decision-making. It argues that food choice appears simple but can involve many variables: price, taste, origin, safety, nutrition, environmental impact, ethics, habit and prior experience. People cannot calculate every factor at the same time. Attention, working memory and calculation are limited, so decisions are simplified.</p>
<h3>Limited rationality and cognitive shortcuts</h3>
<p>The lecture uses the work associated with Daniel Kahneman and behavioural decision research to introduce the idea that people do not always act as fully rational decision-makers. Instead, people often use mental shortcuts. These shortcuts can be useful because they make decisions faster, but they can also produce systematic errors. The lecture refers to these systematic tendencies as cognitive biases. In a food context, a consumer may rely on an immediately available signal, such as price, brand, packaging or a familiar label, rather than carefully evaluating every characteristic of the product. This does not mean that consumers are unintelligent. It means that real decisions are made under limits of time, attention and information.Im</p>
<h3>Drivers of food choice</h3>
<p>The lecture discusses survey findings presented in the course to compare factors that consumers use when deciding what to eat. It highlights cost and taste as immediate factors, followed by other considerations such as origin, food safety, nutrition, environmental impact and ethical beliefs. The teaching point is that some information is processed more easily than other information.</p>
<table><thead><tr><th>Driver</th><th>Why it can be influential</th></tr></thead><tbody><tr><td>Cost</td><td>Immediate and easy to compare.</td></tr><tr><td>Taste</td><td>Directly linked to liking and dislike.</td></tr><tr><td>Geographical origin</td><td>Can provide a simple cue about identity or expected quality.</td></tr><tr><td>Food safety</td><td>Important but may require trust in systems, labels or prior knowledge.</td></tr><tr><td>Nutrition</td><td>Often requires interpretation of information.</td></tr><tr><td>Environmental and ethical factors</td><td>May be more abstract and require additional knowledge.</td></tr></tbody></table>
<div class="micro-quiz-slot" data-micro-quiz-id="m1-l4-mq1"></div>
<h3>Framing and expectations</h3>
<p>The lecture gives examples in which the same or similar product is evaluated differently depending on the context in which it is presented. These examples are used to demonstrate framing. Information about price, brand, wording or atmosphere can create expectations before tasting. Those expectations can then influence attention and evaluation.</p>
<p>For an agritourism operator, this has two implications. First, presentation matters. Second, presentation should be used responsibly. The purpose of the educational approach is not to manipulate visitors into accepting poor quality. It is to create a context that helps them notice real qualities that might otherwise remain invisible.</p>
<h3>Brand and context examples</h3>
<p>The lecture discusses examples involving branded soft drinks, wine pricing, music and different descriptions of the same food. The common teaching point is that perception is not generated by taste alone. People interpret sensory information through expectations, memory and context. A product can therefore be experienced differently when the surrounding information changes.</p>
<h3>Implications for sustainable food</h3>
<p>Immediate rewards such as low price and strong taste can compete with more abstract goals such as sustainability, nutrition or environmental impact. If sustainable choices require more knowledge or effort, the operator may need to make their value easier to understand. Educational marketing, clear labels, demonstrations and tasting activities can reduce the information gap.</p>
<h3>Ethical application</h3>
<ul>
<li>Use context to clarify genuine product qualities, not to disguise weaknesses.</li>
<li>Explain what a label or origin statement means instead of assuming visitors understand it.</li>
<li>Reduce unnecessary complexity when communicating safety, sustainability or nutrition.</li>
<li>Give visitors opportunities to compare products or preparation methods directly.</li>
<li>Separate evidence-based information from promotional claims.</li>
</ul>
<h3>Applied learning activity: identify decision shortcuts in a menu</h3>
<p>Take a real or hypothetical menu containing at least six items. For each item, note the most visible decision cue: price, familiar name, brand, geographical origin, health wording, sustainability wording, image, placement or another cue. Then ask which cue a visitor is likely to process first and which information requires more effort.</p>
<p>Choose two items and rewrite their descriptions without changing the underlying product. For one version, emphasise origin. For another, emphasise taste or preparation. Compare how the wording changes the expected experience. This demonstrates framing without changing the food itself.</p>
<p>Next, identify one item for which sustainability or nutritional information is difficult to understand. Rewrite the information in clearer language without making a stronger claim than the evidence supports. The objective is not to persuade at any cost. It is to reduce the cognitive effort needed to understand the option.</p>
<p>Conclude by writing a short paragraph explaining which mental shortcut is most likely to influence visitors in this menu and how an agritourism operator could respond responsibly. The exercise should show that choice architecture can support informed decisions while preserving the visitor's freedom to choose.</p>
<h3>Evidence based and neurosciences link</h3>
<h4>Food valuation in the brain</h4>
<p>Food choice can be understood as a valuation process in which different attributes are combined into an overall subjective value. Taste is one attribute, but it is not the only one. Health information, price, familiarity, origin, brand and previous experience can also enter the decision. Neuroimaging research has repeatedly implicated the ventromedial prefrontal cortex in value computations, while other regions contribute information related to attention, memory, reward and cognitive control. For this module, the important point is not to memorise brain regions. The important point is that food value is constructed. A visitor may therefore value the same product differently after receiving new information or after attention is directed towards a different attribute. This is relevant for agritourism because local origin, traditional production and sustainability often require explanation before they can influence choice.</p>
<h4>Attention as a decision variable</h4>
<p>Attention changes which information is available during a choice. A classic food-choice study by Hare, Malmaud and Rangel showed that directing participants' attention towards health attributes increased the influence of health information on valuation and was associated with healthier choices. The result does not mean that a short cue will permanently change eating behaviour. It demonstrates that the attributes people attend to can alter the decision process at that moment. An agritourism operator can use this insight educationally. If the objective is to help visitors notice seasonality, the guide can direct attention to what is currently available and why. If the objective is to explain local origin, the menu or tasting card can name the producer or location. If the objective is waste prevention, the activity can make the reuse practice visible rather than leaving it hidden in the kitchen. In each case, the intervention changes attention before it attempts to change behaviour.</p>
<h4>Expectations, price and experienced pleasantness</h4>
<p>Expectations can influence sensory evaluation. Plassmann and colleagues used wine tasting to show that price information changed reported pleasantness and activity in a brain region associated with experienced value, even when the underlying wine was experimentally controlled. This is useful for understanding why price, reputation and presentation can affect a visitor before the product is evaluated on sensory grounds alone. The ethical implication is important. A business should not use expectation effects to disguise poor quality. Instead, it can use accurate information to prepare the visitor for genuine features that might otherwise be overlooked. If an unfamiliar local product has a complex production process or a distinctive flavour, explaining that context may help the visitor interpret what is being tasted.</p>
<h4>A practical bias-audit for food communication</h4>
<p>Before publishing a menu, tasting card or social-media post, review the communication using four questions. First, which cue is most visually prominent: price, image, origin, health claim, sustainability claim or brand? Second, does that cue correspond to the learning objective? Third, could the wording create an expectation that the actual product cannot meet? Fourth, is any important information hidden because the communication focuses too strongly on one positive frame? This audit helps students use behavioural science without turning it into manipulation. The purpose is to make relevant information easier to notice while preserving accurate choice.</p>
<h3>Unit completion check</h3>
<h4>Key takeaways</h4>
<ul>
<li>Food decisions are made under limits of attention, memory and information.</li>
<li>Mental shortcuts can shape choices.</li>
<li>Price, taste, brand, wording and context can influence perception.</li>
<li>Sustainable food communication is stronger when complex information is made understandable.</li>
<li>Responsible design helps visitors notice real qualities rather than simply increasing persuasion.</li>
</ul>
<h4>Self-check</h4>
<ul>
<li>I can explain the main concept of this unit in my own words.</li>
<li>I can apply the concept to one local or island agritourism example.</li>
<li>I can distinguish observable practice from promotional claim.</li>
<li>I can identify one practical improvement to a food or visitor experience.</li>
</ul>
<h4>Reflection questions</h4>
<ul>
<li>Which cue do customers in your context use first: price, taste, origin, brand or something else?</li>
<li>Which sustainability information is currently too complex for visitors?</li>
<li>How could you simplify the information without making it misleading?</li>
<li>Write a 150–200 word response applying the unit to one real or hypothetical agritourism or local-food setting.</li>
</ul>
<details class="self-study">
<summary>Additional self-study notes</summary>
<h4>Why food decisions require simplification</h4>
<p>A supermarket shelf, restaurant menu or tourism tasting may contain many options and many types of information. In theory, a consumer could compare price, ingredients, origin, nutrition, environmental impact, ethics, brand and taste expectations for every option. In practice, this would require too much time and attention. The lecture uses this problem to introduce limited rationality. Simplification can take several forms. A consumer may choose the familiar brand, the cheapest product, the item with the most attractive description, or the product associated with a trusted origin. These shortcuts are not always wrong. They are efficient ways to make a decision. The problem arises when the shortcut does not correspond to the quality or value the consumer actually wants. For agritourism, the implication is that visitors should not be overloaded with competing messages. If the operator wants origin or sustainability to matter, these features must be visible and understandable at the moment of choice.</p>
<h4>Immediate vs. delayed value</h4>
<p>The lecture contrasts immediate factors such as taste and cost with more abstract or delayed factors such as long-term nutrition or environmental impact. Immediate consequences are easy to process. A price is visible now. A flavour is experienced now. Environmental effects may be distant, distributed or difficult to calculate. This difference helps explain why information alone may not change behaviour. A sustainable option can be understood intellectually and still lose to a cheaper or more immediately appealing alternative. Behaviour-change design can therefore connect the sustainable choice with immediate value. A local product can be made enjoyable, attractive and easy to choose while its broader meaning is also explained. The lesson is to avoid presenting sustainability only as sacrifice. Agritourism can make sustainable food tangible through flavour, place, story and participation.</p>
<h4>Framing examples</h4>
<p>Framing occurs when equivalent information is presented in a different way and produces a different reaction. The lecture gives the example of describing the same composition as '75% light' or '25% fat'. The numerical information is equivalent, but the positive or negative wording changes the emphasis. For students, framing can be identified in menus and promotional material. 'Seasonal vegetables from the farm' highlights origin and season. 'Limited menu' highlights restriction. Both may describe the same operational reality. The choice of wording directs attention. Ethical communication requires that framing remain truthful. Positive wording should not conceal relevant information. The purpose in this module is to understand how presentation changes perception so that communication can be designed clearly and responsibly.</p>
<h4>Price as information</h4>
<p>Price is both a cost and a signal. The lecture discusses examples in which people form expectations about quality from a stated price. In tourism, a high price may suggest exclusivity or craftsmanship, while a low price may suggest simplicity or value. These expectations can influence the experience before the product is tried. Operators should therefore think about how price is explained. If a local product costs more because of small-scale production, manual work or seasonality, educational marketing can make those cost drivers visible. Without explanation, the visitor may compare only the final price. This does not mean that every high price is justified. It means that value perception includes context. Transparent explanation helps the visitor judge whether the offer fits their priorities.</p>
<h4>Brand, reputation and prior knowledge</h4>
<p>Brand and reputation are shortcuts that reduce uncertainty. A visitor who recognises a famous brand may approach it with strong expectations. A small local producer often has the opposite problem: the visitor has no prior knowledge. Agritourism can compensate by replacing distant brand reputation with direct experience. Meeting the producer, seeing production and tasting the product can create trust quickly. The farm itself becomes part of the brand. This is one reason the lecture emphasises educational experiences: they allow unknown products to communicate their value directly. For remote destinations, this can be particularly important. The product may not have wide distribution or advertising, but the visitor experience can create a strong memory and word-of-mouth effect.</p>
<h4>Designing choice architecture</h4>
<p>Choice architecture is the practical arrangement of options and information around a decision. In an agritourism setting, this can include the order of items on a tasting board, the way a menu identifies local products, the visibility of a seasonal option or the sequence in which information is presented. A responsible design makes desirable information easier to notice without removing choice. For example, a menu can clearly mark which dish uses farm-produced ingredients and explain the seasonal reason for availability. A tasting can start with the most local product and then compare it with another style. A shop can place educational cards next to products. The objective is not to force a decision. It is to reduce the effort needed to understand the option the business wants to explain.</p>
</details>
`,
        video: {
          youtubeId: "5vL3Ef8jjZE",
          checkpoints: [
            {
              id: "m1-l4-cp1",
              atSeconds: 130,
              rewindToSeconds: 99,
              question: {
                id: "m1-l4-cp1-q",
                question: "According to this video, is informed decision-making about food automatically free of limits?",
                options: [
                  "No — even when consumers are well informed, human decision-making still has many limits",
                  "Yes, once informed, decisions become fully rational",
                  "Information has no relationship to decision quality at all",
                  "Only uninformed consumers have limited rationality",
                ],
                correctIndex: 0,
              },
            },
            {
              id: "m1-l4-cp2",
              atSeconds: 740,
              rewindToSeconds: 590,
              question: {
                id: "m1-l4-cp2-q",
                question: "According to the Eurobarometer data presented in this video, which factor ranks third among EU citizens' food-decision drivers, right after cost and taste?",
                options: [
                  "Geographical origin",
                  "Environmental impact",
                  "Ethics and beliefs",
                  "Nutritional factors",
                ],
                correctIndex: 0,
              },
            },
          ],
        },
        aiSummaryPrompt:
          "Answer: which cue do customers in your context use first when deciding what to eat (price, taste, " +
          "origin, brand, or something else), and which sustainability information is currently too complex " +
          "for visitors to understand? Write 150–200 words applying the unit to one real or hypothetical " +
          "agritourism or local-food setting.",
        microQuizzes: [
          {
            id: "m1-l4-mq1",
            question: "According to this unit, which two factors does the lecture describe as the most immediate and easy-to-process drivers of food choice?",
            options: [
              "Cost and taste",
              "Environmental impact and ethics",
              "Nutrition and geographical origin",
              "Food safety and ethics",
            ],
            correctIndex: 0,
          },
        ],
      },
      {
        id: "m1-l5",
        title: "1.5 Sensory experience, reward, expectations and food labels",
        content: `<h3>Learning objectives</h3>
<ul>
<li>Describe the role of reward and sensory cues in the lecture's model of food choice.</li>
<li>Explain how expectations can alter food evaluation.</li>
<li>Identify ways labels, words, images and atmosphere can direct attention.</li>
<li>Design a sensory activity that supports learning rather than distraction.</li>
</ul>
<h3>Introduction to unit</h3>
<p>Eating is fundamentally multisensory. Flavour perception results from the integration of sensory information rather than from taste alone, with smell, vision, somatosensory information and other cues contributing to the overall experience of food (Spence, 2015). Food evaluation is also influenced by information that appears before consumption. Brands, prices, labels, packaging and other external signals can modify subjective food valuation and engage brain systems involved in value and reward processing (Motoki &amp; Suzuki, 2020). One particularly relevant example comes from Plassmann et al. (2008), who found that presenting wine with a higher stated price increased reported pleasantness and activity in the medial orbitofrontal cortex even though the price information had been experimentally manipulated. This unit therefore examines how sensation, reward, expectation, memory and contextual information interact during food experiences. Students will apply these principles to food tastings, restaurant menus, sustainability labels and agritourism experiences, while avoiding overly simplistic claims that a single brain region determines food choice.</p>
<h3>Sensory experience and the reward system</h3>
<p>The lecture introduces the reward circuit as a way to discuss why some foods and food-related cues attract attention and motivate behaviour. It connects eating with pleasure and with neural processes involved in preference and motivation. The teaching purpose is practical: agritourism operators need to understand that food is experienced through more than abstract information. Taste, smell, texture, appearance, expectation and context all contribute.</p>
<h3>Immediate sensory cues</h3>
<p>The lecture contrasts highly palatable, energy-dense foods with less immediately rewarding foods such as bitter herbs. The key point is that sustainable or traditional foods do not automatically become attractive simply because they are local or healthy. Visitors may need an experience that helps them discover flavour, preparation methods and meaning.</p>
<h3>Expectations before tasting</h3>
<p>Expectations can be created by price information, brand, descriptions, prior reputation, visual presentation and the surrounding environment. The lecture uses wine examples to show that the same sensory stimulus may be judged differently when expectations change. For educational design, this means that the introduction to a tasting is part of the tasting.</p>
<h3>Music, atmosphere and attention</h3>
<p>The lecture discusses background music as a contextual cue. It also warns that strong or distracting stimuli can pull attention away from the food itself. This creates a practical design principle: atmosphere can support the experience, but it should not dominate it. If the educational objective is careful tasting, the visitor needs enough attentional space to notice aroma, texture, flavour and differences between samples.</p>
<div class="micro-quiz-slot" data-micro-quiz-id="m1-l5-mq1"></div>
<h3>Words and images as food cues</h3>
<p>Food-related words and images can generate anticipatory reactions before the food is consumed. In agritourism, this matters because visitors encounter words and images in menus, signs, websites, social media and packaging. Descriptions should therefore be chosen deliberately. They can direct attention to origin, preparation, texture, seasonality or a sensory feature that the visitor can then test personally.</p>
<h3>Labels and learned meaning</h3>
<p>The lecture discusses nutritional labels, organic labels and fair-trade labels as examples of signals that can shape choices. A label is not automatically meaningful. Its effect depends partly on whether the consumer recognises it and understands the value it represents. This is why the lecture connects labels with education. A logo can summarise information, but prior learning may be needed for the logo to function as an informative cue.</p>
<table><thead><tr><th>Cue</th><th>Possible benefit</th><th>Risk if poorly used</th></tr></thead><tbody><tr><td>Menu wording</td><td>Directs attention to sensory or local qualities.</td><td>Vague or exaggerated claims.</td></tr><tr><td>Images</td><td>Creates expectation and recognition.</td><td>Image does not match the real product.</td></tr><tr><td>Music/atmosphere</td><td>Supports place identity and mood.</td><td>Distracts from the tasting.</td></tr><tr><td>Labels/logos</td><td>Condenses information into a visible cue.</td><td>Visitors do not understand what the label means.</td></tr></tbody></table>
<h3>Designing a sensory learning activity</h3>
<ul>
<li>Select one learning objective, for example distinguishing two local varieties or preparation methods.</li>
<li>Present the samples in a simple sequence.</li>
<li>Ask participants to observe colour, aroma, texture and flavour before giving a long explanation.</li>
<li>Provide short, relevant information after the first observation.</li>
<li>Repeat the tasting or comparison and ask what changed in the participant's attention.</li>
<li>Conclude by connecting the sensory difference to production, origin, seasonality or use.</li>
</ul>
<h3>Sensory education in agritourism</h3>
<p>Agritourism has an advantage because the sensory experience can be linked directly to a place of production. A visitor can see a crop, meet a producer, smell or taste a product, and then hear the explanation. This sequence combines perception with context. The lecture treats this as a route to stronger learning and memory than information delivered in isolation.</p>
<h3>Applied learning activity: design a controlled sensory comparison</h3>
<p>Select one local product that can be offered in two versions, for example two varieties, two production methods, two stages of ageing or two preparations. Define one difference you want participants to notice. Keep the rest of the activity as similar as possible so that the comparison remains meaningful.</p>
<p>Prepare the first tasting without a long explanation. Ask participants to record appearance, aroma, texture and taste in a few words. Then provide a short explanation about origin, production or preparation. Repeat the tasting or discussion and ask what participants notice after receiving the information.</p>
<p>Control the environment as far as practical. Keep music moderate, avoid unnecessary visual distractions, and use the same serving conditions when possible. If the activity includes a label or logo, explain what it represents before asking participants to interpret it.</p>
<p>At the end, discuss whether the explanation changed attention, expectation or preference. The purpose is not to prove that one product is objectively better. It is to demonstrate how sensory experience and contextual information interact. The final worksheet should distinguish first impression, information provided, second observation and learning point.</p>
<h3>Neuroscience link to the unit</h3>
<h4>Homeostatic and hedonic influences on eating</h4>
<p>Food intake is regulated by more than conscious preference. Contemporary reviews describe an interaction between homeostatic processes, which respond to energy status and signals from the body, and hedonic processes, which involve reward and pleasure. Sensory information such as sight, smell, taste and texture contributes to food-related responses in the central nervous system. This is why a neuroscience-of-food module needs to consider both physiology and the experience surrounding the food. For agritourism, this does not mean that operators should make medical claims about individual visitors. It means that sensory design matters. A local product can be introduced through appearance, aroma, texture and taste, and the operator can create conditions that help the visitor pay attention to those qualities. A well-designed tasting is therefore both a hospitality activity and a learning environment.</p>
<h4>Labels as learned signals</h4>
<p>A label can influence valuation only if the visitor understands or interprets the signal. Research on organic and Fair Trade labels shows that certification cues can alter willingness to pay, valuation and reported taste experience under experimental conditions. The effect is not simply the visual logo. The logo carries learned meaning about production, ethics or quality. This is highly relevant to agritourism because visitors may encounter local certifications, geographical indications or sustainability marks that are unfamiliar to them. The operator should not assume that the symbol communicates automatically. A short explanation can transform the label from decoration into information. The explanation should state what the label covers and avoid implying benefits that the certification does not establish.</p>
<h4>Traffic-light labels and cognitive simplicity</h4>
<p>Simplified nutrition labels are designed to reduce the cognitive effort required to interpret nutritional information. Experimental work using traffic-light labels has shown changes in food choice together with activity in frontal brain regions associated with control and evaluation. The wider lesson for this module is that presentation format changes how easy information is to process. This principle can be used beyond nutrition labels. A complex explanation of local sourcing can be replaced by a simple map. A long paragraph about seasonality can be summarised as a seasonal calendar. A complicated production chain can be converted into four visual steps. Visual simplification is useful when it makes accurate information easier to understand, not when it removes important qualifications.</p>
<h4>Designing sensory information for the visitor</h4>
<p>A strong tasting can use a sequence of cues rather than presenting everything at once. Begin with direct observation. Let the visitor look, smell or taste before giving detailed information. Then add one contextual cue, such as origin, production method or ageing. Invite the visitor to observe again. Finally, connect the sensory difference with the broader story of the product. This sequence makes expectation visible as part of the learning process. It also helps visitors distinguish what they perceived personally from what they learned from the guide. The activity is especially useful in a module about neuroscience because it demonstrates that perception is active and context-dependent.</p>
<h3>Unit completion check</h3>
<h4>Key takeaways</h4>
<ul>
<li>Food perception combines sensory input with expectation and context.</li>
<li>Atmosphere can support learning but can also distract attention.</li>
<li>Words, images and labels shape expectations before tasting.</li>
<li>Labels work best when consumers understand what they represent.</li>
<li>A sensory activity should help visitors notice genuine differences.</li>
</ul>
<h4>Self-check</h4>
<ul>
<li>I can explain the main concept of this unit in my own words.</li>
<li>I can apply the concept to one local or island agritourism example.</li>
<li>I can distinguish observable practice from promotional claim.</li>
<li>I can identify one practical improvement to a food or visitor experience.</li>
</ul>
<h4>Reflection questions</h4>
<ul>
<li>What sensory quality of a local product is difficult to communicate in text alone?</li>
<li>Which contextual cue in your current visitor experience may be distracting from the food?</li>
<li>Which label or certification used in your region needs more explanation for visitors?</li>
<li>Write a 150–200 word response applying the unit to one real or hypothetical agritourism or local-food setting.</li>
</ul>
<details class="self-study">
<summary>Additional self-study notes</summary>
<h4>The sensory sequence</h4>
<p>A useful tasting sequence separates perception from explanation. First, participants observe the product without a long introduction. They can note appearance, smell, texture and taste. Second, the guide provides relevant information about origin or production. Third, participants taste or reflect again. This sequence allows them to notice how information changes attention. The method mirrors the lecture's interest in expectation and context. It also makes the activity educational because participants become aware of their own perception. Instead of being told what they should taste, they compare their first impression with the guided interpretation. The guide should avoid suggesting too many expected flavours before the first tasting, because this can narrow attention. A small number of prompts is usually enough.</p>
<h4>Reward and learning</h4>
<p>The lecture uses reward-system language to explain why some foods or cues are motivating. In practical teaching, the key point is that learning is easier when the experience is engaging. A sustainable product that is presented as a moral obligation may be less attractive than the same product offered through a pleasurable tasting, story or activity. Agritourism can combine immediate enjoyment with wider learning. A visitor tastes a well-prepared local ingredient and then learns how it is produced. The positive sensory experience gives the information a concrete reference point. This does not prove that the visitor will change long-term behaviour, but it creates a stronger learning condition than abstract explanation alone. Operators should therefore design for both enjoyment and understanding rather than treating them as opposites.</p>
<h4>Atmosphere as a supporting cue</h4>
<p>Sound, lighting, visual presentation and social setting can create a frame for food. The lecture discusses music as an example and also warns that excessive stimulation can distract attention. This creates a balance problem for experience design. A farm tasting may benefit from a quiet environment where natural sounds and the production setting already provide atmosphere. A cultural dinner may use music to reinforce place identity. In either case, the atmosphere should support the learning objective. If the goal is to compare subtle flavours, loud music or constant commentary may reduce concentration. A simple evaluation question is: does this element help the visitor notice the food or does it compete with it?</p>
<h4>Labels as compressed information</h4>
<p>A label can summarise a large amount of information in a small visual cue. Organic, fair-trade or geographical labels may signal production standards, origin or ethical principles. The lecture points out, however, that consumers need to understand the meaning behind the symbol. Agritourism offers a good environment for label education because the operator can connect the logo with a real practice. Instead of only showing a certification mark, the guide can explain what part of production it refers to and what it does not guarantee. This makes the label less abstract. Students should also distinguish official certification from informal marketing symbols. A self-created 'green' icon may look persuasive but may not communicate a defined standard. Clear source identification is therefore part of responsible education.</p>
<h4>Words and menu descriptions</h4>
<p>Menu descriptions can focus attention on origin, sensory qualities or preparation. The lecture notes that words themselves can trigger food-related responses. In practice, this means that descriptions should be chosen with purpose. A description such as 'farm tomato salad' is functional but limited. A more informative version might identify a local variety, season or preparation if these details are accurate and relevant. The wording should remain concise because a menu is not a textbook. Additional information can be offered through a short card, conversation or QR-linked resource if appropriate. The best description creates an expectation that the actual dish can meet. Overstated language damages trust.</p>
<h4>Sensory accessibility</h4>
<p>Not every visitor has the same sensory abilities, dietary needs or prior experience. A well-designed activity should therefore offer multiple ways to participate. A person who cannot consume a sample may still observe production, smell ingredients if appropriate, read information or participate in a discussion. Allergies and dietary restrictions should be handled clearly. This consideration is consistent with the module's wider emphasis on education. The objective is understanding, not forcing consumption. Alternative formats also make the activity more inclusive for children, older visitors or people with different levels of food knowledge. Planning for accessibility should be part of the activity design rather than an afterthought.</p>
</details>
`,
        video: {
          youtubeId: "5vL3Ef8jjZE",
          checkpoints: [
            {
              id: "m1-l5-cp1",
              atSeconds: 1780,
              rewindToSeconds: 1730,
              question: {
                id: "m1-l5-cp1-q",
                question: "In the wine-tasting study described in this video, what happened when the same wine was served with background classical music?",
                options: [
                  "Its perceived value was overestimated by about 75%",
                  "It was rated exactly the same as without music",
                  "Participants refused to taste it",
                  "It was rated as cheaper than without music",
                ],
                correctIndex: 0,
              },
            },
            {
              id: "m1-l5-cp2",
              atSeconds: 2630,
              rewindToSeconds: 2521,
              question: {
                id: "m1-l5-cp2-q",
                question: "According to this video, in whom did the organic food label specifically increase activity in reward-related brain regions (ventral striatum, nucleus accumbens)?",
                options: [
                  "Only in people who already buy and understand the value of organic food — not all consumers equally",
                  "In every consumer equally, regardless of their habits",
                  "Only in young children",
                  "The label had no measurable effect on brain activity in anyone",
                ],
                correctIndex: 0,
              },
            },
          ],
        },
        aiSummaryPrompt:
          "Answer: what sensory quality of a local product is difficult to communicate in text alone, and " +
          "which label or certification used in your region needs more explanation for visitors before it " +
          "becomes meaningful to them? Write 150–200 words applying the unit to one real or hypothetical " +
          "agritourism or local-food setting.",
        microQuizzes: [
          {
            id: "m1-l5-mq1",
            question: "What does this unit say about background music and atmosphere during a tasting?",
            options: [
              "It can support the experience but should not dominate or distract attention from the food",
              "It should always be as loud as possible to energise guests",
              "It has no effect on tasting at all",
              "It should replace any explanation of the product",
            ],
            correctIndex: 0,
          },
        ],
      },
      {
        id: "m1-l6",
        title: "1.6 Behaviour change, practical design and proficiency test",
        content: `<h3>Learning objectives</h3>
<ul>
<li>Translate the module concepts into practical behaviour-change activities.</li>
<li>Use education, context and visitor participation to support informed choices.</li>
<li>Create a simple behaviour-change intervention for an agritourism setting.</li>
<li>Evaluate whether an activity is understandable, practical and linked to local food.</li>
</ul>
<h3>Introduction to unit</h3>
<p>Understanding food choice becomes most useful when scientific knowledge can be translated into practical learning experiences. Food behaviour is influenced by a combination of sensory properties, subjective value, attention, social context and learned expectations rather than by information alone (Motoki &amp; Suzuki, 2020; Spence, 2015). This final unit integrates the concepts developed throughout the module and applies them to the design of sustainable food and agritourism experiences. Students will explore how guided tastings, farm-to-fork activities, transparent labels, product comparison, storytelling and direct sensory learning can direct attention towards aspects of food that visitors may otherwise overlook. The objective is to create conditions in which visitors can understand products more clearly, experience them directly and make more informed choices.</p>
<h3>From knowledge to action</h3>
<p>The previous units show that sustainable food behaviour is not produced by information alone. People make choices under limits of attention, habit, expectations and immediate reward. The lectures therefore point towards practical activities that combine information with experience. Behaviour-change design in this module means creating conditions in which the sustainable option is understandable, visible, meaningful and easy to experience.</p>
<h3>Behaviour-change exercise: redesign a tasting</h3>
<p>Start with a normal tasting and identify what the visitor currently does. Then add one educational element at a time. The purpose is not to overload the experience. The aim is to help the visitor notice a difference and connect it with a sustainable or local-food principle.</p>
<ul>
<li>Baseline: describe the current tasting in one paragraph.</li>
<li>Target behaviour: define one realistic action, such as choosing a local seasonal product or reducing waste.</li>
<li>Barrier: identify what makes the desired behaviour difficult, for example lack of knowledge, price expectations, unfamiliar taste or low visibility.</li>
<li>Intervention: add one practical element, such as a comparison tasting, short story, label explanation, recipe or farm demonstration.</li>
<li>Immediate feedback: ask what the visitor noticed or learned.</li>
<li>Transfer: give one action that can be repeated after the visit.</li>
</ul>
<h3>Behaviour change without overloading the visitor</h3>
<p>Because attention is limited, adding more information is not always better. A strong activity selects a small number of messages. The lecture's usefulness and novelty matrix can be applied here: remove information that is neither useful nor new; reduce information that is useful but already obvious; and focus on information that helps the visitor understand something distinctive.</p>
<h3>Five designs principles</h3>
<table><thead><tr><th>Principle</th><th>Application</th></tr></thead><tbody><tr><td>Make the local option visible</td><td>Show where the food comes from, who produces it and how it is prepared.</td></tr><tr><td>Make learning experiential</td><td>Use tasting, harvesting, cooking, observation or comparison rather than explanation alone.</td></tr><tr><td>Use useful and novel information</td><td>Prioritise information that the visitor can apply or remember.</td></tr><tr><td>Connect immediate experience with wider meaning</td><td>Link taste and enjoyment with origin, sustainability, community or seasonality.</td></tr><tr><td>Extend learning beyond the visit</td><td>Provide a takeaway, recipe, product, checklist or practical technique.</td></tr></tbody></table>
<h3>Designing for remote and island contexts</h3>
<p>Remote and island destinations may face limits in transport, supply, seasonality and infrastructure. These constraints can also strengthen the case for local production and local value chains. A behaviour-change activity should therefore be realistic for the territory. It can focus on seasonal ingredients, local fisheries, traditional preservation, waste reduction, community knowledge or direct producer-consumer relationships.</p>
<h4>Evaluation checklist</h4>
<ul>
<li>Is the activity clearly linked to the assigned food or agritourism topic?</li>
<li>Can a visitor understand the main message without specialist knowledge?</li>
<li>Is the local product, practice or community connection visible?</li>
<li>Does the activity involve observation, comparison or participation?</li>
<li>Is the sustainability message specific rather than vague?</li>
<li>Is the amount of information manageable?</li>
<li>Can the visitor repeat or use something after the experience?</li>
<li>Are claims and sources identified where needed?</li>
</ul>
<h3>Mini project activity</h3>
<p>Design a 30-minute educational food experience for a farm, community tourism business or agritourism site. Use one local ingredient and one sustainable behaviour as the focus. Your plan should include: target visitor, learning objective, sensory or practical activity, three key messages, one behaviour-change prompt, and one take-home element.</p>
<p>Suggested structure:</p>
<ul>
<li>Title of the experience</li>
<li>Local ingredient or product</li>
<li>Target group</li>
<li>Learning objective</li>
<li>Activity sequence</li>
<li>Key messages</li>
<li>Behaviour-change target</li>
<li>How the visitor participates</li>
<li>Take-home element</li>
<li>How you will know whether the activity worked</li>
</ul>
<h3>Applied learning activity: create and test a small behaviour-change intervention</h3>
<p>Choose one specific behaviour that a short agritourism activity could realistically influence. Examples include trying a local seasonal ingredient, recognising a local label, reusing one food item, selecting a farm-produced option or repeating a preparation method at home. Write the target as an observable action.</p>
<p>Identify the main barrier. It may be lack of knowledge, unfamiliar taste, price expectations, low visibility, habit or complexity. Match the intervention to the barrier. If the barrier is unfamiliarity, use tasting. If the barrier is low visibility, redesign presentation. If the barrier is lack of knowledge, provide a short explanation or demonstration.</p>
<p>Build a five-step activity: attention, experience, explanation, reflection and transfer. Keep the number of key messages to three or fewer. Decide how the visitor will participate and what they can take home. Then define one immediate evaluation question, such as 'What was new?' or 'Which action could you repeat after the visit?'</p>
<p>Finally, review the intervention against the module principles. Is it local? Is it understandable? Is the sustainability message specific? Does the activity avoid information overload? Does it respect the visitor's choice? The final plan should be practical enough that a farm or tourism operator could test it on a small scale.</p>
<h3>Neuroscience link</h3>
<h4>From attention to action</h4>
<p>A behaviour-change intervention can begin by asking which attribute currently dominates the visitor's attention. If the visitor chooses only by price, local origin may be invisible. If the visitor focuses only on familiarity, a traditional product may be rejected before tasting. If sustainability information is long and technical, the visitor may ignore it because the cognitive effort is too high. The first design task is therefore not “How do we persuade the visitor?” but “What information needs to become easier to notice and understand?” Attention cues can be simple: a local-origin marker on a menu, a seasonal calendar, a comparison tasting, a photograph of the producer, or a short explanation before the activity. Research in food decision-making shows that directing attention towards health attributes can change the weighting of those attributes during choice. In an agritourism context, the same general principle can be used to direct attention towards local production, seasonality or waste prevention without removing the visitor's freedom to choose.</p>
<h4>Make sustainable value immediate</h4>
<p>Sustainability is often communicated through delayed or abstract consequences, while taste and price are experienced immediately. A practical intervention can reduce this gap by making sustainable value part of the immediate experience. A visitor can taste a seasonal product, meet the producer, observe a reuse technique or compare two preparation methods. The sustainable message then has a sensory and social reference point. This is particularly useful in remote and island contexts. Local sourcing may be connected with resilience, transport constraints or cultural continuity, but these ideas can remain abstract if they are explained only through text. A practical activity makes the concept visible. The visitor sees the ingredient, the local process and the people involved.</p>
<h4>Behaviour change without manipulation</h4>
<p>Behavioural science can be used responsibly or irresponsibly. In this module, the objective is educational. The intervention should improve understanding and make relevant options visible, not conceal information or exploit cognitive biases. A responsible design follows four rules: the information is accurate; the visitor retains choice; the intended benefit is clear; and the intervention can be explained openly. For example, placing a local seasonal dish more visibly on a menu can be an educational nudge if the menu clearly states what the dish is and why it is seasonal. Presenting an imported product as local would be deceptive regardless of how effective the framing might be. The distinction is essential for agritourism because trust and authenticity are part of the value of the experience.</p>
<h4>Evaluation: what can realistically be measured?</h4>
<p>A short tourism activity can measure immediate outcomes more credibly than long-term dietary change. Useful immediate outcomes include recall of a key message, recognition of a local product, ability to explain a label, willingness to try a seasonal item, or successful completion of a waste-reduction technique. These outcomes can be assessed with one or two questions, a short observation or a simple before-and-after comparison. Long-term claims require stronger evidence. A visitor saying that they intend to buy more local food is not the same as demonstrating a lasting change in diet. The module should therefore teach students to match the strength of the conclusion to the measurement. This protects the credibility of both the educational activity and the business.</p>
<h4>Mini intervention template</h4>
<p>Step 1: define one observable target behaviour. Step 2: identify the main barrier. Step 3: choose one attention cue or practical experience. Step 4: deliver no more than three key messages. Step 5: give the visitor a chance to act during the experience. Step 6: provide one transferable takeaway. Step 7: measure one immediate learning or behaviour outcome.</p>
<p>Example: target behaviour: recognise and choose a seasonal local vegetable. Barrier: the visitor does not know what is currently in season. Intervention: show a seasonal calendar, visit the garden, taste one preparation and explain why the menu changes. Takeaway: a one-page seasonal guide. Evaluation: ask the visitor to identify which of three vegetables is currently in season. The intervention is small, transparent and directly connected with the agritourism setting.</p>
<h3>Unit completion check</h3>
<h4>Key takeaways</h4>
<ul>
<li>Behaviour change is more likely when information is connected to experience.</li>
<li>Keep messages specific and manageable.</li>
<li>Use local products and real practices as the centre of the activity.</li>
<li>Design for transfer: visitors should leave with something they can remember or repeat.</li>
<li>Evaluation should check both learning and practical relevance.</li>
</ul>
<h4>Self check</h4>
<ul>
<li>I can explain the main concept of this unit in my own words.</li>
<li>I can apply the concept to one local or island agritourism example.</li>
<li>I can distinguish observable practice from promotional claim.</li>
<li>I can identify one practical improvement to a food or visitor experience.</li>
</ul>
<h4>Reflection questions</h4>
<ul>
<li>What is one sustainable food behaviour that an agritourism experience can realistically influence?</li>
<li>What is the main barrier to that behaviour in your context?</li>
<li>What experience could make the desired behaviour easier to understand or remember?</li>
<li>Write a 150–200 word response applying the unit to one real or hypothetical agritourism or local-food setting</li>
</ul>
<h3>Module summary</h3><p>Across the module: the brain's reward circuit and limited rationality shape food choices by default (Units 1 and 4); food behaviour is embedded in social systems, not just individual diet (Unit 2); local ingredients can carry high-quality distinction through educational marketing (Unit 3); sensory perception is actively constructed by expectation, atmosphere and labels (Unit 5); and all of this can be translated into concrete, responsible behaviour-change design for agritourism visitors (Unit 6). The six real case studies below (a cheese maker, a bread-reuse workshop, Roseto, a territory-led restaurant, a wild-fermentation brewer and a chef) show the same ideas in practice.</p>
`,
        quiz: {
          questions: [
            {
              id: "m1-q1",
              question: "Which statement best describes eco-gastronomy in the module?",
              options: [
                "A cooking style based only on imported luxury ingredients",
                "A connection between food, territory, sustainability, local production and visitor experience",
                "A method for increasing portion size",
                "A system used only for restaurant accounting",
              ],
              correctIndex: 1,
            },
            {
              id: "m1-q2",
              question: "In the lecture, multifunctional farming means:",
              options: [
                "A farm grows only one crop",
                "A farm replaces production with tourism",
                "A farm combines production with additional services or activities",
                "A hotel buys food from a farm",
              ],
              correctIndex: 2,
            },
            {
              id: "m1-q3",
              question: "What is the main purpose of educational marketing in the module?",
              options: [
                "To hide technical information from consumers",
                "To educate customers about the value of the offer",
                "To reduce all communication to price",
                "To use only social media advertising",
              ],
              correctIndex: 1,
            },
            {
              id: "m1-q4",
              question: "According to the module, why do people use mental shortcuts in food decisions?",
              options: [
                "Because every food decision is unimportant",
                "Because attention, memory and calculation are limited",
                "Because labels are illegal",
                "Because taste has no influence",
              ],
              correctIndex: 1,
            },
            {
              id: "m1-q5",
              question: "Which information is most likely to support attention in the usefulness-novelty matrix?",
              options: [
                "Information that is both useful and new to the visitor",
                "Information that is known and not useful",
                "Information that is long and technical",
                "Information unrelated to the product",
              ],
              correctIndex: 0,
            },
            {
              id: "m1-q6",
              question: "What does the module mean by framing?",
              options: [
                "Putting food in a physical picture frame",
                "Changing the farm building",
                "Presenting information in a way that can influence evaluation or choice",
                "Removing all information from a tasting",
              ],
              correctIndex: 2,
            },
            {
              id: "m1-q7",
              question: "Why can labels require education?",
              options: [
                "A logo may have little meaning if consumers do not understand what it represents",
                "Labels always make food taste better",
                "Labels replace production standards",
                "Consumers never look at packages",
              ],
              correctIndex: 0,
            },
            {
              id: "m1-q8",
              question: "What is a recommended principle for a sensory tasting?",
              options: [
                "Use as many distractions as possible",
                "Let participants observe sensory qualities before giving a long explanation",
                "Avoid local products",
                "Explain everything before the food is visible",
              ],
              correctIndex: 1,
            },
            {
              id: "m1-q9",
              question: "Which element is part of the systemic perspective used in the module?",
              options: [
                "Only individual preference",
                "Individual, community, economic and policy influences",
                "Only national law",
                "Only food chemistry",
              ],
              correctIndex: 1,
            },
            {
              id: "m1-q10",
              question: "What is the final purpose of the behaviour-change design exercise?",
              options: [
                "To create vague sustainability messages",
                "To make local and sustainable choices understandable, visible and practical",
                "To eliminate visitor participation",
                "To replace food experiences with lectures",
              ],
              correctIndex: 1,
            },
          ],
        },
      },
    ],
    supplementaryMaterials: [
      {
        id: "m1-mat1",
        type: "fact-sheet",
        title: "Module glossary",
        note: "Real content — D3.2 Module 1 Scripts & Annexes",
        body:
          "<dl>" +
          MODULE1_GLOSSARY.map(({ term, definition }) => `<dt>${term}</dt><dd>${definition}</dd>`).join("") +
          "</dl>",
        glossaryGame: MODULE1_GLOSSARY,
      },
      worksheetMaterialM1("m1-mat2", "Worksheet 1 – Build a Local Eco-Gastronomy Pathway", [
        "Local product and its season",
        "Producer or type of producer",
        "Production stage the visitor can observe",
        "Stage where the product changes form (transformation)",
        "One tasting or practical action",
        "Sustainability message to demonstrate",
        "Visitor journey — before / during / after the visit",
      ]),
      worksheetMaterialM1("m1-mat3", "Worksheet 2 – Map the Social System Around a Food Experience", [
        "Individual — visitor's motivations, prior knowledge, preferences, barriers",
        "Community — families, producers, guides or traditions involved",
        "Business / local economy — services, prices, supply, partnerships",
        "Wider system — regulations, transport, tourism trends, supply chains",
        "Desired outcome of the experience",
        "One practical system change that would strengthen it",
      ]),
      worksheetMaterialM1("m1-mat4", "Worksheet 3 – Create an Educational Marketing Script", [
        "Local product chosen",
        "Why this product and not another?",
        "Two pieces of information that are useful AND new to the visitor",
        "One sensory prompt (aroma, texture, flavour, appearance)",
        "Sentence connecting the product with producer or territory",
        "Practical takeaway for the visitor",
      ]),
      worksheetMaterialM1("m1-mat5", "Worksheet 4 – Identify Decision Shortcuts in a Menu", [
        "Menu items and their most visible decision cue (price, brand, origin, image…)",
        "Rewritten description #1 — emphasising origin",
        "Rewritten description #2 — emphasising taste or preparation",
        "One item whose sustainability/nutrition info is hard to understand — simplified version",
        "Which mental shortcut most influences visitors here, and how to respond responsibly",
      ]),
      worksheetMaterialM1("m1-mat6", "Worksheet 5 – Design a Controlled Sensory Comparison", [
        "Local product and its two versions (variety, method, or ageing stage)",
        "The one difference you want participants to notice",
        "First-impression notes (appearance, aroma, texture, taste) — before explanation",
        "Short explanation given (origin, production, preparation)",
        "Second-observation notes — after explanation",
        "Learning point to close the activity",
      ]),
      worksheetMaterialM1("m1-mat7", "Worksheet 6 – Behaviour-Change Mini Project", [
        "Title of the experience",
        "Local ingredient or product",
        "Target visitor group",
        "Learning objective",
        "Activity sequence (attention → experience → explanation → reflection → transfer)",
        "Three key messages (no more)",
        "Behaviour-change target (observable action)",
        "Take-home element",
        "Immediate evaluation question",
      ]),
      {
        id: "m1-mat8",
        type: "case-study",
        title: "Caciocavallo and transhumance — Luca Pallotta (Alto Molise)",
        url: "https://www.youtube.com/watch?v=YUVjLOUFzkM",
        note: "Real content — IVI D3.2 Module 1 Case Studies (version of 9 Nov 2026)",
        body: `<p><strong>Video:</strong> <a href="https://www.youtube.com/watch?v=YUVjLOUFzkM" target="_blank" rel="noopener">The story of Caciocavallo with Luca Pallotta</a></p>
<p><strong>Case:</strong> Luca Pallotta presents Azienda Agricola Pallotta and Caseificio Pallotta in Alto Molise. The interview describes an agricultural and dairy business located in a high-altitude area of the central Apennines. Pallotta explains that the animals are Brown breed cattle, that they graze, and that cereals and forage used by the farm are produced by the business itself. The interview then connects the cheese with territorial history. Caciocavallo is described in relation to transhumance and to the way the cheese was transported and hung for ageing. The producer also presents several products, including a large Caciocavallo called Macchione, described as a handmade 20-kilogram cheese aged for 15 months, as well as Morbidone and Stracciata. The visitor does not receive only a cheese sample. The product is connected with animals, grazing, farm-produced feed, place, production practice, ageing and a story about local tradition. These elements can become part of an educational tasting or agritourism experience. The case also provides a useful exercise in responsible communication. Historical explanations, production claims and product characteristics should be presented accurately and verified from appropriate sources when they are used in final educational materials.</p>
<h4>Student task</h4>
<ul>
<li>Map the product story from farm inputs to the final cheese using the information given in the interview.</li>
<li>Which elements of the case create a connection between Caciocavallo and Alto Molise?</li>
<li>Design a comparison tasting using two of the products mentioned in the interview. What should visitors observe before receiving the explanation?</li>
<li>Explain how production information could change expectations about the product before tasting.</li>
<li>Identify which historical or technical claims in the interview should be checked against an external source before publication.</li>
</ul>
<h4>Going further</h4>
<p>A territorial food product is not defined only by geographical location. Its identity can emerge from the interaction of raw materials, farming practices, processing techniques, local knowledge and the way the product is narrated to visitors. Research on traditional Caciocavallo cheeses produced in southern Italy shows substantial diversity in manufacturing methods. Milk and rennet type, curd acidification and stretching, salting, ripening and smoking can all contribute to differences in the final product (Uzun et al., 2020). This makes production itself a useful part of an educational tasting. The link with transhumance should be presented with similar care. UNESCO recognises transhumance as living cultural heritage involving the seasonal movement of livestock together with knowledge, social practices and traditions transmitted across generations (UNESCO, 2023). That provides a reliable cultural framework, but it does not independently prove every specific historical explanation offered for the name, transport or origin of Caciocavallo. A good educational resource therefore separates documented heritage from producer-reported oral history. For practical analysis, students can classify product information into three groups: directly observable information, such as texture, shape, ageing time stated on the label or production site; producer-reported information, such as family history or remembered practices; and externally verifiable information, such as protected status, nutritional claims or historical origin. This distinction helps preserve the value of storytelling without presenting uncertain claims as established facts.</p>`,
      },
      {
        id: "m1-mat9",
        type: "case-study",
        title: "Pancotto: traditional bread reuse — chef Domenico Cilenti",
        url: "https://www.youtube.com/watch?v=V61yP1lzzjI",
        note: "Real content — IVI D3.2 Module 1 Case Studies (version of 9 Nov 2026)",
        body: `<p><strong>Video:</strong> <a href="https://www.youtube.com/watch?v=V61yP1lzzjI" target="_blank" rel="noopener">Real pancotto with chef Domenico Cilenti</a></p>
<p><strong>Case:</strong> The workshop explains pancotto and related bread-based preparations as traditional ways of using bread that was no longer fresh. The script describes large loaves that had to last for several days and explains that bread was not simply discarded. It could be used in pancotto, acquasale, bruschetta, frisella or as part of fillings for vegetables and other preparations. Seasonality is central to the workshop. Different vegetables are used according to the period of the year. The transcript gives examples such as broccoli, turnip tops, potatoes, cabbage and other vegetables. When fresh products were unavailable, dried products could be used. The workshop also mentions Fave di Carpino as an example of a local preserved product. The practical activity is collaborative. Participants prepare different ingredients and then combine them in the final dish. The chef also explains that different parts of the bread could have different uses, with harder external parts used for pancotto and softer parts retained for fillings or gratins. The workshop explicitly connects this way of using food with sustainability and avoiding waste. This case demonstrates how a food-reuse practice can become an educational tourism activity in which participants cook, observe seasonality and directly experience how an older ingredient can be transformed.</p>
<h4>Student task</h4>
<ul>
<li>Explain why pancotto is presented as a food-reuse practice in the workshop.</li>
<li>List the examples in the script that show how the recipe changes according to season.</li>
<li>Describe how the workshop uses learning by doing rather than only verbal explanation.</li>
<li>Design a similar food-reuse workshop using one traditional ingredient or leftover food from your own region.</li>
<li>Write one sustainability message for visitors that is supported directly by the practices demonstrated in this case.</li>
</ul>
<h4>Going further</h4>
<p>Traditional reuse recipes are useful because they make an abstract sustainability concept visible. The food-waste hierarchy proposed by Papargyropoulou et al. (2014) prioritises prevention and reduction of avoidable waste before lower-value management options. A stale-but-edible ingredient that can still be safely transformed into another dish therefore illustrates a different logic from disposing of food and later trying to manage the waste. The professional kitchen perspective is also relevant. Research on chefs shows that food-waste management practices can develop through family experience, professional mentoring, workplace routines and accumulated practical competence, rather than through formal sustainability instruction alone (Filimonau et al., 2024). This makes a cooking workshop a particularly appropriate educational format: it teaches a practice rather than only communicating a slogan. Seasonality adds a second layer. Instead of teaching one fixed recipe, a facilitator can ask participants to build spring, summer, autumn and winter versions using locally available ingredients. The aim is not to claim that one version is historically 'correct', but to show how traditional cooking can adapt to agricultural cycles, preservation methods and household resources. Hospitality research also shows that food waste has multiple causes and intervention points, from purchasing and preparation to portioning and leftover handling (Dhir et al., 2020).</p>`,
      },
      {
        id: "m1-mat10",
        type: "case-study",
        title: "Roseto, Pennsylvania — food, social context and wellbeing",
        url: "https://www.youtube.com/watch?v=jYoltS98cCo",
        note: "Real content — IVI D3.2 Module 1 Case Studies (version of 9 Nov 2026)",
        body: `<p><strong>Video:</strong> <a href="https://www.youtube.com/watch?v=jYoltS98cCo" target="_blank" rel="noopener">The culture of haute cuisine 2 (related to Roseto)</a></p>
<p><strong>Case:</strong> The lecture describes Roseto, Pennsylvania, a community with roots in Roseto Valfortore in southern Italy. Researchers investigated observations of cardiovascular health in the community. The lecture explains that diet, occupation, physical activity and alcohol did not fully account for the pattern presented in the case, and it highlights social cohesion, family relationships and community support as the distinctive explanation discussed.</p>
<h4>Student task</h4>
<ul>
<li>List the individual-level explanations considered in the case.</li>
<li>List the social or community-level factors highlighted by the lecture.</li>
<li>Draw a two-column map: 'individual factors' and 'system factors'.</li>
<li>Explain in 150 words how this case changes the way you would design a food or agritourism experience.</li>
<li>Identify one limitation of using a historical case to design a modern intervention.</li>
</ul>
<h4>Going further</h4>
<p>Roseto is useful mainly because it challenges a purely individual interpretation of health and well-being. A later 50-year comparison of mortality rates reported that Roseto's earlier mortality advantage diminished over time, during a period in which the community's traditional social structure also changed (Egolf et al., 1992). The study is historically important, but it is observational. It does not establish that social cohesion alone caused the earlier cardiovascular pattern. Modern evidence supports the broader idea that social relationships are relevant to health without turning Roseto into a single-cause explanation. Holt-Lunstad et al. (2010), in a meta-analysis of 148 studies, found that stronger social relationships were associated with better survival outcomes. Later work argues for treating social connection as a public-health factor embedded in systems rather than as a simple individual behaviour (Holt-Lunstad, 2022). For agritourism, the defensible educational message is therefore not that communal meals prevent cardiovascular disease. The more appropriate lesson is that eating, leisure and well-being occur within social settings. Shared tables, interaction with producers, family-style activities and community participation can be analysed as part of the visitor experience, while health claims should remain proportionate to the evidence.</p>`,
      },
      {
        id: "m1-mat11",
        type: "case-study",
        title: "Locanda Mammì — territory, memory and waste reduction (Agnone, Alto Molise)",
        url: "https://www.youtube.com/watch?v=-i173REqCcM",
        note: "Real content — IVI D3.2 Module 1 Case Studies (version of 9 Nov 2026)",
        body: `<p><strong>Video:</strong> <a href="https://www.youtube.com/watch?v=-i173REqCcM" target="_blank" rel="noopener">Molise cuisine at Locanda Mammì</a></p>
<p><strong>Case:</strong> The interview presents Locanda Mammì in Agnone, Alto Molise. Stefania Di Pasquo explains that the restaurant was created in her grandmother's country house and that, over time, she increasingly focused the restaurant on representing the local territory. She describes removing elements that did not fit that identity and building the restaurant experience around local products, family memory and the idea of a country home. The menu is linked closely with seasonality and local production. The interview describes a small vegetable garden and the use of products according to what is available. It also gives concrete examples of waste reduction: potato peels are used for broth, carrot peels can become a crunchy component, and different parts of an animal are used rather than purchasing only selected cuts. The tasting menus are designed to represent the territory. Examples mentioned in the interview include local cheeses, nettles and wild herbs, trout, local lamb and dishes connected with transhumance. Some dishes are explicitly linked with memory and local history. One dessert, for example, is built around bread, wine and Caciocavallo and is described as a reinterpretation of a farmer's breakfast. The restaurant experience communicates a place not only through ingredients, but also through the setting, the story of the family and the way dishes are presented.</p>
<h4>Student task</h4>
<ul>
<li>Identify five elements used by Locanda Mammi to communicate the identity of the territory.</li>
<li>Give three examples from the interview in which food waste or unused parts are reduced through culinary use.</li>
<li>Choose one dish described in the case and explain how ingredients, story and sensory experience are combined.</li>
<li>How might family memory and territorial storytelling influence a visitor's expectations before tasting a dish?</li>
<li>Design one short educational activity for visitors using a product or practice described in the case.</li>
</ul>
<h4>Going further</h4>
<p>Local food can function as a sensory representation of a destination. Sims (2009) found that local food may contribute to sustainable tourism by helping visitors connect products with the place and culture they are visiting. This does not make every use of the word 'local' automatically authentic; rather, it shows why origin and cultural context can become meaningful elements of a tourism experience. Memory is another relevant mechanism. Research on local-food tourism has linked memorable food experiences with place attachment and behavioural intentions (Tsai, 2016), while other work has examined how emotions elicited by local food can contribute to memories and attachment to place (Sthapit et al., 2017). Studies of food tourism also suggest that perceived food and atmosphere authenticity can evoke nostalgia (Li et al., 2021). These findings help explain why family objects, remembered recipes and stories may matter even when the recipe itself has been modernised. Students should nevertheless separate authenticity from historical purity. A restaurant can reinterpret a traditional dish while communicating clearly that it is a contemporary adaptation. Useful questions include: Is the ingredient actually local? Is the recipe documented or family-reported? What has been changed? Why was it changed? Is the adaptation explained to visitors? Transparent answers are often more educational than presenting an invented image of an unchanged past.</p>`,
      },
      {
        id: "m1-mat12",
        type: "case-study",
        title: "Istrian Wild Ale \"Karega\" — spontaneous fermentation (Aleš Marušič, 22Brewing)",
        url: "https://www.youtube.com/watch?v=SIk8RpJ6hFE",
        note: "Real content — IVI D3.2 Module 1 Case Studies (version of 9 Nov 2026)",
        body: `<p><strong>Video:</strong> <a href="https://www.youtube.com/watch?v=SIk8RpJ6hFE" target="_blank" rel="noopener">Beer brewing with Aleš Marušič from 22Brewing</a></p>
<p><strong>Case:</strong> The interview presents a small brewing activity in Slovenian Istria. The producer explains that the idea was not to make only a standard beer, but to experiment with older and more unusual brewing approaches and with ingredients available in the surrounding environment. The beer described in the interview is an Istrian Wild Ale called Karega. Its label uses a goat, presented in the interview as a symbol connected with Istria. The producer describes the use of juniper growing nearby, local water, a small quantity of locally collected hops and spontaneous yeast from the surrounding environment. The beer is described as having sweet, acidic and wild-herb characteristics. The producer also discusses long maturation in previously used wooden barrels and explains that many of the beers are sour and are left to rest for at least one year. This slower production model is also linked in the interview with practical distribution considerations, because the producer does not operate a large distribution chain. The interview links product design with territory, local ingredients, fermentation, sensory identity and the practical conditions of a very small producer. It also provides material for discussing how an unfamiliar product can be explained to visitors through its ingredients, place of production and sensory characteristics.</p>
<h4>Student task</h4>
<ul>
<li>Identify the elements in the case that connect the beer with its local territory.</li>
<li>List the sensory terms used in the interview to describe the product. How could these terms shape visitor expectations before tasting?</li>
<li>Separate the product's local-identity elements from the producer's practical production and distribution constraints.</li>
<li>Design a short educational tasting activity using this beer as the example. Include one sensory prompt and one piece of information about local production.</li>
<li>Identify which statements from the interview would need independent verification before being presented as general scientific or historical facts.</li>
</ul>
<h4>Going further</h4>
<p>Spontaneous fermentation is more complex than the simple phrase 'yeast from the air' suggests. Traditional sour beers can involve successions of several yeast and bacterial species, including microorganisms that contribute organic acids and other sensory compounds. Such processes may also involve longer fermentation, lower predictability and more challenges in maintaining consistency than many controlled fermentations (Dysvik et al., 2020). The case also provides an opportunity to distinguish local ingredients from terroir. An ingredient can be locally harvested without proving that its geographical origin creates a unique sensory signature. Research on hops has found that growing region can affect hop chemistry and beer sensory characteristics, but the magnitude of these effects depends on variety and production conditions, and the authors themselves note that further research is needed (Van Holle et al., 2021). A useful tasting activity therefore avoids promising that participants will 'taste Istria' in a scientifically literal sense. Instead, it can ask them to record aroma, acidity, sweetness, bitterness and herbal notes before receiving contextual information, then discuss whether the production story changes their interpretation. Historical beer research also shows how local traditions can be adapted for contemporary commercial production, but such adaptation creates questions about continuity, authenticity and standardisation (Brata, 2017).</p>`,
      },
      {
        id: "m1-mat13",
        type: "case-study",
        title: "Menu design, seasonality and expectations — chef Giuseppe Di Iorio",
        url: "https://www.youtube.com/watch?v=JPPdwgpxQ9w",
        note: "Real content — IVI D3.2 Module 1 Case Studies (version of 9 Nov 2026)",
        body: `<p><strong>Video:</strong> <a href="https://www.youtube.com/watch?v=JPPdwgpxQ9w" target="_blank" rel="noopener">Conversation with chef Giuseppe di Iorio</a></p>
<p><strong>Case:</strong> Giuseppe Di Iorio describes several factors involved in designing a restaurant menu. He places seasonality first, explaining that seasonal products can be at their best and can also support cost control. He also describes the need to adapt menus to different customer needs, including lactose-free, vegan and vegetarian options. A second theme is waste reduction. In the interview, Di Iorio connects changes made after the COVID period with greater attention to food waste and portion control. He describes the kitchen scale as an important tool because quantities need to be managed carefully and links this practice with respect for resources and sustainability. The interview is particularly relevant to the neuroscience and food-choice module because it discusses expectations. Di Iorio explains that menu descriptions should be simple and understandable and should clearly tell the customer what is in the dish. He notes that customers often look at a restaurant website or menu before arriving and therefore already form expectations. He also describes smell, taste, cleanliness, welcome and the presentation of dishes by service staff as parts of the overall restaurant experience. The case shows that food evaluation begins before the first bite. Information, atmosphere, service, prior expectations and sensory cues all contribute to how the customer approaches the meal.</p>
<h4>Student task</h4>
<ul>
<li>Identify the factors that Di Iorio says should be considered when creating a menu.</li>
<li>Create a simple visitor journey with three stages: before arrival, arrival/service and tasting. Place the relevant expectations and sensory cues from the interview in each stage.</li>
<li>Explain how clear menu wording can influence expectations without changing the food itself.</li>
<li>Select one dish and write a short menu description that is simple, accurate and informative, following the principles described in the interview.</li>
<li>Which parts of the restaurant experience described in the case are food-related, and which are contextual cues surrounding the food?</li>
</ul>
<h4>Going further</h4>
<p>The scientific importance of this case is the distinction between the food itself and product-extrinsic information. Before a customer tastes a dish, expectations may already have been shaped by the website, menu wording, price, images, reputation and information about ingredients or origin. Reviews of food-extrinsic cues show that such information can influence expected and experienced sensory properties, hedonic evaluation and consumption (Piqueras-Fiszman &amp; Spence, 2015; Motoki &amp; Suzuki, 2020). This does not mean that a description automatically makes a poor dish taste good. Expectation effects depend on context, prior experience and the relationship between what is promised and what is actually delivered. In an experimental wine study, for example, manipulated price information altered reported pleasantness and activity in a valuation-related brain region even though the wines themselves were controlled (Plassmann et al., 2008). This provides a strong demonstration that information surrounding a product can become part of the consumption experience. The physical restaurant environment is also relevant. Flavour perception is multisensory, and odour is especially important both before and during eating (Spence, 2015). Product-extrinsic smells can set expectations, while retronasal olfaction contributes directly to flavour experience (Spence, 2015b). For teaching purposes, however, it is safer to say that atmosphere, cleanliness, service and presentation shape the overall dining experience rather than claiming that any single contextual cue will produce a predictable change in taste. Menu communication can therefore be treated as an ethical design task. A useful description should be clear enough to prepare the customer for the dish, specific enough to communicate relevant ingredients or provenance, and restrained enough to avoid unsupported health, sustainability or quality claims. The objective is not to engineer an inflated expectation, but to align expectation with the actual experience.</p>`,
      },
      {
        id: "m1-mat14",
        type: "case-study",
        title: "Educational marketing in practice: the \"Five Ages of Parmigiano\" (chef Massimo Bottura)",
        note: "Real content — D3.2 Module 1, \"The culture of haute cuisine 2\" — https://www.youtube.com/watch?v=jYoltS98cCo",
        body:
          "<p>Dr. Vitale uses three-Michelin-star chef Massimo Bottura's dish \"Five Ages of Parmigiano\" as a " +
          "worked example of educational marketing: a single local ingredient (Parmigiano Reggiano) served at " +
          "five different ages, textures and temperatures. The dish teaches almost without words — the " +
          "contrast between a younger, firmer version and an older, creamier or crumblier one lets the " +
          "diner discover how ageing changes flavour and texture directly, through comparison rather than " +
          "explanation.</p>" +
          "<p>The same lecture also recaps the <strong>usefulness × novelty matrix</strong> for educational " +
          "marketing: telling a visitor something true but already obvious (\"fruit and vegetables are " +
          "healthy\") loses attention fast, and something novel but irrelevant does too. The strongest " +
          "material is specific to the business — the example given is a grain variety grown on the " +
          "presenter's own farm, explained by what makes it nutritionally distinctive, then used as the " +
          "signature ingredient of a local craft beer unavailable anywhere else.</p>" +
          "<p><strong>Student task:</strong> pick one local ingredient you could serve in at least two visibly " +
          "different forms (age, preparation, temperature) without needing to explain anything verbally; " +
          "identify one fact about a product in your own context that is both useful and likely new to a " +
          "visitor, and one that is obvious and should be skipped.</p>",
      },
      {
        id: "m1-mat15",
        type: "case-study",
        title: "Case studies overview: learning objectives, key takeaways and reflection",
        note: "Real content — IVI D3.2 Module 1 Case Studies (version of 9 Nov 2026)",
        body: `<h4>Learning objectives</h4>
<ul>
<li>Explain how local ingredients, production methods, cultural traditions and territorial narratives contribute to the identity and perceived value of food products.</li>
<li>Analyse how seasonality, food reuse, social context, restaurant design and community practices can shape sustainable gastronomic and agritourism experiences.</li>
<li>Evaluate how storytelling, memory, sensory information, menu wording and production knowledge can influence visitor expectations and food perception.</li>
<li>Design a simple educational food or agritourism activity that combines local products, sustainability, sensory learning and responsible, evidence-based communication.</li>
</ul>
<p>Food can communicate much more than nutritional content. In tourism and gastronomy, a food product can become a way of encountering a landscape, a production system, a family history, a cultural practice or a local community. Research on food tourism shows that local foods can strengthen visitors' sense of connection with place, particularly when products are presented as part of a credible and meaningful local experience (Sims, 2009; Tsai, 2016). At the same time, food perception is not generated by taste alone. Flavour is multisensory, and expectations created before eating can affect how food and drink are evaluated (Piqueras-Fiszman &amp; Spence, 2015; Spence, 2015). This unit applies these ideas through six practical cases from Italy and Slovenia. The Caciocavallo case examines local production, transhumance and product storytelling. The Pancotto workshop shows how traditional food reuse and seasonality can become learning-by-doing activities. The Roseto case broadens the perspective from the individual to the social environment. Locanda Mammi illustrates how territory, family memory, local sourcing and waste reduction can shape a restaurant identity. The Istrian Wild Ale case explores local ingredients, spontaneous fermentation and small-scale production. Finally, Giuseppe Di Iorio's restaurant interview shows how menu design, seasonality, service, atmosphere and prior expectations can influence the customer experience before the first bite. Across this extra unit, students are asked to distinguish between three types of information: what can be directly observed, what is reported by a producer or lecturer, and what requires independent scientific or historical verification. This distinction is essential for responsible food communication. Stories can add value, but educational materials should not turn memories, traditions or promotional statements into scientific facts without evidence. The aim is therefore to combine territorial storytelling with critical thinking, sensory learning and transparent communication.</p>
<h4>Key takeaways and reflection</h4>
<h4>Key takeaways</h4>
<ul>
<li>Local food products communicate more than taste: ingredients, landscape, production methods, cultural practices and stories can all contribute to territorial identity.</li>
<li>A producer story is valuable evidence about how a producer understands a product, but it is not automatically proof of a historical or scientific claim.</li>
<li>Traditional reuse practices such as pancotto demonstrate that sustainability can be embedded in culinary heritage and learned through practice.</li>
<li>Seasonality can shape ingredients, menus, visitor activities and food-waste strategies.</li>
<li>Social context matters. The Roseto case is useful for thinking systemically, but it should not be presented as proof that social cohesion alone causes better cardiovascular health.</li>
<li>Memory, nostalgia and perceived authenticity can contribute to memorable food-tourism experiences, but authenticity should be communicated transparently rather than romanticised.</li>
<li>Spontaneous fermentation may involve complex microbial communities; 'local' and 'terroir' are related concepts but should not be treated as synonyms.</li>
<li>Food evaluation begins before tasting. Menus, prices, labels, websites, service and atmosphere can create expectations that become part of the experience.</li>
<li>Educational tastings are stronger when they separate observation from interpretation: first notice the product, then add contextual information and discuss what changes.</li>
<li>Responsible gastronomic communication is accurate, transparent and proportionate to the evidence.</li>
</ul>
<h4>Reflection questions</h4>
<ul>
<li>Think of one food product strongly associated with your own region. Which parts of its identity come from the product itself, and which come from stories or expectations surrounding it?</li>
<li>When does food storytelling become education, and when could it become misleading marketing?</li>
<li>Could a traditional leftover-based recipe be more effective for teaching sustainability than a lecture about food waste? Explain.</li>
<li>Which social factors in your own community influence how, where and with whom people eat?</li>
<li>What could make a family-history restaurant feel authentic without presenting an artificial or romanticised past?</li>
<li>Would knowing that a cheese is handmade, locally produced and aged for a long period change how you expect it to taste? Why?</li>
<li>Should visitors receive detailed information before a tasting or after it? What can be learned from each sequence?</li>
<li>How could a small producer communicate local identity without making claims that cannot be scientifically or historically substantiated?</li>
<li>How can menu wording prepare a visitor for a dish without manipulating them?</li>
<li>Design one visitor activity that combines sensory observation, local storytelling and a short evidence-checking exercise.</li>
</ul>`,
      },
      {
        id: "m1-mat16",
        type: "checklist",
        title: "Annex I – Practical checklist: designing an educational food tasting",
        note: "Real content — IVI D3.2 Module 1, Annex I",
        checklistItems: [
          "Before the tasting — Choose one clearly local product or ingredient.",
          "Before the tasting — Define one learning objective.",
          "Before the tasting — Identify what visitors are likely to know already.",
          "Before the tasting — Select one useful and novel piece of information.",
          "Before the tasting — Prepare only the sensory cues needed for the activity.",
          "Before the tasting — Check that sustainability or origin claims are specific and supportable.",
          "During the tasting — Invite observation before explanation.",
          "During the tasting — Direct attention to aroma, texture, flavour, appearance or preparation.",
          "During the tasting — Use comparison where possible.",
          "During the tasting — Keep background music and other distractions moderate.",
          "During the tasting — Explain the local producer, origin or practice in short, clear language.",
          "During the tasting — Ask one question that makes participants describe what they noticed.",
          "After the tasting — Give one practical takeaway.",
          "After the tasting — Offer a recipe, product, short guide or memory cue.",
          "After the tasting — Connect the tasting with a sustainable behaviour.",
          "After the tasting — Ask what participants learned.",
          "After the tasting — Record what information was confusing or unnecessary for future improvement."
        ],
      },
      worksheetMaterialM1("m1-mat17", "Annex II – Worksheet: food choice and behaviour-change planner", [
        "Product or food experience",
        "Target visitor",
        "Current behaviour",
        "Desired behaviour",
        "Main barrier",
        "Immediate driver: cost, taste, habit, brand, origin, other",
        "Useful information the visitor may not know",
        "Sensory or practical activity",
        "Local/community connection",
        "Take-home action",
        "What part of the experience is most likely to change attention or understanding, and why?"
      ]),
      {
        id: "m1-mat18",
        type: "recommended-links",
        title: "Annexes III–VI – Further reading: articles, books, films and podcasts",
        note: "Real content — IVI D3.2 Module 1, Annexes III–VI",
        body: `<h4>Further peer-review articles</h4>
<ul>
<li>Berridge, K. C. (2009). ‘Liking’ and ‘wanting’ food rewards: Brain substrates and roles in eating disorders. Physiology &amp; Behavior, 97(5), 537–550. <a href="https://doi.org/10.1016/j.physbeh.2009.02.044" target="_blank" rel="noopener">https://doi.org/10.1016/j.physbeh.2009.02.044</a></li>
<li>McClure, S. M., Li, J., Tomlin, D., Cypert, K. S., Montague, L. M., &amp; Montague, P. R. (2004). Neural correlates of behavioral preference for culturally familiar drinks. Neuron, 44(2), 379–387. <a href="https://doi.org/10.1016/j.neuron.2004.09.019" target="_blank" rel="noopener">https://doi.org/10.1016/j.neuron.2004.09.019</a></li>
<li>Grabenhorst, F., Rolls, E. T., &amp; Bilderbeck, A. (2008). How cognition modulates affective responses to taste and flavor: Top-down influences on the orbitofrontal and pregenual cingulate cortices. Cerebral Cortex, 18(7), 1549–1559. <a href="https://doi.org/10.1093/cercor/bhm185" target="_blank" rel="noopener">https://doi.org/10.1093/cercor/bhm185</a></li>
<li>Köster, E. P. (2009). Diversity in the determinants of food choice: A psychological perspective. Food Quality and Preference, 20(2), 70–82. <a href="https://doi.org/10.1016/j.foodqual.2007.11.002" target="_blank" rel="noopener">https://doi.org/10.1016/j.foodqual.2007.11.002</a></li>
<li>Smeets, P. A. M., Charbonnier, L., van Meer, F., van der Laan, L. N., &amp; Spetter, M. S. (2012). Food-induced brain responses and eating behaviour. Proceedings of the Nutrition Society, 71(4), 511–520. <a href="https://doi.org/10.1017/S0029665112000808" target="_blank" rel="noopener">https://doi.org/10.1017/S0029665112000808</a></li>
<li>Ellis, A., Park, E., Kim, S., &amp; Yeoman, I. (2018). What is food tourism? Tourism Management, 68, 250–263. <a href="https://doi.org/10.1016/j.tourman.2018.03.025" target="_blank" rel="noopener">https://doi.org/10.1016/j.tourman.2018.03.025</a></li>
<li>Björk, P., &amp; Kauppinen-Räisänen, H. (2016). Local food: A source for destination attraction. International Journal of Contemporary Hospitality Management, 28(1), 177–194. <a href="https://doi.org/10.1108/IJCHM-05-2014-0214" target="_blank" rel="noopener">https://doi.org/10.1108/IJCHM-05-2014-0214</a></li>
<li>Everett, S., &amp; Aitchison, C. (2008). The role of food tourism in sustaining regional identity: A case study of Cornwall, South West England. Journal of Sustainable Tourism, 16(2), 150–167. <a href="https://doi.org/10.2167/jost696.0" target="_blank" rel="noopener">https://doi.org/10.2167/jost696.0</a></li>
<li>Reynolds, C., Goucher, L., Quested, T., Bromley, S., Gillick, S., Wells, V. K., Evans, D., Koh, L., Kanyama, A. C., Katzeff, C., Svenfelt, Å., &amp; Jackson, P. (2019). Review: Consumption-stage food waste reduction interventions – What works and how to design better interventions. Food Policy, 83, 7–27. <a href="https://doi.org/10.1016/j.foodpol.2019.01.009" target="_blank" rel="noopener">https://doi.org/10.1016/j.foodpol.2019.01.009</a></li>
<li>Cadario, R., &amp; Chandon, P. (2020). Which healthy eating nudges work best? A meta-analysis of field experiments. Marketing Science, 39(3), 465–486. <a href="https://doi.org/10.1287/mksc.2018.1128" target="_blank" rel="noopener">https://doi.org/10.1287/mksc.2018.1128</a></li>
<li>Food and Agriculture Organization of the United Nations. (2019). The state of food and agriculture 2019: Moving forward on food loss and waste reduction. <a href="https://doi.org/10.4060/CA6030EN" target="_blank" rel="noopener">https://doi.org/10.4060/CA6030EN</a></li>
</ul>
<h4>Recommended books</h4>
<ul>
<li>Shepherd, G. M. (2011). Neurogastronomy: How the brain creates flavor and why it matters. Columbia University Press.</li>
<li>Spence, C., &amp; Piqueras-Fiszman, B. (2014). The perfect meal: The multisensory science of food and dining. Wiley-Blackwell.</li>
<li>Shepherd, R., &amp; Raats, M. (Eds.). (2006). The psychology of food choice. CABI.</li>
<li>Montanari, M. (2006). Food is culture (A. Sonnenfeld, Trans.). Columbia University Press.</li>
<li>Hall, C. M., Sharples, L., Mitchell, R., Macionis, N., &amp; Cambourne, B. (Eds.). (2003). Food tourism around the world: Development, management and markets. Butterworth-Heinemann.</li>
<li>Prescott, J. (2012). Taste matters: Why we like the foods we do. Reaktion Books.</li>
<li>Schatzker, M. (2015). The Dorito effect: The surprising new truth about food and flavor. Simon &amp; Schuster.</li>
<li>Pollan, M. (2013). Cooked: A natural history of transformation. Penguin Press.</li>
</ul>
<h4>Recommended films and documentary series</h4>
<ul>
<li>Gelb, D. (Director). (2011). Jiro dreams of sushi [Documentary film]. Magnolia Pictures.</li>
<li>Chef’s Table. (2015–present). [Documentary series]. Netflix.</li>
<li>Salt Fat Acid Heat. (2018). [Documentary limited series]. Netflix.</li>
<li>Cooked. (2016). [Documentary limited series]. Netflix.</li>
<li>The Mind of a Chef. (2012–2017). [Television documentary series]. PBS.</li>
<li>Chester, J. (Director). (2018). The biggest little farm [Documentary film]. FarmLore Films.</li>
<li>Rawal, S. (Director). (2020). Gather [Documentary film]. First Nations Development Institute / Illumine Running.</li>
<li>Dweck, M., &amp; Kershaw, G. (Directors). (2020). The truffle hunters [Documentary film]. Sony Pictures Classics.</li>
<li>Baldwin, G. (Director). (2014). Just eat it: A food waste story [Documentary film]. Peg Leg Films.</li>
</ul>
<h4>Recommended podcasts</h4>
<ul>
<li>Graber, C., &amp; Twilley, N. (Hosts). (2014–present). Gastropod [Audio podcast].</li>
<li>BBC Radio 4. (n.d.). The Food Programme [Radio programme / podcast].</li>
<li>American Public Media. (n.d.). The Splendid Table [Audio podcast].</li>
<li>Heritage Radio Network. (n.d.). A Taste of the Past [Audio podcast].</li>
<li>BBC World Service. (n.d.). The Food Chain [Audio podcast].</li>
</ul>`,
      },
    ],
    references: [
      "D3.2 — Scripts, audioguides and educational materials: Module 1, Neurosciences of Food — scripts, learning material and annexes (Igor Vitale International srl / IVI, version of 9 Nov 2026)",
      "D3.2 Module 1 — Proficiency Test (Igor Vitale International srl / IVI)",
      "Bråtå, H. O. (2017). Local traditions as a means for commercial production of historical beers: The case of Vossaøl, Norway. Norsk Geografisk Tidsskrift–Norwegian Journal of Geography, 71(5), 301–312. https://doi.org/10.1080/00291951.2017.1395909",
      "Campos, A., Port, J. D., & Acosta, A. (2022). Integrative hedonic and homeostatic food intake regulation by the central nervous system: Insights from neuroimaging. Brain Sciences, 12(4), 431. https://doi.org/10.3390/brainsci12040431",
      "Cruwys, T., Bevelander, K. E., & Hermans, R. C. J. (2015). Social modeling of eating: A review of when and why social influence affects food intake and choice. Appetite, 86, 3–18. https://doi.org/10.1016/j.appet.2014.08.035",
      "Dhir, A., Talwar, S., Kaur, P., & Malibari, A. (2020). Food waste in hospitality and food services: A systematic literature review and framework development approach. Journal of Cleaner Production, 270, 122861. https://doi.org/10.1016/j.jclepro.2020.122861",
      "Dysvik, A., La Rosa, S. L., De Rouck, G., Rukke, E.-O., Westereng, B., & Wicklund, T. (2020). Microbial dynamics in traditional and modern sour beer production. Applied and Environmental Microbiology, 86(14), e00566-20. https://doi.org/10.1128/AEM.00566-20",
      "Egolf, B., Lasker, J., Wolf, S., & Potvin, L. (1992). The Roseto effect: A 50-year comparison of mortality rates. American Journal of Public Health, 82(8), 1089–1092. https://doi.org/10.2105/AJPH.82.8.1089",
      "Enax, L., Krapp, V., Piehl, A., & Weber, B. (2015). Effects of social sustainability signaling on neural valuation signals and taste-experience of food products. Frontiers in Behavioral Neuroscience, 9, 247. https://doi.org/10.3389/fnbeh.2015.00247",
      "European Commission. (2020). A Farm to Fork Strategy for a fair, healthy and environmentally-friendly food system (COM(2020) 381 final). https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:52020DC0381",
      "Filimonau, V., Sezerel, H., Ashton, M., Kubal-Czerwińska, M., Bhaskara, G. I., & Ermolaev, V. A. (2024). How chefs develop the practice to manage food waste in professional kitchens. International Journal of Hospitality Management, 119, 103712. https://doi.org/10.1016/j.ijhm.2024.103712",
      "Hare, T. A., Camerer, C. F., & Rangel, A. (2009). Self-control in decision-making involves modulation of the vmPFC valuation system. Science, 324(5927), 646–648. https://doi.org/10.1126/science.1168450",
      "Hare, T. A., Malmaud, J., & Rangel, A. (2011). Focusing attention on the health aspects of foods changes value signals in vmPFC and improves dietary choice. Journal of Neuroscience, 31(30), 11077–11087. https://doi.org/10.1523/JNEUROSCI.6383-10.2011",
      "Holt-Lunstad, J. (2022). Social connection as a public health issue: The evidence and a systemic framework for prioritizing the ‘social’ in social determinants of health. Annual Review of Public Health, 43, 193–213. https://doi.org/10.1146/annurev-publhealth-052020-110732",
      "Holt-Lunstad, J., Smith, T. B., & Layton, J. B. (2010). Social relationships and mortality risk: A meta-analytic review. PLOS Medicine, 7(7), e1000316. https://doi.org/10.1371/journal.pmed.1000316",
      "Li, X., Kong, W. H., & Yang, F. X. (2021). Authentic food experiences bring us back to the past: An investigation of a local food night market. Journal of Travel & Tourism Marketing, 38(3), 233–246. https://doi.org/10.1080/10548408.2021.1902910",
      "Motoki, K., & Suzuki, S. (2020). Extrinsic factors underlying food valuation in the human brain. Frontiers in Behavioral Neuroscience, 14, 131. https://doi.org/10.3389/fnbeh.2020.00131",
      "Papargyropoulou, E., Lozano, R., Steinberger, J. K., Wright, N., & Ujang, Z. B. (2014). The food waste hierarchy as a framework for the management of food surplus and food waste. Journal of Cleaner Production, 76, 106–115. https://doi.org/10.1016/j.jclepro.2014.04.020",
      "Piqueras-Fiszman, B., & Spence, C. (2015). Sensory expectations based on product-extrinsic food cues: An interdisciplinary review of the empirical evidence and theoretical accounts. Food Quality and Preference, 40, 165–179. https://doi.org/10.1016/j.foodqual.2014.09.013",
      "Plassmann, H., O’Doherty, J., Shiv, B., & Rangel, A. (2008). Marketing actions can modulate neural representations of experienced pleasantness. Proceedings of the National Academy of Sciences of the United States of America, 105(3), 1050–1054. https://doi.org/10.1073/pnas.0706929105",
      "Sims, R. (2009). Food, place and authenticity: Local food and the sustainable tourism experience. Journal of Sustainable Tourism, 17(3), 321–336. https://doi.org/10.1080/09669580802359293",
      "Spence, C. (2015a). Multisensory flavor perception. Cell, 161(1), 24–35. https://doi.org/10.1016/j.cell.2015.03.007",
      "Spence, C. (2015b). Leading the consumer by the nose: On the commercialization of olfactory design for the food and beverage sector. Flavour, 4, Article 31. https://doi.org/10.1186/s13411-015-0041-1",
      "Sthapit, E., Björk, P., & Coudounaris, D. N. (2017). Emotions elicited by local food consumption, memories, place attachment and behavioural intentions. Anatolia, 28(3), 363–380. https://doi.org/10.1080/13032917.2017.1322111",
      "Timothy, D. J., & Ron, A. S. (2013). Understanding heritage cuisines and tourism: Identity, image, authenticity, and change. Journal of Heritage Tourism, 8(2–3), 99–104. https://doi.org/10.1080/1743873X.2013.767818",
      "Tsai, C.-T. S. (2016). Memorable tourist experiences and place attachment when consuming local food. International Journal of Tourism Research, 18(6), 536–548. https://doi.org/10.1002/jtr.2070",
      "UNESCO. (2023). Transhumance, the seasonal droving of livestock. Representative List of the Intangible Cultural Heritage of Humanity. https://ich.unesco.org/en/RL/transhumance-the-seasonal-droving-of-livestock-01964",
      "Uzun, P., Serrapica, F., Masucci, F., Barone, C. M. A., Yildiz, H., Grasso, F., & Di Francia, A. (2020). Diversity of traditional Caciocavallo cheeses produced in Italy. International Journal of Dairy Technology, 73(1), 234–243. https://doi.org/10.1111/1471-0307.12640",
      "Van Holle, A., Muylle, H., Haesaert, G., Naudts, D., De Keukeleire, D., Roldán-Ruiz, I., & Van Landschoot, A. (2021). Relevance of hop terroir for beer flavour. Journal of the Institute of Brewing, 127(3), 238–247. https://doi.org/10.1002/jib.648",
      "Zhang, X., Liu, Y., Gu, Y., Wang, S., & Chen, H. (2020). Red for ‘Stop’: ‘Traffic-light’ nutrition labels decrease unhealthy food choices by increasing activity and connectivity in the frontal lobe. Nutrients, 12(1), 128. https://doi.org/10.3390/nu12010128",
    ],
  },  {
    id: "m2",
    title: "Module 2: Cultural sustainability of food through Food Labels (UCSC)",
    owner: "UCSC",
    intro:
      "This module looks at food labels as a tool of cultural sustainability: a legally regulated channel through " +
      "which producers tell consumers — and visitors — what a food is, where it comes from and how it was made. " +
      "Based on UCSC lectures, it explains the principle of transparency in agri-food communication and the EU " +
      "Food Information to Consumers (FIC) Regulation, takes a food label apart section by section, and shows " +
      "what producers are forbidden from claiming, including greenwashing. It then introduces the EU quality " +
      "schemes (PDO, PGI and TSG) that protect traditional products as collective rural heritage, and shows how " +
      "transparent labels and geographical indications build visitor trust and drive gastronomic and rural " +
      "tourism. Two producer stories from Monferrato (Italy) and a practical label audit bring the rules to " +
      "life.",
    lessons: [
      {
        id: "m2-l1",
        title: "2.1 The anatomy of a food label",
        content: `<h3>Learning objectives</h3>
<ul>
<li>read a food label as a legal document, distinguishing the marketing "front of pack" from the regulated "back of pack";</li>
<li>explain the rationale behind the ingredient order, allergen highlighting, the QUID rule, the per-100 g nutrition table and date marking;</li>
<li>describe how origin labelling and certified logos guide sustainable choices;</li>
<li>identify claims that are allowed, and those that are banned (medical claims, misleading imagery, "special characteristics", greenwashing).</li>
</ul>

<h3>The label as a battleground</h3>
<p>In the European Union a label is not just packaging: it is a highly regulated legal document, where the
producer's wish to market the product meets the regulator's duty to protect the consumer. Every word, number and
image on it is the result of legislation.</p>

<h3>Front of pack vs. back of pack</h3>
<ul>
<li><strong>Front of pack (FOP) — the "hook".</strong> Designed for quick scanning (1–3 seconds on a shelf): brand, the legal name of the food, appetising pictures and the main marketing claims. It must still be truthful.</li>
<li><strong>Back of pack (BOP) — the "truth".</strong> The highly regulated, technical zone with the mandatory declarations: ingredients, nutrition, origin.</li>
</ul>
<p>The rule for reading a label is simple: <strong>whatever the front promises, the back must prove</strong>. If you
only read the front, you are reading an advertisement; if you read the back, you are reading the legal reality.</p>
<div class="micro-quiz-slot" data-micro-quiz-id="m2-l1-mq1"></div>

<h3>Unpacking the ingredients</h3>
<table>
<thead><tr><th>Rule</th><th>Rationale</th></tr></thead>
<tbody>
<tr><td>Ingredients are listed in <strong>descending order of weight</strong>.</td><td>Prevents "filler deception": if a "Hazelnut Cocoa Spread" lists sugar and palm oil first, or a "Premium Beef Stew" lists water and potatoes before beef, the consumer instantly sees the true composition.</td></tr>
<tr><td>The <strong>14 major allergens</strong> are visually emphasised (bold, capitals) in the ingredient list.</td><td>Public health: someone with a severe peanut or gluten allergy needs an immediate visual cue, not scientific names.</td></tr>
<tr><td><strong>QUID</strong> (Quantitative Ingredient Declaration): if an ingredient is highlighted in words or pictures (e.g. "With Real Strawberries"), its exact percentage must be stated.</td><td>Stops a product from implying it is fruit-rich when it contains 1% real fruit.</td></tr>
</tbody>
</table>

<h3>Nutrition tables and dates</h3>
<p>The mandatory nutrition declaration — energy, fat, saturates, carbohydrate, sugars, protein and salt — is always
given <strong>per 100 g or 100 ml</strong>. If companies gave values only per "serving", they could make the serving
unrealistically small; per-100 g values let a consumer compare a 250 g bag of chips directly with a 50 g snack bar.</p>
<ul>
<li><strong>"Use by"</strong> — a strict safety deadline for highly perishable foods such as raw meat.</li>
<li><strong>"Best before"</strong> — a quality indicator: the food is safe after this date but may lose flavour or texture.</li>
</ul>
<p>Distinguishing safety from quality is a key EU strategy against household food waste: misunderstanding these
dates causes millions of tonnes of safe food to be thrown away every year.</p>

<h3>How labels power the green transition</h3>
<p>Consumers who want to buy sustainably need verified data. <strong>Country of origin</strong> lets them choose
local, seasonal food and reduce "food miles". The <strong>EU Organic logo</strong> (the green leaf made of stars)
guarantees strict environmental rules — no synthetic pesticides, high animal welfare, biodiversity protection — and
<strong>certified eco-labels</strong> such as MSC (sustainable fishing) or Fairtrade turn an invisible supply chain
into a simple visual cue. The label acts as a trusted proxy for the consumer's values.</p>

<h3>Authorised claims and voluntary transparency</h3>
<ul>
<li><strong>Nutrition claims</strong> (Regulation (EC) No 1924/2006) are allowed only above legally defined thresholds — e.g. "low fat" means less than 3 g of fat per 100 g.</li>
<li><strong>Health claims</strong> must be pre-authorised by the European Food Safety Authority (EFSA), e.g. "Calcium is needed for the maintenance of normal bones".</li>
<li><strong>Voluntary transparency</strong> is encouraged: QR codes showing the farmer's story, the exact farm or a verified carbon footprint — as long as the information is accurate and does not clutter the mandatory information.</li>
</ul>

<h3>The "don'ts": misleading messages and greenwashing</h3>
<ul>
<li><strong>Medical claims are banned</strong> — food is not medicine; a food may not claim to prevent, treat or cure a disease ("cures arthritis").</li>
<li><strong>Misleading imagery is banned</strong> — no pictures of fresh peaches on an iced tea that contains only synthetic peach flavouring.</li>
<li><strong>Suggesting unique characteristics is banned</strong> — labelling apples "Fat-Free" or plain water "Gluten-Free" implies other similar products differ when they do not.</li>
<li><strong>Greenwashing is banned</strong> — vague, unsubstantiated terms such as "100% Eco" or "Climate Friendly", or a green-painted pack, without official, scientifically backed certification.</li>
</ul>

<h3>Key takeaways</h3>
<ul>
<li>The label is a legal contract between producer and consumer.</li>
<li>Mandatory information exists to protect health and prevent economic deception.</li>
<li>Strict rules against misleading claims and greenwashing let consumers trust the sustainability and nutrition data they pay for.</li>
</ul>

<h3>Self-check</h3>
<ul>
<li>Why is the ingredient list ordered by weight?</li>
<li>When does the QUID rule apply?</li>
<li>What is the difference between "use by" and "best before"?</li>
<li>Give two examples of banned claims.</li>
</ul>
`,
        aiSummaryPrompt:
          "Write a short summary (100–150 words): explain the difference between the front and the back of a " +
          "food pack, and describe two rules (e.g. ingredient order, allergens, QUID, per-100 g nutrition, date " +
          "marking) with the reason the law requires each.",
        microQuizzes: [
          {
            id: "m2-l1-mq1",
            question: "According to the lecture, where on a food pack does \"the truth\" live?",
            options: [
              "On the back of pack, in the regulated mandatory declarations",
              "On the front of pack, next to the brand name",
              "In the product photograph",
              "In the price label on the shelf",
            ],
            correctIndex: 0,
          },
        ],
        video: {
          youtubeId: "cdZjNwPuvNA",
          checkpoints: [
            {
              id: "m2-l1-cp1",
              atSeconds: 168,
              question: {
                id: "m2-l1-cp1-q",
                question: "According to the lecture, what must be bolded or capitalised on an EU food label?",
                options: [
                  "The price of the product",
                  "The 14 major allergens",
                  "The manufacturer's name",
                  "The country where the packaging was made",
                ],
                correctIndex: 1,
              },
            },
            {
              id: "m2-l1-cp2",
              atSeconds: 361,
              question: {
                id: "m2-l1-cp2-q",
                question: "Which voluntary transparency tool does the lecture mention — e.g. a code that reveals the exact farm of origin?",
                options: [
                  "A QR code linked to farm/carbon-footprint data",
                  "A hologram on the label",
                  "The producer's signature on the pack",
                  "An EAN barcode",
                ],
                correctIndex: 0,
              },
            },
          ],
        },
      },
      {
        id: "m2-l2",
        title: "2.2 Decoding the EU food label",
        content: `<h3>Learning objectives</h3>
<ul>
<li>state the three objectives of EU food labelling law under the FIC Regulation;</li>
<li>list the mandatory particulars of an EU food label;</li>
<li>explain how origin labelling, the EU Organic logo and regulated eco-labels support sustainable choices;</li>
<li>explain how a transparent label becomes a storytelling and trust tool for rural producers and agritourism.</li>
</ul>

<h3>The foundation of consumer trust</h3>
<p>EU food labelling is governed by <strong>Regulation (EU) No 1169/2011 on Food Information to Consumers
(FIC)</strong>. It rests on the principle that consumers have a fundamental right to know what they are eating, and
it has three objectives:</p>
<ul>
<li><strong>Safety</strong> — protecting health, e.g. through allergen information and safe consumption dates;</li>
<li><strong>Transparency</strong> — preventing misleading practices or fraud about what a product is and where it comes from;</li>
<li><strong>Informed choice</strong> — giving consumers the data to align purchases with dietary, ethical and environmental values.</li>
</ul>
<p>The information must be visible, legible (with strict minimum font sizes) and indelible — not hidden in
microscopic text.</p>

<h3>The non-negotiable core data</h3>
<ul>
<li><strong>Name of the food</strong> — the legal or customary name, not just a marketing brand: a "chocolate-flavoured vegetable fat spread" must say so.</li>
<li><strong>List of ingredients</strong> — in descending order of weight, with specific rules for compound ingredients and additives.</li>
<li><strong>Allergens</strong> — the 14 major allergens (e.g. nuts, gluten, dairy, soy) emphasised in bold, italics or capitals within the ingredient list.</li>
<li><strong>Net quantity</strong> — the exact weight or volume.</li>
<li><strong>Nutrition declaration</strong> — energy, fat, saturates, carbohydrate, sugars, protein and salt per 100 g/100 ml, so products can be compared side by side.</li>
<li><strong>Date of minimum durability</strong> — "use by" (highly perishable, safety risk) or "best before" (quality indicator, safe after the date).</li>
<li><strong>Country of origin / place of provenance</strong> — mandatory for fresh meat, olive oil, honey and fresh produce, and whenever its omission would mislead the consumer.</li>
<li><strong>Conditions of use and storage</strong> — instructions for safe handling.</li>
</ul>
<div class="micro-quiz-slot" data-micro-quiz-id="m2-l2-mq1"></div>

<h3>Labels as tools for sustainability</h3>
<p>You cannot make a green choice if you are kept in the dark. If a consumer in Italy sees that garlic comes from a
neighbouring region rather than from across the globe, they can choose the local option and reduce food miles and
carbon emissions. The <strong>EU Organic logo</strong> guarantees strict environmental practices, animal welfare and
restricted use of pesticides and fertilisers, and voluntary environmental labels (carbon footprint, Fairtrade,
sustainable fishing) are guided by strict EU anti-greenwashing rules — so that when consumers pay a premium for a
sustainable product, their money really supports sustainable agriculture.</p>

<h3>Beyond the badge: the label as a rural storytelling tool</h3>
<p>Geographical indications such as PDO and PGI (Lesson 2.3) are not the only tools a small rural producer has. The
mandatory data on a standard label is not "red tape" — it is a <strong>verified résumé</strong> of the product:</p>
<ul>
<li>a short ingredient list highlights the purity and farm-to-table nature of a rural product;</li>
<li>clear origin labelling, even without a PDO/PGI, links the product to a specific landscape the visitor can see;</li>
<li>production methods such as "cold-pressed" or "stone-ground" validate the artisanal skills of the rural host.</li>
</ul>

<h3>Transparency and the farm visitor</h3>
<p>The heart of rural tourism is trust. Labels let tourists cross-check what they see on the farm with the official
product data; open labelling invites questions and dialogue between farmer and visitor; producers who go beyond the
minimum practise an <strong>"open-book" policy</strong> that signals honesty and pride. If the label matches the
reality of the farm visit, trust is solidified — and the visitor keeps buying the product online or in shops long
after the holiday ends, becoming a lifelong "brand ambassador".</p>

<h3>Key takeaways</h3>
<ul>
<li>EU labelling laws ensure safety, transparency and fairness.</li>
<li>Clear information lets consumers drive demand towards sustainable and ethical food systems.</li>
<li>Transparent labels and geographical indications protect rural heritage and are a catalyst for rural tourism.</li>
</ul>

<h3>Self-check</h3>
<ul>
<li>What are the three objectives of the FIC Regulation?</li>
<li>For which products is the country of origin mandatory?</li>
<li>How can a standard label act as a "verified résumé" for a farm product?</li>
</ul>
`,
        aiSummaryPrompt:
          "Write a short summary (100–150 words): name the three objectives of EU labelling law and explain how a " +
          "transparent label can build trust between a rural producer and a farm visitor.",
        microQuizzes: [
          {
            id: "m2-l2-mq1",
            question: "When is the country of origin mandatory on an EU label, besides fresh meat, olive oil, honey and fresh produce?",
            options: [
              "Whenever its omission would mislead the consumer",
              "Only when the product is exported outside the EU",
              "Only for organic products",
              "Never — it is always voluntary",
            ],
            correctIndex: 0,
          },
        ],
        video: {
          youtubeId: "AKSFlA7IE4Q",
          checkpoints: [
            {
              id: "m2-l2-cp1",
              atSeconds: 168,
              question: {
                id: "m2-l2-cp1-q",
                question: "According to the lecture, what must a label state about the food itself — something a producer cannot simply \"invent\"?",
                options: [
                  "Its legal name",
                  "The recommended retail price",
                  "The producer's logo",
                  "The company's founding date",
                ],
                correctIndex: 0,
              },
            },
            {
              id: "m2-l2-cp2",
              atSeconds: 270,
              question: {
                id: "m2-l2-cp2-q",
                question: "According to the lecture, why does origin labelling matter to a consumer (e.g. garlic from a local region instead of from across the world)?",
                options: [
                  "It lets them choose the local option and reduce food miles / their carbon footprint",
                  "It is only legally required for exported products",
                  "It affects the VAT rate",
                  "It has no practical significance",
                ],
                correctIndex: 0,
              },
            },
          ],
        },
      },
      {
        id: "m2-l3",
        title: "2.3 Geographical indications (PDO/PGI) and rural tourism",
        content: `<h3>Learning objectives</h3>
<ul>
<li>explain how a geographical indication (GI) is registered and who owns it;</li>
<li>distinguish PDO, PGI and TSG and give examples of each;</li>
<li>explain the economic value of GIs for producers and rural communities;</li>
<li>compare GIs with trademarks, certification marks and territorial brands;</li>
<li>describe how GIs drive gastronomic and rural tourism.</li>
</ul>

<h3>Establishing authenticity</h3>
<p>In Europe food is not just a commodity; it is cultural heritage. GIs turn a product's name into a legally
protected asset. The legal basis is <strong>Regulation (EU) No 1151/2012</strong> (with the 2024 updates). A GI is
born from the producers themselves:</p>
<ol>
<li><strong>Producer group</strong> — producers agree on a <em>product specification</em>, the rules detailing exactly how the product is made;</li>
<li><strong>National phase</strong> — the Member State reviews the application;</li>
<li><strong>European phase</strong> — the European Commission checks compliance and handles oppositions.</li>
</ol>
<p>Once registered, the name is protected across the EU and often globally through trade deals.
<strong>Collective ownership</strong> is the crucial point: no single company owns "Prosciutto di Parma" — it is a
right of every producer in the region who follows the code.</p>

<h3>PDO, PGI and TSG</h3>
<table>
<thead><tr><th>Scheme</th><th>Core definition</th><th>Link to geography</th><th>Examples</th></tr></thead>
<tbody>
<tr><td><strong>PDO</strong> — Protected Designation of Origin</td><td>Food produced, processed and prepared in a specific area using recognised know-how</td><td>100% of the chain: raw materials and every production step take place in the defined region</td><td>Parmigiano Reggiano, Kalamata olive oil, Roquefort</td></tr>
<tr><td><strong>PGI</strong> — Protected Geographical Indication</td><td>Food with a quality, reputation or other characteristic attributable to its origin</td><td>At least one stage of production, processing or preparation takes place in the area</td><td>Aceto Balsamico di Modena, Schwarzwälder Schinken, Bayerisches Bier, Scottish salmon</td></tr>
<tr><td><strong>TSG</strong> — Traditional Speciality Guaranteed</td><td>Safeguards a traditional recipe, production method or craftsmanship</td><td>Method-based: not tied to a place</td><td>Pizza Napoletana, Mozzarella, Jamón Serrano</td></tr>
</tbody>
</table>
<p>PDO and PGI protect the link to the land; TSG protects the know-how itself — a TSG pizza can be made in another
city, as long as it follows the traditional technique.</p>
<div class="micro-quiz-slot" data-micro-quiz-id="m2-l3-mq1"></div>

<h3>Why GIs matter for producers</h3>
<ul>
<li><strong>Premium pricing</strong> — consumers pay significantly more for a guaranteed origin; GIs prevent a "race to the bottom" in which producers must cut quality to cut prices.</li>
<li><strong>Market protection</strong> — legal tools against "evocation", when a generic product uses a name that sounds like a protected one.</li>
<li><strong>Local reinvestment</strong> — the added value stays in the area, supporting small farmers who could not compete on price alone, sustaining jobs and preventing depopulation.</li>
<li><strong>Export power</strong> — GIs account for roughly 15% of total EU food and drink exports.</li>
</ul>

<h3>A global comparison</h3>
<p>Many countries outside the EU, such as the USA and Australia, traditionally use <strong>collective trademarks or
certification marks</strong> instead of GIs. A trademark is private property that must be renewed; a GI is a
public, collective asset — "like a monument" — that lasts as long as the link to the land exists. Many regions also
create <strong>territorial brands</strong> (e.g. "Made in Tuscany"): useful for marketing, but not the legal
"fortress" against imitation that a PDO provides.</p>

<h3>From the plate to the place</h3>
<p>A GI is <strong>the best marketing brochure a rural area can have</strong>. It gives a region a face — Chianti,
Champagne — and turns food into a cultural ambassador: a PDO cheese on a supermarket shelf in Berlin or Paris
represents a small village in Greece or Italy. Consumers who trust and love a product travel to see where it is
made, which creates agritourism synergies: direct sales at the farm gate, educational tours of wineries and dairies,
tasting rooms, farm stays and festivals dedicated to protected products. The result is a <strong>virtuous
cycle</strong>: label trust → product discovery → tourism → economic investment in rural areas that might
otherwise face depopulation.</p>

<h3>Key takeaways</h3>
<ul>
<li>GIs are more than labels: they are tools for economic resilience and cultural preservation.</li>
<li>They allow traditional products to survive in a globalised market.</li>
<li>The label is a consumer's shortcut to quality and ethics — "a promise of history, quality and place".</li>
</ul>

<h3>Self-check</h3>
<ul>
<li>Who writes the product specification of a GI, and who owns the protected name?</li>
<li>What is the difference between PDO and PGI? What does TSG protect?</li>
<li>Why is a GI described as "the best marketing brochure a rural area can have"?</li>
</ul>
`,
        aiSummaryPrompt:
          "Write a short summary (100–150 words): explain the difference between PDO, PGI and TSG with one example " +
          "each, and describe how a geographical indication can attract tourists to a rural area.",
        microQuizzes: [
          {
            id: "m2-l3-mq1",
            question: "Which scheme protects a traditional recipe or method rather than a place?",
            options: [
              "TSG — Traditional Speciality Guaranteed",
              "PDO — Protected Designation of Origin",
              "PGI — Protected Geographical Indication",
              "A territorial brand such as \"Made in Tuscany\"",
            ],
            correctIndex: 0,
          },
        ],
        video: {
          youtubeId: "t9lKXrs3Ew4",
          checkpoints: [
            {
              id: "m2-l3-cp1",
              atSeconds: 103,
              question: {
                id: "m2-l3-cp1-q",
                question: "What does a PDO (Protected Designation of Origin) require, according to the lecture?",
                options: [
                  "That the whole process — from raw materials to final ageing — happens within the region",
                  "That the product holds an international patent",
                  "That only one specific company may make it",
                  "That it is cheaper than competing products",
                ],
                correctIndex: 0,
              },
            },
            {
              id: "m2-l3-cp2",
              atSeconds: 236,
              question: {
                id: "m2-l3-cp2-q",
                question: "How does the lecture describe a geographical indication in relation to tourism?",
                options: [
                  "As the best marketing brochure a rural area can have",
                  "As an obstacle to tourism development",
                  "As a tool used exclusively for online sales",
                  "As something unrelated to tourism",
                ],
                correctIndex: 0,
              },
            },
          ],
        },
      },
      {
        id: "m2-l4",
        title: "2.4 The principle of transparency in food communication",
        content: `<h3>Learning objectives</h3>
<ul>
<li>define transparency in agri-food commercial communication and explain the "trust deficit" it addresses;</li>
<li>explain traceability and the EU's Farm to Fork vision;</li>
<li>describe the core rules of the FIC Regulation, including Article 7;</li>
<li>identify the EU rules that ban misleading and unfair practices, including greenwashing;</li>
<li>explain the "Brussels Effect" and the future of digital transparency.</li>
</ul>

<h3>Why transparency matters</h3>
<p>Historically, the producer–consumer relationship suffered from <strong>information asymmetry</strong>: the
producer knew everything about the product and the consumer very little. Transparency means providing clear,
accurate and accessible information about what a product is, where it comes from and how it was made. Because global
supply chains separate consumers physically and psychologically from farms, a <strong>trust deficit</strong> arises —
and transparency is the bridge. Its goal is to empower consumers to make health, ethical and environmental choices,
not choices based on price alone. Today it is not just an ethical choice: it is a legal requirement.</p>

<h3>The EU's vision for food transparency</h3>
<p>EU citizens expect high standards of safety, quality and animal welfare, shaped by past crises such as the
<strong>BSE ("mad cow") outbreak</strong> in the 1990s. This led to a foundational rule:
<strong>traceability</strong> — every food business must be able to trace its ingredients <em>one step back</em> to
the supplier and <em>one step forward</em> to the buyer. Today transparency is guided by the <strong>Farm to Fork
Strategy</strong>, at the heart of the European Green Deal, which aims for fair, healthy and environmentally friendly
food systems. The core philosophy: <strong>the consumer has a fundamental right to know</strong>.</p>

<h3>Food Information to Consumers: the cornerstone law</h3>
<p><strong>Regulation (EU) No 1169/2011 (FIC)</strong> consolidates EU food labelling rules. Its
<strong>Article 7</strong> states that food information must not be misleading as to the characteristics, nature,
identity, properties or composition of a food; its quantity, durability, country of origin or place of provenance;
or its method of manufacture or production. A producer may not suggest special characteristics that all similar
foods share. And it is not enough for information to exist: it must be accurate, clear and easy to understand —
hiding it in microscopic text or masking simple ingredients with scientific jargon violates the principle.</p>
<div class="micro-quiz-slot" data-micro-quiz-id="m2-l4-mq1"></div>

<h3>The label as the frontline of transparency</h3>
<ul>
<li>the exact list of ingredients in descending order of weight;</li>
<li>clear highlighting of the 14 major allergens — a matter of life and death;</li>
<li>a full nutrition declaration;</li>
<li>country of origin for fresh meat, olive oil and honey, and whenever omitting it would mislead — a jar of tomato sauce with an Italian flag but non-EU tomatoes must state the origin of the primary ingredient;</li>
<li>legibility rules — minimum font sizes (usually 1.2 mm) to end the "fine print" deception.</li>
</ul>

<h3>Misleading and unfair practices</h3>
<ul>
<li>The <strong>Unfair Commercial Practices Directive (2005/29/EC)</strong> bans deceptive advertising and aggressive marketing.</li>
<li>Under the <strong>Nutrition and Health Claims Regulation (EC) No 1924/2006</strong>, food may not claim to prevent, treat or cure a disease, and health claims (e.g. "good for your heart") must be scientifically proven and authorised by EFSA.</li>
<li><strong>Greenwashing</strong> — falsely claiming environmental benefits, e.g. a green leaf and "Eco-friendly" on a pack without verifiable data — is increasingly treated as a banned, deceptive practice.</li>
</ul>

<h3>The "Brussels Effect"</h3>
<p>The EU is one of the world's largest consumer markets, so multinational food companies often find it easier to
align their entire global production with strict EU standards than to keep different labels for different regions.
EU principles — scientific validation over marketing claims, standardised terms such as the legal definition of
"organic", and data-driven consumer empowerment — thus become a de facto blueprint well beyond Europe. Looking
ahead, physical labels are being augmented by <strong>digital transparency</strong>: QR codes and blockchain
traceability that let consumers trace a product back to the field where it was grown.</p>

<h3>Final thoughts</h3>
<ul>
<li>Transparency is the antidote to information asymmetry.</li>
<li>In the EU it is enforced through rigorous labelling rules and strict bans on misleading health and environmental claims.</li>
<li>For modern agri-food producers, transparency is no longer just a compliance issue: it is the ultimate currency of consumer trust — and a competitive advantage.</li>
</ul>

<h3>Self-check</h3>
<ul>
<li>What is information asymmetry, and how does transparency reduce it?</li>
<li>What does "one step back, one step forward" mean?</li>
<li>What does Article 7 of the FIC Regulation prohibit?</li>
<li>Why do EU rules influence food labels outside Europe?</li>
</ul>
`,
        aiSummaryPrompt:
          "Write a short summary (100–150 words): explain why transparency in food communication is both a legal " +
          "obligation and a competitive advantage for producers, using at least one EU rule from this lesson.",
        microQuizzes: [
          {
            id: "m2-l4-mq1",
            question: "What does the traceability rule \"one step back, one step forward\" require?",
            options: [
              "Identifying the immediate supplier of an ingredient and the immediate business customer of the product",
              "Listing every farm a product has ever passed through on the label",
              "Recalling all products one week after their \"best before\" date",
              "Printing the producer's address on the front of pack",
            ],
            correctIndex: 0,
          },
        ],
        video: {
          youtubeId: "eyr5AMNnoP0",
          checkpoints: [
            {
              id: "m2-l4-cp1",
              atSeconds: 210,
              question: {
                id: "m2-l4-cp1-q",
                question: "Which EU regulation does the lecture call the cornerstone of food information transparency?",
                options: [
                  "Regulation (EU) No 1169/2011 (the FIC regulation)",
                  "The GDPR",
                  "The VAT directive",
                  "The REACH regulation",
                ],
                correctIndex: 0,
              },
            },
            {
              id: "m2-l4-cp2",
              atSeconds: 377,
              question: {
                id: "m2-l4-cp2-q",
                question: "What is it called when a producer writes \"100% eco-friendly\" on a plastic bottle without independent certification?",
                options: ["Greenwashing", "Rebranding", "Traceability", "Upcycling"],
                correctIndex: 0,
              },
            },
          ],
        },
      },
      {
        id: "m2-l5",
        title: "2.5 Producer stories: from winemaking to hazelnuts",
        content: `<p>This lesson presents two real producer stories from the Monferrato region in Italy (the
interviews themselves are in Italian — see the videos under supplementary materials below) and closes with a
practical label audit.</p>

<h3>Cantina Sociale di Lù</h3>
<p>Matteo Currò, cellarman at a cooperative winery founded in 1906, presents a new rosé wine made using the old
"salasso" (saignée) method. The new label was created together with a comic-strip artist from Alessandria and must
respect the rules of the region's <em>disciplinare</em> (product specification).</p>

<h3>Corilù</h3>
<p>Luca Gatti, president of a company specialising in hazelnuts, founded about 30 years ago by his grandfather in
Piedmont. The company makes 100% hazelnut products as well as processed spreads (including a recipe with 60%
hazelnut content) and recently refreshed its visual identity and communication, closely tied to the region and its
supply chain. The interview also mentions the historical origin of the <em>gianduia</em> recipe — pairing cocoa
with Piedmont hazelnuts.</p>

<p>Both companies put the principles of this module into practice: a label bound to a regional specification
(disciplinare), an emphasis on origin and supply-chain transparency, and the combination of tradition with
innovation (a new label design, new recipes). Note how a stated hazelnut percentage is exactly what the QUID rule
requires when an ingredient is highlighted.</p>

<h3>Practical exercise: audit a misleading label</h3>
<p>Read the package description below and answer the five questions (Worksheet: label audit exercise, in the
supplementary materials). The step-by-step label audit checklist will guide you.</p>
<table>
<thead><tr><th>Front of pack</th><th>Back of pack</th></tr></thead>
<tbody>
<tr><td>
<strong>"GRANDMA MARIA'S WILD MOUNTAIN BLUEBERRY ELIXIR"</strong><br>
Illustration: fresh blueberries picked in alpine meadows<br>
Graphic: Italian tricolour ribbon<br>
Banner: "100% Eco-Pure! Natural Medicine that cures hypertension &amp; prevents cardiovascular disease!"<br>
Claim: "Totally Cholesterol-Free!"
</td><td>
<strong>Ingredients:</strong> Water, High-Fructose Corn Syrup, Sugar, Apple Juice Concentrate, Artificial Blueberry Flavouring, Citric Acid, Wheat Starch (thickener), Preservative (Sodium Benzoate).<br>
<strong>Nutrition (per 25 ml single shot):</strong> Energy 90 kcal, Sugars 22 g<br>
<strong>Origin:</strong> Manufactured and bottled in Germany. Apple concentrate from non-EU agriculture.
</td></tr>
</tbody>
</table>
<ol>
<li><strong>Misleading name and visuals (Article 7 and QUID):</strong> what is deceptive about the name and fruit graphics in relation to the ingredient list, and how should the producer fix it?</li>
<li><strong>Medical and nutrition claims:</strong> identify two illegal claims on the front of pack and explain why they violate EU rules.</li>
<li><strong>Nutrition reference:</strong> what is wrong with the nutrition table?</li>
<li><strong>Allergen alert:</strong> which allergen is present, and how must it be formatted?</li>
<li><strong>Origin and flags:</strong> why does the Italian ribbon violate Article 26 of the FIC Regulation?</li>
</ol>
<details>
<summary><strong>Show model answers</strong></summary>
<ol>
<li>The pack shows fresh alpine blueberries and calls the drink a "blueberry elixir", yet it contains no blueberries — only artificial blueberry flavouring and apple concentrate. Under Article 7, words and pictures must not mislead about the nature or composition of the food. The producer must remove the fresh-fruit imagery and describe the product as an artificially flavoured beverage; if real blueberries are added and highlighted, their exact percentage must be declared (QUID).</li>
<li>"Natural Medicine that cures hypertension &amp; prevents cardiovascular disease" is an illegal disease claim — food is not medicine (FIC Article 7(3) and Regulation (EC) No 1924/2006). "Totally Cholesterol-Free" suggests a special characteristic that all similar plant- and water-based drinks share (Article 7(1)(c)), and "100% Eco-Pure" is greenwashing without recognised certification.</li>
<li>Values are given only per 25 ml shot. The mandatory declaration must be per 100 g or 100 ml; per-portion data may only be added as voluntary extra information, never instead of it.</li>
<li>Wheat starch — a cereal containing gluten, one of the 14 major allergens. It must be visually emphasised in the ingredient list, e.g. in bold or capitals: "...Citric Acid, <strong>Wheat</strong> Starch (thickener)...".</li>
<li>The tricolour implies Italian origin, but the drink is made in Germany from non-EU apple concentrate. Under Article 26, flags or symbols that deceive about provenance are prohibited; where the origin of the primary ingredient differs from the implied origin, it must be clearly stated.</li>
</ol>
</details>
`,
      },
      {
        id: "m2-l6",
        title: "2.6 Module summary and proficiency test",
        content: `<h3>Module summary</h3>
<ul>
<li><strong>Transparency</strong> is the antidote to information asymmetry. In the EU it is a legal obligation built on traceability ("one step back, one step forward"), the Farm to Fork vision and the FIC Regulation (EU) No 1169/2011, whose Article 7 bans misleading food information.</li>
<li><strong>The label is a legal contract</strong>: the front of pack is the hook, the back of pack is the truth. Ingredients by weight, highlighted allergens, QUID, per-100 g nutrition, "use by" vs. "best before" and origin rules all protect health and prevent deception.</li>
<li><strong>Banned practices</strong> include disease claims, misleading imagery, claiming characteristics all similar foods share, and greenwashing; health claims need EFSA authorisation.</li>
<li><strong>PDO, PGI and TSG</strong> protect traditional products as collective rural heritage, support premium prices and local reinvestment, and drive gastronomic and rural tourism.</li>
<li><strong>Transparent labels build trust</strong> between producers and visitors — the ultimate currency for farms, cooperatives and rural destinations.</li>
</ul>
<h3>Proficiency test</h3>
<p>The test has 10 multiple-choice questions with one correct answer each. Pass mark: 7 out of 10.</p>
`,
        quiz: {
          questions: [
            {
              id: "m2-q1",
              question: "Under Regulation (EU) No 1169/2011 (FIC Regulation), how must ingredients be listed on an EU food package?",
              options: [
                "Alphabetically by technical and chemical name",
                "In descending order of weight as recorded at the time of their use",
                "Grouped strictly by caloric contribution and fat density",
                "In ascending order of cost and market availability",
              ],
              correctIndex: 1,
            },
            {
              id: "m2-q2",
              question: "Which European authority is legally tasked with scientifically vetting and authorizing health claims before they can appear on commercial food packaging?",
              options: [
                "European Medicines Agency (EMA)",
                "European Commission Directorate-General for Trade (DG TRADE)",
                "European Food Safety Authority (EFSA)",
                "European Environmental Agency (EEA)",
              ],
              correctIndex: 2,
            },
            {
              id: "m2-q3",
              question: "What is the core regulatory and practical difference between \"Use by\" and \"Best before\" date markings on European food products?",
              options: [
                "\"Use by\" relates to microbial safety (a hard cutoff), whereas \"Best before\" refers to organoleptic quality and texture",
                "\"Use by\" is mandatory exclusively for canned foods, while \"Best before\" is applied solely to fresh meats",
                "\"Use by\" indicates when a product can be sold at a discount, whereas \"Best before\" defines disposal requirements for retailers",
                "Both terms are legally interchangeable and serve as advisory quality suggestions for consumers",
              ],
              correctIndex: 0,
            },
            {
              id: "m2-q4",
              question: "Under EU Geographical Indication (GI) law, which scheme requires that all stages of production, processing, and preparation take place exclusively within a defined geographical area?",
              options: [
                "Protected Geographical Indication (PGI)",
                "Traditional Speciality Guaranteed (TSG)",
                "Protected Designation of Origin (PDO)",
                "Recognized Territorial Brand (RTB)",
              ],
              correctIndex: 2,
            },
            {
              id: "m2-q5",
              question: "What is the main function of the Quantitative Ingredient Declaration (QUID) rule?",
              options: [
                "Mandating that all 14 major allergens constitute less than 5% of the total net volume",
                "Stating the percentage of an ingredient on the label when it is highlighted in text, pictorial representations, or the product's legal name",
                "Certifying that packaging material is composed of at least 80% recycled fibers",
                "Calculating the exact transport emissions generated along the product supply chain",
              ],
              correctIndex: 1,
            },
            {
              id: "m2-q6",
              question: "How does the \"Brussels Effect\" influence commercial food labeling and transparency outside the borders of the European Union?",
              options: [
                "It mandates that third countries sign treaties adopting European criminal codes for food fraud",
                "It forces non-EU nations to print labels exclusively in English and French",
                "Multinational producers align global production with stringent EU standards to avoid fragmenting manufacturing operations",
                "It bans the import of any food item that contains non-European native agricultural crops",
              ],
              correctIndex: 2,
            },
            {
              id: "m2-q7",
              question: "Why is marketing a package of standard, fresh apples as \"Fat-Free\" considered deceptive under Article 7 of the FIC Regulation?",
              options: [
                "Fresh produce cannot display nutritional claims under any circumstance",
                "It suggests the food possesses unique characteristics when, in fact, all comparable foods naturally share that same attribute",
                "Fresh fruit contains trace lipids that legally classify it as a moderate-fat item",
                "The claim must always be accompanied by an EFSA clinical trial authorization",
              ],
              correctIndex: 1,
            },
            {
              id: "m2-q8",
              question: "How does the \"Traditional Speciality Guaranteed\" (TSG) designation differ from Protected Designation of Origin (PDO) and Protected Geographical Indication (PGI)?",
              options: [
                "TSG protects the traditional method, recipe, or know-how regardless of where the food is physically produced",
                "TSG applies exclusively to wine, spirits, and alcoholic beverages",
                "TSG allows multinational companies to trademark agricultural recipes as private intellectual property",
                "TSG is granted by municipal authorities rather than European institutions",
              ],
              correctIndex: 0,
            },
            {
              id: "m2-q9",
              question: "Why does the mandatory nutrition declaration on EU food labels require standardized values per 100 grams or 100 milliliters?",
              options: [
                "Because European food portions are legally restricted to 100 grams",
                "To prevent deceptive manufacturer-defined serving sizes and enable direct, objective comparisons across products",
                "Because European laboratory instruments cannot measure quantities smaller than 100 grams",
                "To discourage consumers from purchasing bulk and multi-pack items",
              ],
              correctIndex: 1,
            },
            {
              id: "m2-q10",
              question: "According to the lecture, how do Geographical Indications (GIs) and transparent labeling support rural economies and rural tourism?",
              options: [
                "They allow local producers to bypass regional environmental protection directives",
                "They convert traditional names into public cultural assets that capture added value, combat depopulation, and stimulate gastronomic tourism",
                "They subsidize urban food retailers who stock rural produce at low price points",
                "They replace the requirement for transparent ingredient lists with national flags",
              ],
              correctIndex: 1,
            },
          ],
        },
      },
    ],
    supplementaryMaterials: [
      noteMaterial("m2-mat1", "case-study", "Interview: Matteo Currò, cellarman at Cantina Sociale di Lù (Monferrato, IT)", "Real video, in Italian (no English subtitles) — https://www.youtube.com/watch?v=7YVOr0FCDuo"),
      noteMaterial("m2-mat2", "case-study", "Interview: Luca Gatti, president of Corilù (hazelnuts, Piedmont, IT)", "Real video, in Italian (no English subtitles) — https://www.youtube.com/watch?v=pOdY1ixwqtU"),
      {
        id: "m2-mat3",
        type: "fact-sheet",
        title: "Comparison of EU quality schemes: PDO, PGI and TSG",
        note: "Real content — UCSC Module annex",
        body: `<table>
<thead><tr><th>Scheme</th><th>Core definition</th><th>Link to geography</th><th>Examples</th></tr></thead>
<tbody>
<tr><td>PDO — Protected Designation of Origin</td><td>Food produced, processed and prepared in a specific geographical area using recognised know-how</td><td>100% of the chain: raw materials and every production step take place strictly in the defined region</td><td>Parmigiano Reggiano, Kalamata olive oil, Roquefort</td></tr>
<tr><td>PGI — Protected Geographical Indication</td><td>Food with a specific quality, reputation or other characteristic attributable to its geographical origin</td><td>At least one of the production, processing or preparation stages takes place in the defined area</td><td>Aceto Balsamico di Modena, Schwarzwälder Schinken</td></tr>
<tr><td>TSG — Traditional Speciality Guaranteed</td><td>Safeguards traditional recipes, methods of production or artisanal craftsmanship without linking to a specific place</td><td>Method-based: not tied to a physical location</td><td>Pizza Napoletana, Jamón Serrano</td></tr>
</tbody>
</table>`,
      },
      {
        id: "m2-mat4",
        type: "checklist",
        title: "Step-by-step label audit workflow (FIC Regulation)",
        note: "Real content — UCSC Module annex",
        checklistItems: [
          "Step 1 — Accurate legal name: the product states its official or descriptive legal name, not only a brand (e.g. \"chocolate-flavoured vegetable fat spread\")",
          "Step 1 — Net quantity: the volume (l, cl, ml) or mass (g, kg) is clearly legible",
          "Step 1 — Legibility: mandatory text meets the EU minimum x-height (≥ 1.2 mm, or ≥ 0.9 mm if the largest surface is < 80 cm²)",
          "Step 2 — Descending order of weight: ingredients run from heaviest to lightest at the time of manufacture",
          "Step 2 — QUID: any ingredient emphasised in words, pictures or graphics on the front of pack has its exact percentage stated",
          "Step 3 — 14 major allergens flagged: cereals containing gluten, crustaceans, eggs, fish, peanuts, soybeans, milk, nuts, celery, mustard, sesame, sulphur dioxide/sulphites, lupin, molluscs",
          "Step 3 — Format distinction: allergens are emphasised with distinct typography (bold, CAPITALS, colour, underline) within the ingredient list",
          "Step 4 — Date marking: \"use by\" for highly perishable foods with a microbiological risk; \"best before\" for shelf-stable foods",
          "Step 4 — Storage instructions: temperature conditions are stated where required (e.g. \"keep refrigerated below XX °C after opening\")",
          "Step 5 — Nutrition table per 100 g or 100 ml: energy, fat, saturates, carbohydrate, sugars, protein, salt",
          "Step 5 — Country of origin: stated for fresh meat, honey, olive oil and fresh produce, and wherever flags or landmarks hint at a different origin than the primary ingredient's",
          "Step 6 — No medicinal claims: the product never claims to treat, cure or prevent disease",
          "Step 6 — Only authorised health and nutrition claims, in EFSA wording and within nutritional thresholds",
          "Step 6 — No \"special characteristic\" claims that all similar foods share (e.g. raw apples \"Fat-Free\")",
          "Step 6 — Anti-greenwashing: sustainability claims are backed by accredited third-party certification (e.g. EU Organic logo), not vague buzzwords",
        ],
      },
      {
        id: "m2-mat5",
        type: "fact-sheet",
        title: "Glossary: key terms and EU regulatory framework",
        note: "Real content — UCSC Module annex",
        body:
          "<dl>" +
          MODULE2_GLOSSARY.map(({ term, definition }) => `<dt>${term}</dt><dd>${definition}</dd>`).join("") +
          "</dl>",
        glossaryGame: MODULE2_GLOSSARY,
      },
      {
        id: "m2-mat6",
        type: "worksheet",
        title: "Worksheet: label audit exercise — \"Grandma Maria's Wild Mountain Blueberry Elixir\" (see Lesson 2.5)",
        note: "Real content — UCSC Module annex, practical exercise",
        worksheetFields: [
          "1. Misleading name and visuals (Article 7 and QUID) — what is deceptive, and how should the producer fix it?",
          "2. Medical and nutrition claims — identify two illegal claims and explain why",
          "3. Nutrition reference — what is wrong with the nutrition table?",
          "4. Allergen alert — which allergen is present, and how must it be formatted?",
          "5. Origin and flags — why does the Italian ribbon violate Article 26 of the FIC Regulation?",
        ],
      },
    ],
    references: [
      "UCSC (Università Cattolica del Sacro Cuore), AGRI-TOUR MOOC module slides: The Principle of Transparency in Agri-Food Commercial Communication; Decoding the EU Food Label; The Anatomy of a Food Label; Geographical Indications (GIs) in the European Food Sector (D3.2)",
      "UCSC, D3.2 Food Labelling — lecture scripts and annex (label audit workflow, terminology, quality schemes, practical exercise)",
      "Regulation (EU) No 1169/2011 on the provision of food information to consumers (FIC)",
      "Regulation (EC) No 1924/2006 on nutrition and health claims made on foods",
      "Regulation (EU) No 1151/2012 on quality schemes for agricultural products and foodstuffs (PDO/PGI/TSG), as updated in 2024",
      "Directive 2005/29/EC on unfair business-to-consumer commercial practices",
      "European Commission, Farm to Fork Strategy (European Green Deal)",
      "AGRI-TOUR YouTube: \"The anatomy of a food label\", \"Decoding the EU food label\", \"Geographical indications in the European food sector\", \"The principle of transparency in agri food commercial communication\"",
    ],
  },
  {
    id: "m3",
    title: "Module 3: Promoting Rural Culture in Islands (NewEdu)",
    owner: "NewEdu",
    intro:
      "This module introduces \"Agritourism 2.0\" — the idea that a farm, market, family recipe or everyday " +
      "rural routine can become a meaningful visitor experience, not just a beach stay. Based on a presentation " +
      "New Edu prepared for the AGRI-TOUR Vanuatu Capacity Building, it uses the Product – Culture – People " +
      "framework and two Slovak case studies — Madonan Farm Park and Lišov Museum — to show how rural " +
      "traditions can be modernised without losing their identity. The module closes with pocket marketing for " +
      "a basic digital footprint and a hands-on workshop in which learners design and pitch their own island " +
      "agritourism experience.",
    lessons: [
      {
        id: "m3-l1",
        title: "3.1 Beyond the Beach: Agritourism 2.0 and the Value of the Everyday",
        content:
          "<h3>Learning objectives</h3>" +
          "<ul>" +
          "<li>explain why everyday rural practices can become tourism assets when they are interpreted for " +
          "visitors;</li>" +
          "<li>describe the Agritourism 2.0 model used in the New Edu presentation;</li>" +
          "<li>identify how health, sustainability, small-group travel and meaningful local impact are linked " +
          "to rural tourism demand;</li>" +
          "<li>distinguish between a raw rural resource and a designed visitor experience.</li>" +
          "</ul>" +
          "<h3>Beyond the beach</h3>" +
          "<p>The presentation opens with a simple question: why can a local backyard be part of the future of " +
          "tourism? A farm, a village garden, a market, a food-processing routine or a family story can become " +
          "part of the tourism offer once visitors are given a clear reason to engage with it. This is the " +
          "\"boring routine\" paradox: a task repeated every day by a local family may be a once-in-a-lifetime " +
          "experience for a visitor. The task is not to invent artificial attractions, but to identify which " +
          "real practices are safe, meaningful and understandable to outsiders.</p>" +
          "<h3>Agritourism 2.0</h3>" +
          "<p>Agritourism 2.0 is presented as the overlap of agriculture, tourism and experience/education. " +
          "Agriculture provides the real production setting, tourism brings the visitor, and " +
          "experience/education turns the visit into participation, learning and sharing — the value lies in " +
          "the overlap of all three. For a learner, this means an agritourism product should answer three " +
          "questions: What is real here? What can a visitor understand or do? What value is created for the " +
          "host community and the visitor?</p>" +
          "<div class=\"micro-quiz-slot\" data-micro-quiz-id=\"m3-l1-mq1\"></div>" +
          "<h3>Why now?</h3>" +
          "<p>The presentation links the opportunity to a post-pandemic traveller seeking health, sustainability " +
          "and smaller, more personal experiences, and stresses meaningful impact: visitors increasingly value " +
          "experiences where their spending supports local people and places. A market-growth chart illustrates " +
          "expanding interest in agritourism, but — as the module itself notes — its exact figures still need a " +
          "verified source before publication; it is used here only as a discussion trigger.</p>" +
          "<h3>Applied learning activity: Everyday-to-Experience Audit</h3>" +
          "<p>Choose one activity, product or routine from your village or farm that local people consider " +
          "normal. Describe why a visitor might find it unusual or memorable, what the visitor could safely do, " +
          "and what story or learning point would make the experience meaningful. (Worksheet 1.)</p>" +
          "<h3>Self-check</h3>" +
          "<ul>" +
          "<li>I can explain Agritourism 2.0 in my own words.</li>" +
          "<li>I can identify at least three everyday rural assets that could become visitor experiences.</li>" +
          "<li>I can distinguish between simply showing something and designing participation or " +
          "learning.</li>" +
          "</ul>" +
          "<h3>Reflection</h3>" +
          "<p>Look at your own community as if you were visiting it for the first time. Which routine would be " +
          "hardest for an outsider to understand without a local host? That is often where interpretation " +
          "creates value.</p>",
        video: {
          youtubeId: "uSY-AGRo1bg",
          checkpoints: [
            {
              id: "m3-l1-cp1",
              atSeconds: 538,
              question: {
                id: "m3-l1-cp1-q",
                question: "According to the presentation, what are tourists increasingly looking for after the COVID-19 pandemic?",
                options: [
                  "Open spaces, health and wellness, and meaningful impact",
                  "Large, crowded cruise ships",
                  "The lowest possible price regardless of experience",
                  "Exclusively urban destinations",
                ],
                correctIndex: 0,
              },
            },
            {
              id: "m3-l1-cp2",
              atSeconds: 1149,
              question: {
                id: "m3-l1-cp2-q",
                question: "Which tool does the presentation call the most powerful marketing channel for a farmer in Vanuatu?",
                options: ["Facebook", "Instagram", "Printed flyers", "Radio advertising"],
                correctIndex: 0,
              },
            },
          ],
        },
        aiSummaryPrompt:
          "Write a short summary (100–150 words) of this lesson: what Agritourism 2.0 means, and one everyday " +
          "rural routine or product (real or imagined) that could become a visitor experience.",
        microQuizzes: [
          {
            id: "m3-l1-mq1",
            question: "According to the presentation, what does \"Agritourism 2.0\" mean?",
            options: [
              "The overlap of agriculture, tourism and experience/education, moving visitors from watching to doing",
              "A certification scheme for organic farms",
              "A mobile app for booking farm stays",
              "A government subsidy programme for rural tourism",
            ],
            correctIndex: 0,
          },
        ],
      },
      {
        id: "m3-l2",
        title: "3.2 Product, Culture and People: Turning Local Life into Authentic Experiences",
        content:
          "<h3>Learning objectives</h3>" +
          "<ul>" +
          "<li>use the Product – Culture – People framework to design an agritourism experience;</li>" +
          "<li>identify how crops and foods such as kava, cocoa, coconut and coffee can become experience " +
          "anchors;</li>" +
          "<li>explain why a local story or practice adds value beyond the physical product;</li>" +
          "<li>recognise the difference between authenticity as a lived practice and authenticity as a " +
          "marketing claim.</li>" +
          "</ul>" +
          "<h3>The three pillars</h3>" +
          "<p>The presentation organises an agritourism experience around three pillars. The <strong>product</strong> " +
          "is tangible — kava, cocoa, coconut or coffee. <strong>Culture</strong> explains how the product is " +
          "grown, prepared, used or remembered. <strong>People</strong> provide hospitality, knowledge and " +
          "interpretation. A coconut is not only a product once the visitor also sees how it is harvested and " +
          "understands its place in everyday life; a kava drink is not only consumed once the visitor learns " +
          "about the ritual and the social meaning around it.</p>" +
          "<h3>From product to experience</h3>" +
          "<p>Instead of only selling or displaying a product, the host can create a safe hands-on moment: " +
          "preparing, tasting, observing, making or learning. Participation makes the product easier to " +
          "remember and gives the host an opportunity to explain local knowledge.</p>" +
          "<div class=\"micro-quiz-slot\" data-micro-quiz-id=\"m3-l2-mq1\"></div>" +
          "<h3>The idea of \"Organic by Default\"</h3>" +
          "<p>The presentation uses the phrase \"Organic by Default\" to highlight the value of natural, " +
          "traditional and low-input farming practices in Vanuatu, in contrast to the cost of formal organic " +
          "certification in Europe. For educational use, the phrase should be understood as a communication " +
          "concept, not as a formal organic certification — the learning point is that existing sustainable " +
          "practices can be visible assets when explained accurately and responsibly.</p>" +
          "<h3>Authenticity and visitor respect</h3>" +
          "<p>The host should not turn culture into a performance that loses its meaning. The practical " +
          "challenge is to decide what can be shared, what requires explanation, what is private or sacred, and " +
          "how the community remains in control of the story.</p>" +
          "<h3>Applied learning activity: Product – Culture – People Canvas</h3>" +
          "<p>Select one local product. Complete three fields — Product: what the visitor sees or tastes; " +
          "Culture: what story, skill or tradition gives it meaning; People: who hosts, demonstrates or " +
          "explains it. Then add one safe visitor action and one takeaway or memory. (Worksheet 2.)</p>" +
          "<h3>Self-check</h3>" +
          "<ul>" +
          "<li>I can design an experience around product, culture and people.</li>" +
          "<li>I can explain why the same product can create different visitor experiences depending on the " +
          "story and participation.</li>" +
          "<li>I can identify at least one cultural element that should be shared carefully or only with " +
          "community permission.</li>" +
          "</ul>" +
          "<h3>Reflection</h3>" +
          "<p>Use the workshop examples from the presentation — Kava Ritual, Cacao/Chocolate Journey, Tree of " +
          "Life (Coconut), Seafood, Coffee and Sugarcane. Which of these feels closest to a product already " +
          "present in your own community?</p>",
        aiSummaryPrompt:
          "Summarize the Product – Culture – People framework from this lesson, and apply it to one local " +
          "product (real or imagined): what is the product, the cultural story and who are the people?",
        microQuizzes: [
          {
            id: "m3-l2-mq1",
            question: "Which three pillars does the presentation use to structure an authentic agritourism experience?",
            options: [
              "Product, Culture and People",
              "Price, Promotion and Place",
              "Food, Hotel and Transport",
              "Farm, City and Beach",
            ],
            correctIndex: 0,
          },
        ],
      },
      {
        id: "m3-l3",
        title: "3.3 Making Traditions Modern: Madonan Farm Park",
        content:
          "<h3>Learning objectives</h3>" +
          "<ul>" +
          "<li>analyse how a rural attraction can combine agriculture, entertainment and education;</li>" +
          "<li>identify different forms of visitor participation used in the Madonan Farm Park case;</li>" +
          "<li>explain how events, education and value-added products diversify rural income opportunities;</li>" +
          "<li>adapt one lesson from the case to a Pacific or island context without copying the business model " +
          "directly.</li>" +
          "</ul>" +
          "<h3>The Farmpark concept</h3>" +
          "<p>Madonan Farm Park, in the Slovak village of Kľačany, is presented under the motto " +
          "\"Nature, Tradition, and Family Fun.\" Instead of relying on a single attraction, the farm is " +
          "organised into different visitor touchpoints where agriculture meets entertainment.</p>" +
          "<h3>Learning by playing</h3>" +
          "<p>The presentation lists a milking simulator, feeding animals, archery, a digging simulator and a " +
          "tractor-train. Some activities simulate farm work for safety or accessibility, while others use the " +
          "farm itself as the learning environment — the principle is that the visitor does something rather " +
          "than only receives information.</p>" +
          "<div class=\"micro-quiz-slot\" data-micro-quiz-id=\"m3-l3-mq1\"></div>" +
          "<h3>Business diversification</h3>" +
          "<p>The case extends beyond casual visits: school programmes use the farm as a living classroom, " +
          "while birthday parties and summer camps create additional reasons to visit. The same rural place can " +
          "serve different target groups if activities are designed around their needs.</p>" +
          "<h3>Value-added products</h3>" +
          "<p>The presentation contrasts selling a raw farm product with selling a processed or branded one — " +
          "\"don't sell raw milk, sell ice cream\" — with examples like nut cream, vouchers and branded " +
          "merchandise. The learning point is not the exact price shown, which may change, but the principle of " +
          "increasing value through processing, experience and direct customer connection.</p>" +
          "<h3>Applied learning activity: Attraction and Diversification Design</h3>" +
          "<p>Choose a real rural site. Design one learning-by-doing attraction, one educational programme or " +
          "event, and one value-added product. For each, explain the target visitor, the practical action, the " +
          "safety consideration and the value for the local host. (Worksheet 3.)</p>" +
          "<h3>Self-check</h3>" +
          "<ul>" +
          "<li>I can identify at least three types of visitor participation in the Madonan case.</li>" +
          "<li>I can explain how one rural site can serve families, schools and other visitor groups.</li>" +
          "<li>I can distinguish between a raw product and a value-added product or experience.</li>" +
          "</ul>" +
          "<h3>Reflection</h3>" +
          "<p>When adapting a case study, transfer the principle rather than copying the exact activity. A safe " +
          "local food demonstration may be more appropriate than a farm simulator, depending on context.</p>",
        aiSummaryPrompt:
          "Summarize how Madonan Farm Park combines learning-by-playing, business diversification and " +
          "value-added products, then describe one principle from the case (not the exact activity) you'd " +
          "adapt to a rural or island site you know.",
        microQuizzes: [
          {
            id: "m3-l3-mq1",
            question: "In the Madonan Farm Park case, \"learning by playing\" is illustrated mainly by:",
            options: [
              "Simulated and hands-on activities such as milking, animal feeding and a tractor-train",
              "Only selling raw agricultural products",
              "Replacing farm activities with online videos",
              "Limiting visitors to guided observation only",
            ],
            correctIndex: 0,
          },
        ],
      },
      {
        id: "m3-l4",
        title: "3.4 Living Heritage and Community Hubs: The Lišov Museum Case",
        content:
          "<h3>Learning objectives</h3>" +
          "<ul>" +
          "<li>explain how rural cultural heritage can function as a living visitor experience;</li>" +
          "<li>identify how local heritage can be connected with global exchange without losing local " +
          "identity;</li>" +
          "<li>describe how natural building, education and a small café can support rural revitalisation;</li>" +
          "<li>assess which heritage elements in a Pacific community could become respectful learning " +
          "experiences.</li>" +
          "</ul>" +
          "<h3>The Living Museum</h3>" +
          "<p>Lišov Museum, in a Slovak village of about 200 inhabitants, is presented as a \"Living Museum\" " +
          "built around cultural heritage, international exchange and natural building. The core idea is that " +
          "heritage is not only displayed — it is used to create activity, education and reasons for people to " +
          "meet.</p>" +
          "<h3>Local meets global</h3>" +
          "<p>The Gallery of Masks is a collection of more than 400 masks from Africa, Asia and Europe. The " +
          "collection attracts visitors to a small village and creates a conversation between local and global " +
          "culture — a rural place can host international content while still keeping a strong local " +
          "identity.</p>" +
          "<div class=\"micro-quiz-slot\" data-micro-quiz-id=\"m3-l4-mq1\"></div>" +
          "<h3>Natural building and adaptive use</h3>" +
          "<p>The presentation highlights clay, stone and wood, a Celtic-style dwelling built with no nails, " +
          "and the adaptation of a historic building into an information centre and café — architecture itself " +
          "becomes part of the story, and old structures can receive a new visitor function.</p>" +
          "<h3>Education, exchange and social hub</h3>" +
          "<p>Erasmus+ mobility and adult education — bringing students from Germany, Romania and the United " +
          "Kingdom — are presented as drivers that bring people and skills into the village. The small café is " +
          "a meeting point for locals and tourists, served with local coffee and connected to a wider network " +
          "of information points (Dudince – Krupina – Lišov). A small service can have a social function larger " +
          "than its commercial role.</p>" +
          "<h3>Applied learning activity: Living Heritage and Social Hub Canvas</h3>" +
          "<p>Identify one cultural asset, building, craft, collection or community practice. Describe how it " +
          "could become a living experience, what educational activity could be connected to it, and what " +
          "small social-hub function could help locals and visitors meet. (Worksheet 4.)</p>" +
          "<h3>Self-check</h3>" +
          "<ul>" +
          "<li>I can explain the difference between displaying heritage and activating heritage.</li>" +
          "<li>I can identify one way education or exchange can support a rural attraction.</li>" +
          "<li>I can describe how a small café, information point or shared space can strengthen a visitor " +
          "network.</li>" +
          "</ul>" +
          "<h3>Reflection</h3>" +
          "<p>Ask whether the community is comfortable with the proposed interpretation. Cultural heritage " +
          "should be shared with local ownership and clear boundaries.</p>",
        aiSummaryPrompt:
          "Summarize how Lišov Museum combines heritage, international exchange and a small café/social hub, " +
          "then describe one heritage asset (real or imagined) in a Pacific community that could become a " +
          "respectful learning experience for visitors.",
        microQuizzes: [
          {
            id: "m3-l4-mq1",
            question: "What is the role of the \"small café\" in the Lišov Museum case?",
            options: [
              "It acts as a social hub where locals and visitors can meet and connect with the region",
              "It replaces the museum entirely",
              "It is used only to sell imported products",
              "It functions only as staff facilities",
            ],
            correctIndex: 0,
          },
        ],
      },
      {
        id: "m3-l5",
        title: "3.5 Pocket Marketing and the Digital Footprint",
        content:
          "<h3>Learning objectives</h3>" +
          "<ul>" +
          "<li>identify the role of social media, reviews and online maps in rural tourism visibility;</li>" +
          "<li>distinguish between discovery, visual storytelling, community connection and reputation " +
          "channels;</li>" +
          "<li>create a minimal digital-footprint plan for a small agritourism operator;</li>" +
          "<li>explain why accurate basic information can be more important than complex marketing tools.</li>" +
          "</ul>" +
          "<h3>Pocket marketing</h3>" +
          "<p>The presentation calls mobile-first promotion \"Pocket Marketing.\" It names TikTok as a " +
          "discovery engine, Instagram as a visual catalogue, Facebook as a community connector, influencers as " +
          "storytellers, and TripAdvisor / Google Reviews as reputation and discovery channels. Not every " +
          "operator needs every platform — but a small rural offer needs to be discoverable and understandable " +
          "online.</p>" +
          "<h3>The digital footprint</h3>" +
          "<p>Tourism listings and a map of attractions in Vanuatu illustrate a practical problem: if a farm or " +
          "rural experience does not appear where visitors search, it may remain invisible even when the " +
          "experience itself is strong. A basic digital footprint can include a correct location, opening " +
          "information, contact details, photos, a short description and recent reviews.</p>" +
          "<div class=\"micro-quiz-slot\" data-micro-quiz-id=\"m3-l5-mq1\"></div>" +
          "<h3>Choosing channels strategically</h3>" +
          "<p>A visual platform can inspire a visit, a map helps the visitor find the place, reviews reduce " +
          "uncertainty, and a community page can announce events or maintain relationships. Learners should " +
          "choose channels according to their capacity rather than opening accounts that will not be " +
          "maintained.</p>" +
          "<h3>Trust and accuracy</h3>" +
          "<p>A wrong location, outdated opening time or unanswered message can damage the visitor experience " +
          "before arrival. Digital marketing therefore starts with reliable basic information.</p>" +
          "<h3>Applied learning activity: Digital Footprint Starter Plan</h3>" +
          "<p>Prepare a one-page starter plan for a small rural attraction: name, short description, map " +
          "location, contact method, five essential photos, one social channel, one review/map channel and a " +
          "simple monthly update routine. (Worksheet 5.)</p>" +
          "<h3>Self-check</h3>" +
          "<ul>" +
          "<li>I can explain what a digital footprint is.</li>" +
          "<li>I can match at least three digital channels with different visitor needs.</li>" +
          "<li>I can design a basic online presence that is realistic for a small rural operator.</li>" +
          "</ul>" +
          "<h3>Reflection</h3>" +
          "<p>Review an existing rural attraction online. What information can a visitor find in two minutes? " +
          "What is missing?</p>",
        aiSummaryPrompt:
          "Summarize what a \"digital footprint\" means in this lesson and which digital channels play which " +
          "role, then sketch a minimal digital-footprint plan for one small rural operator (real or imagined).",
        microQuizzes: [
          {
            id: "m3-l5-mq1",
            question: "According to the module, what does a \"digital footprint\" mean for a small rural operator?",
            options: [
              "The online visibility of a place through maps, reviews, social media and basic visitor information",
              "A legal registration required to run a tourism business",
              "The number of visitors who physically walk through a farm",
              "A type of soil-moisture sensor",
            ],
            correctIndex: 0,
          },
        ],
      },
      {
        id: "m3-l6",
        title: "3.6 Design Your Island Experience: From Idea to One-Minute Pitch",
        content:
          "<h3>Learning objectives</h3>" +
          "<ul>" +
          "<li>use a before – during – after journey to structure a visitor experience;</li>" +
          "<li>apply the Hook – Action – Kastom – Takeaway framework from the Nambawan Experience Challenge;</li>" +
          "<li>create a simple one-minute pitch for an island agritourism concept;</li>" +
          "<li>reflect on how younger rural actors can connect digital tools with local roots and " +
          "traditions.</li>" +
          "</ul>" +
          "<h3>Before, during and after</h3>" +
          "<p>The workshop visualises the visitor journey in three stages. Before the visit, the experience " +
          "must be discoverable and understandable. During the visit, the visitor needs a hands-on farm or " +
          "cultural activity. After the visit, the visitor should leave with a memory, story, product or " +
          "connection that extends the experience.</p>" +
          "<h3>The \"Nambawan Experience\" Challenge</h3>" +
          "<p>Learners design an experience around four elements: the <strong>Hook</strong> — the memorable " +
          "name or idea; the <strong>Action</strong> — the one thing the tourist will do with their own hands; " +
          "the <strong>Kastom</strong> — the traditional story, knowledge or secret that gives meaning; and the " +
          "<strong>Takeaway</strong> — the physical or memorable element the visitor carries home.</p>" +
          "<h3>Product themes for the workshop</h3>" +
          "<p>The presentation suggests six group themes — Kava Ritual, Cacao/Chocolate Journey, Tree of Life " +
          "(Coconut), Seafood, Coffee and Sugarcane — examples that can be replaced by locally relevant products " +
          "or practices in other island or rural contexts.</p>" +
          "<h3>Pitch time</h3>" +
          "<p>The workshop ends with a one-minute pitch: \"you have 1 minute to sell the dream.\" The goal is " +
          "not a long business plan but to communicate the experience clearly — what is it, what will the " +
          "visitor do, why is it special, and what local value does it create?</p>" +
          "<h3>The bridge generation</h3>" +
          "<p>The presentation closes with the idea of a \"Bridge Generation\": people who understand the " +
          "digital world but still have roots in village life. How can digital skills make rural culture more " +
          "visible without replacing the people, practices and values that make the place distinctive?</p>" +
          "<h3>Applied learning activity: Nambawan Experience Design and 1-Minute Pitch</h3>" +
          "<p>Design one island agritourism concept. Complete: name/hook, target visitor, one hands-on action, " +
          "one Kastom story or knowledge element, one takeaway, the before–during–after journey and a " +
          "60-second spoken pitch. (Worksheet 6.)</p>" +
          "<h3>Self-check</h3>" +
          "<ul>" +
          "<li>I can structure an experience across before, during and after stages.</li>" +
          "<li>I can complete the Hook – Action – Kastom – Takeaway framework.</li>" +
          "<li>I can explain my concept in one minute without losing the local value proposition.</li>" +
          "</ul>" +
          "<h3>Module summary and proficiency test</h3>" +
          "<p>A 10-question test follows to check understanding of the module. Suggested scoring: 8–10 correct " +
          "= strong understanding; 6–7 = acceptable, review the units linked to incorrect answers; 0–5 = review " +
          "the module before retaking the test.</p>",
        quiz: {
          questions: [
            {
              id: "m3-q1",
              question: "Which statement best describes Agritourism 2.0 in this module?",
              options: [
                "A tourism model based only on accommodation near farms",
                "A combination of agriculture, tourism and experience/education that moves visitors from watching to doing",
                "A certification system for organic farms",
                "A digital marketing strategy for rural hotels",
              ],
              correctIndex: 1,
            },
            {
              id: "m3-q2",
              question: "What is the main idea behind the presentation's \"boring routine\" paradox?",
              options: [
                "Routine farm work should be hidden from visitors",
                "Everyday local practices can be memorable for visitors when they are interpreted and experienced safely",
                "Visitors are interested only in unusual technology",
                "Farmers should replace daily work with staged entertainment",
              ],
              correctIndex: 1,
            },
            {
              id: "m3-q3",
              question: "Which three pillars are used to structure an authentic agritourism experience?",
              options: ["Price – Promotion – Place", "Product – Culture – People", "Food – Hotel – Transport", "Farm – City – Beach"],
              correctIndex: 1,
            },
            {
              id: "m3-q4",
              question: "In the Madonan Farm Park case, \"learning by playing\" is illustrated by:",
              options: [
                "Only selling raw agricultural products",
                "Simulated and hands-on activities such as milking, animal feeding and a tractor-train",
                "Replacing farm activities with online videos",
                "Limiting visitors to guided observation only",
              ],
              correctIndex: 1,
            },
            {
              id: "m3-q5",
              question: "Which is an example of business diversification shown in the Madonan case?",
              options: [
                "School programmes, birthday events and summer camps",
                "Closing the farm outside harvest season",
                "Selling only one raw product",
                "Removing educational activities",
              ],
              correctIndex: 0,
            },
            {
              id: "m3-q6",
              question: "What is the key idea of the Lišov Museum case?",
              options: [
                "Rural heritage should remain closed to outsiders",
                "A living museum can connect cultural heritage, education, exchange and community functions",
                "Only large museums can attract international visitors",
                "Natural buildings should not be reused for visitor services",
              ],
              correctIndex: 1,
            },
            {
              id: "m3-q7",
              question: "What is the role of the \"small café\" in the Lišov case?",
              options: [
                "Only to sell imported products",
                "To act as a social hub where locals and visitors can meet and connect with the region",
                "To replace the museum",
                "To function only as staff facilities",
              ],
              correctIndex: 1,
            },
            {
              id: "m3-q8",
              question: "What does the module mean by a digital footprint?",
              options: [
                "The number of steps a visitor walks on a farm",
                "The online visibility of a place through maps, reviews, social media and basic visitor information",
                "A legal registration for tourism businesses",
                "A type of agricultural sensor",
              ],
              correctIndex: 1,
            },
            {
              id: "m3-q9",
              question: "In the Design Your Island Experience workshop, which sequence describes the visitor journey?",
              options: ["Before – During – After", "Price – Product – Promotion", "Map – Review – Booking", "Farm – Hotel – Airport"],
              correctIndex: 0,
            },
            {
              id: "m3-q10",
              question: "Which four elements form the Nambawan Experience Challenge?",
              options: [
                "Hook – Action – Kastom – Takeaway",
                "Price – Ticket – Hotel – Transport",
                "Product – Patent – Platform – Payment",
                "Farm – Food – Flight – Feedback",
              ],
              correctIndex: 0,
            },
          ],
        },
      },
    ],
    supplementaryMaterials: [
      {
        id: "m3-mat1",
        type: "fact-sheet",
        title: "Module glossary",
        note: "Real content — D3.2 Module 3 Scripts & Annexes, Section 2",
        body:
          "<dl>" +
          MODULE3_GLOSSARY.map(({ term, definition }) => `<dt>${term}</dt><dd>${definition}</dd>`).join("") +
          "</dl>",
        glossaryGame: MODULE3_GLOSSARY,
      },
      worksheetMaterialM3("m3-mat2", "Worksheet 1 – Everyday-to-Experience Audit", [
        "Local activity / product / routine",
        "Why locals consider it ordinary",
        "Why a visitor may find it interesting",
        "What the visitor could safely do",
        "What the visitor learns",
        "Who explains or hosts it",
        "Possible takeaway or memory",
        "Reflection — what part of the experience is genuinely local?",
        "Reflection — what would need to be simplified or explained to a first-time visitor?",
        "Reflection — what could make the activity unsafe, disrespectful or difficult to deliver?",
      ]),
      worksheetMaterialM3("m3-mat3", "Worksheet 2 – Product – Culture – People Canvas", [
        "Product",
        "Culture / story / practice",
        "People / host",
        "Hands-on visitor action",
        "Key learning point",
        "What should not be shared publicly",
        "Takeaway / memory",
        "Reflection — does the experience depend on all three pillars?",
        "Reflection — what would be lost if the cultural story was removed?",
        "Reflection — how will the local community remain in control of the story?",
      ]),
      worksheetMaterialM3("m3-mat4", "Worksheet 3 – Attraction and Diversification Design", [
        "Rural site / farm",
        "Learning-by-doing attraction",
        "Target visitor",
        "Educational programme or event",
        "Value-added product",
        "Safety / accessibility consideration",
        "Local benefit",
        "Reflection — which element creates the strongest reason to visit?",
        "Reflection — which element creates income beyond the basic visit?",
        "Reflection — which idea can realistically be delivered with existing resources?",
      ]),
      worksheetMaterialM3("m3-mat5", "Worksheet 4 – Living Heritage and Social Hub Canvas", [
        "Heritage asset / building / practice",
        "What visitors can see or learn",
        "Interactive or educational element",
        "Community role",
        "Possible small social-hub function",
        "Local product / service connection",
        "Permission / sensitivity check",
        "Reflection — how does the idea keep heritage active rather than static?",
        "Reflection — how can local people benefit even when they are not tourists?",
        "Reflection — what cultural boundary must be respected?",
      ]),
      worksheetMaterialM3("m3-mat6", "Worksheet 5 – Digital Footprint Starter Plan", [
        "Experience / business name",
        "One-sentence description",
        "Map / location information",
        "Contact method",
        "Five essential photos",
        "Primary social channel",
        "Review / map channel",
        "Monthly update routine",
        "Reflection — can a visitor understand what you offer in two minutes?",
        "Reflection — can they find you easily?",
        "Reflection — which information will become outdated fastest?",
      ]),
      worksheetMaterialM3("m3-mat7", "Worksheet 6 – Nambawan Experience and 1-Minute Pitch", [
        "Experience name / Hook",
        "Target visitor",
        "Hands-on Action",
        "Kastom / cultural story or knowledge",
        "Takeaway",
        "Before the visit",
        "During the visit",
        "After the visit",
        "Three main barriers in your context",
        "One practical response to each barrier",
        "Reflection — can you explain the experience in 60 seconds?",
        "Reflection — is the visitor doing something, not only watching?",
        "Reflection — is the local cultural value clear and respectfully presented?",
      ]),
      {
        id: "m3-mat8",
        type: "checklist",
        title: "How island communities can start",
        note: "Real content — D3.2 Module 3 Learning Content, \"How Island Communities Can Start\"",
        checklistItems: [
          "Start with what already exists — one product, activity, story, landscape feature, traditional skill or routine that is real and available",
          "Add the cultural meaning — how ancestors used it, what story is connected with it, what should visitors understand",
          "Identify the people — decide who can explain, demonstrate or host the activity",
          "Create one hands-on action — something safe and realistic the visitor can do",
          "Define the takeaway — a product, skill, recipe, story, photograph, souvenir or new understanding",
          "Make it discoverable — a basic digital footprint with accurate information, location, photos and contact details",
          "Test and improve — try the experience with a small group, collect feedback and improve before expanding it",
        ],
      },
      noteMaterial("m3-mat9", "case-study", "Visit to Teouma Valley Farm (owner Michelle Prendergast, Vanuatu)", "Real video — https://www.youtube.com/watch?v=VEl-GhijywA"),
      noteMaterial("m3-mat10", "photo-story", "Making traditional LapLap at Api Farm (Vanuatu)", "Real video — https://www.youtube.com/watch?v=QBAcjsRyPPE"),
      noteMaterial("m3-mat11", "case-study", "Visit to Api Farm (Vanuatu)", "Real video — https://www.youtube.com/watch?v=LW6aKTMrj2E"),
      noteMaterial("m3-mat12", "case-study", "Visit to 83 Islands Distillery (Vanuatu)", "Real video — https://www.youtube.com/watch?v=ArKrksl_gpM"),
      noteMaterial("m3-mat13", "case-study", "Visit to Gaston Chocolat factory (owner Olivier, Vanuatu)", "Real video — https://www.youtube.com/watch?v=5elGIW1SzuY"),
      noteMaterial("m3-mat14", "case-study", "Visit to Tanna Coffee (Vanuatu)", "Real video, no transcript — https://www.youtube.com/watch?v=YGhmIqbmyWY"),
      noteMaterial("m3-mat15", "interview-video", "Interview: Million Dollar Point Restaurant and Bar (Vanuatu)", "Real video — https://www.youtube.com/watch?v=rzYGbEQi1u4"),
    ],
    references: [
      "AGRI-TOUR New Edu presentation: Promoting Rural Culture in Islands — How to Import the Agritourism Model in the Pacific Islands? (New Edu, n.o., prepared for the AGRI-TOUR Vanuatu Capacity Building)",
      "Case study: Madonan Farm Park, Kľačany, Slovakia",
      "Case study: Lišov Museum, Lišov, Slovakia — Gallery of Masks and living-heritage village initiative",
      "AGRI-TOUR Vanuatu farm and producer visits: Teouma Valley Farm, Api Farm, 83 Islands Distillery, Gaston Chocolat, Tanna Coffee, Million Dollar Point Restaurant and Bar (where available on the project platform)",
    ],
  },
  {
    id: "m4",
    title: "Module 4: Precision Agriculture for Micro-Farms (SUA)",
    owner: "SUA",
    intro:
      "This module shows how precision agriculture can be adapted to small farms, micro-farms and agritourism " +
      "settings using affordable, practical and locally relevant tools. Rather than expensive machinery and " +
      "satellites, the module builds on a simple decision cycle — Measure, Understand, Act, Evaluate, " +
      "Communicate — and on tools such as a soil moisture sensor, a small weather station, a drone, or a " +
      "digital farm diary. Author: prof. Ing. Zuzana Palková, PhD. (Slovak University of Agriculture in " +
      "Nitra).",
    lessons: [
      {
        id: "m4-l1",
        title: "4.1 Precision Agriculture for Micro-Farms: Meaning, Relevance and Starting Points",
        content:
          "<h3>Learning objectives</h3>" +
          "<ul>" +
          "<li>define precision agriculture in practical terms;</li>" +
          "<li>explain why micro-farms need to be productive, sustainable and visible;</li>" +
          "<li>identify how precision agriculture differs from technology-driven innovation;</li>" +
          "<li>describe why technology must fit the farm and not the other way around.</li>" +
          "</ul>" +
          "<h3>Why this topic matters</h3>" +
          "<p>Micro-farms face climate uncertainty, irregular rainfall, limited land, labour and financial " +
          "resources, rising input costs and growing consumer demand for transparency. The core message: small " +
          "farms need to be <strong>productive, sustainable and visible</strong>. Precision agriculture can " +
          "support all three dimensions by helping farmers use resources more carefully and explain their " +
          "practices to visitors.</p>" +
          "<h3>Precision agriculture as better decision-making</h3>" +
          "<p>It means using observation, data and technology to support better farm decisions — applying the " +
          "right input in the right place, at the right time and in the right amount, based on real " +
          "conditions. On a micro-farm this does not have to mean an expensive system. It may start with one " +
          "soil moisture sensor, a simple weather station, a drone image, a mobile application, a spreadsheet, " +
          "a farm diary or a QR code.</p>" +
          "<h3>Micro-farm reality</h3>" +
          "<p>A micro-farm usually works with a smaller area, fewer workers, limited investment capacity and " +
          "close contact with local customers or visitors. For this reason, the technology used must be: " +
          "affordable, simple to use, easy to maintain, locally relevant, useful for daily decisions, and " +
          "scalable step by step.</p>" +
          "<h3>From routine to evidence-supported decisions</h3>" +
          "<p>Traditional farming experience remains essential — precision agriculture does not replace it; it " +
          "adds measurement, observation and records. Instead of watering only by routine, a farmer can check " +
          "whether the soil and crop really need water.</p>" +
          "<h3>Relevance for agritourism</h3>" +
          "<p>Precision agriculture makes farm decisions visible to visitors. A sensor, a drone image or a " +
          "digital diary becomes more than a management tool — it helps the farmer explain care, " +
          "responsibility and sustainability, making the farm story more credible.</p>" +
          "<h3>Applied learning activity: Micro-Farm Problem–Tool Match</h3>" +
          "<p>Choose one micro-farm and identify one real problem: water use, crop stress, weak promotion, " +
          "visitor engagement or climate risk. Select one simple precision tool that could help and explain " +
          "why it fits the farm. (See Worksheet 1 under supplementary materials below.)</p>" +
          "<h3>Key takeaways</h3>" +
          "<ul>" +
          "<li>Precision agriculture is not only for large farms.</li>" +
          "<li>Micro-farms should start from real needs, not from technology.</li>" +
          "<li>The value of a tool depends on whether it improves a decision.</li>" +
          "<li>Precision agriculture can support production, sustainability and visitor communication.</li>" +
          "</ul>" +
          "<h3>Self-check</h3>" +
          "<ul>" +
          "<li>I can explain precision agriculture in one sentence.</li>" +
          "<li>I can name three pressures faced by micro-farms.</li>" +
          "<li>I can justify why a simple tool may be better than a complex system.</li>" +
          "</ul>" +
          "<h3>Reflection</h3>" +
          "<p>Write a short response (150–200 words): Which idea from this unit could be realistically used on " +
          "a small farm in your region? What information would a farmer need before applying it? How could the " +
          "idea be explained to a visitor in simple language?</p>",
        video: {
          youtubeId: "a1KFgO1732I",
          checkpoints: [
            {
              id: "m4-l1-cp1",
              atSeconds: 399,
              rewindToSeconds: 362,
              question: {
                id: "m4-l1-cp1-q",
                question: "According to the SUA presentation, precision agriculture is NOT only about what?",
                options: [
                  "Expensive machinery, expensive technology or very sophisticated skills",
                  "Reducing costs",
                  "Collecting data from the farm",
                  "Data-driven decision-making",
                ],
                correctIndex: 0,
              },
            },
            {
              id: "m4-l1-cp2",
              atSeconds: 760,
              rewindToSeconds: 634,
              question: {
                id: "m4-l1-cp2-q",
                question: "What does the presentation say must happen before adopting any new farm technology?",
                options: [
                  "The technology must fit the farm's real, locally relevant needs — not the other way around",
                  "The farm must first buy the newest and most advanced equipment available",
                  "The farm must already have fast, reliable internet everywhere",
                  "The farm must copy exactly what large European cereal farms do",
                ],
                correctIndex: 0,
              },
            },
            {
              id: "m4-l1-cp3",
              atSeconds: 1065,
              rewindToSeconds: 1025,
              question: {
                id: "m4-l1-cp3-q",
                question: "What is the basic decision cycle of precision agriculture described in the presentation?",
                options: [
                  "Measure → Understand → Act → Evaluate → Communicate",
                  "Buy the technology → install it → forget about it",
                  "Drone first, then sensors, then AI",
                  "Plan → fund → sell",
                ],
                correctIndex: 0,
              },
            },
            {
              id: "m4-l1-cp4",
              atSeconds: 2060,
              rewindToSeconds: 1946,
              question: {
                id: "m4-l1-cp4-q",
                question: "According to the presentation, what is the first step in using precision agriculture to enrich agritourism?",
                options: [
                  "Make sustainability visible to visitors",
                  "Install the most advanced sensors available",
                  "Reduce the number of farm visitors",
                  "Hide technical details from visitors",
                ],
                correctIndex: 0,
              },
            },
            {
              id: "m4-l1-cp5",
              atSeconds: 2560,
              rewindToSeconds: 2506,
              question: {
                id: "m4-l1-cp5-q",
                question: "In the presenter's research, what do small and family farmers say is the main barrier to precision agriculture?",
                options: [
                  "High investment costs",
                  "Too much free time",
                  "Excessive government support",
                  "Lack of interest from tourists",
                ],
                correctIndex: 0,
              },
            },
            {
              id: "m4-l1-cp6",
              atSeconds: 2670,
              rewindToSeconds: 2617,
              question: {
                id: "m4-l1-cp6-q",
                question: "Which risk, specific to drones, does the presentation mention?",
                options: [
                  "Safety, privacy rules and certification/licensing requirements",
                  "Drones cannot be used on any kind of farm",
                  "Drones remove the need for any farmer knowledge",
                  "Drones are illegal everywhere in Europe",
                ],
                correctIndex: 0,
              },
            },
            {
              id: "m4-l1-cp7",
              atSeconds: 3310,
              rewindToSeconds: 3257,
              question: {
                id: "m4-l1-cp7-q",
                question: "What is presented as the final key message of the lecture?",
                options: [
                  "Precision agriculture is not only for large farms — it matters for micro-farms too, if used wisely",
                  "Micro-farms should avoid any new technology",
                  "Agritourism has no real connection to precision agriculture",
                  "Only fully automated farms can benefit from data",
                ],
                correctIndex: 0,
              },
            },
          ],
        },
        aiSummaryPrompt:
          "Write a short summary (100–150 words) of this lesson: what precision agriculture means for a " +
          "micro-farm, and one way it could realistically help a small farm you know (real or imagined).",
      },
      {
        id: "m4-l2",
        title: "4.2 The Precision Agriculture Decision Cycle",
        content:
          "<h3>Learning objectives</h3>" +
          "<ul>" +
          "<li>describe the five-step decision cycle used in the module;</li>" +
          "<li>distinguish between collecting data and interpreting data;</li>" +
          "<li>explain why evaluation and communication are part of precision agriculture;</li>" +
          "<li>use the cycle to analyse one small-farm decision.</li>" +
          "</ul>" +
          "<h3>1. Measure</h3>" +
          "<p>The farmer collects information from soil, weather, crops, pests, harvest quality or visitors. " +
          "Measurement does not always need to be digital — it can include photos, field notes, visual " +
          "observation or simple records.</p>" +
          "<h3>2. Understand</h3>" +
          "<p>Data become useful only when connected with farming knowledge. Low soil moisture, for example, " +
          "must be interpreted in relation to crop type, root depth, weather, growth stage and soil " +
          "conditions.</p>" +
          "<h3>3. Act</h3>" +
          "<p>The farmer uses the information to irrigate, fertilise, protect crops, harvest, adjust visitor " +
          "routes or prepare a demonstration. Action should be proportionate and linked to the original " +
          "problem.</p>" +
          "<h3>4. Evaluate</h3>" +
          "<p>After action, the farmer checks whether the decision worked. Did the plants recover? Was water " +
          "saved? Did visitors understand the demonstration? Evaluation turns one decision into learning for " +
          "the next season.</p>" +
          "<div class=\"micro-quiz-slot\" data-micro-quiz-id=\"m4-l2-mq1\"></div>" +
          "<h3>5. Communicate</h3>" +
          "<p>For agritourism, communication is part of the system. The same information that supports farm " +
          "management can also become a story for visitors: how the farm saves water, protects soil, monitors " +
          "crops or learns from previous seasons.</p>" +
          "<div class=\"micro-quiz-slot\" data-micro-quiz-id=\"m4-l2-mq2\"></div>" +
          "<h3>Digital farm diaries</h3>" +
          "<p>A digital diary can record planting, irrigation, fertilisation, pests, harvest dates, yield, " +
          "quality, weather notes and visitor feedback. It may be a mobile app, spreadsheet, calendar or shared " +
          "online document. Over time, records help the farmer compare seasons and explain production more " +
          "clearly.</p>" +
          "<h3>Applied learning activity: Decision Cycle Canvas</h3>" +
          "<p>Take one decision, such as irrigation, fertilisation or visitor route planning. Complete the " +
          "five steps: Measure, Understand, Act, Evaluate and Communicate. (Worksheet 2.)</p>" +
          "<h3>Key takeaways</h3>" +
          "<ul>" +
          "<li>Data alone do not make decisions.</li>" +
          "<li>The farmer must interpret data in context.</li>" +
          "<li>Evaluation is needed to learn whether the action worked.</li>" +
          "<li>Communication connects precision agriculture with agritourism.</li>" +
          "</ul>" +
          "<h3>Self-check</h3>" +
          "<ul>" +
          "<li>I can describe all five steps in the decision cycle.</li>" +
          "<li>I can explain why data interpretation matters.</li>" +
          "<li>I can turn one farm decision into a visitor story.</li>" +
          "</ul>" +
          "<h3>Reflection</h3>" +
          "<p>Write a short response (150–200 words) applying this unit to one real or hypothetical " +
          "micro-farm.</p>",
        aiSummaryPrompt:
          "Summarize the five-step decision cycle from this lesson (Measure, Understand, Act, Evaluate, " +
          "Communicate), and briefly describe how you'd apply it to one real decision on a small farm — e.g. " +
          "irrigation, fertilising, or planning a visitor route.",
        microQuizzes: [
          {
            id: "m4-l2-mq1",
            question: "According to the decision cycle in this lesson, what is the purpose of the \"Evaluate\" step?",
            options: [
              "To check whether the action actually worked, turning the decision into learning for next season",
              "To collect the first round of raw data from the field",
              "To decide what action to take before any data is collected",
              "To replace the need for communication with visitors",
            ],
            correctIndex: 0,
          },
          {
            id: "m4-l2-mq2",
            question: "In the decision cycle, what does the \"Communicate\" step specifically add, according to this lesson?",
            options: [
              "It turns farm information into a story that visitors can also learn from",
              "It is only used internally and never shared with visitors",
              "It happens before any data is measured",
              "It replaces the need to evaluate whether an action worked",
            ],
            correctIndex: 0,
          },
        ],
      },
      {
        id: "m4-l3",
        title: "4.3 Soil, Water and Smart Irrigation",
        content:
          "<h3>Learning objectives</h3>" +
          "<ul>" +
          "<li>explain why water is a strong starting point for precision agriculture;</li>" +
          "<li>identify simple tools for smart irrigation on micro-farms;</li>" +
          "<li>analyse when irrigation is actually needed;</li>" +
          "<li>connect irrigation decisions with sustainability communication.</li>" +
          "</ul>" +
          "<h3>Water as a starting point</h3>" +
          "<p>Water directly affects crop growth, product quality and productivity. Climate change and " +
          "irregular rainfall make water management increasingly important — for micro-farms, wasted water can " +
          "mean unnecessary costs and environmental pressure.</p>" +
          "<h3>Smart irrigation does not need to be complex</h3>" +
          "<p>It may include drip irrigation, timers, soil moisture sensors, rainfall monitoring, simple " +
          "irrigation schedules and farmer observation supported by data. The goal is simple: use water only " +
          "when and where it is needed.</p>" +
          "<h3>From visual impression to evidence</h3>" +
          "<p>The soil surface may look dry while deeper layers still contain water. A sensor or careful " +
          "monitoring can prevent unnecessary watering, or help apply water before serious crop stress " +
          "occurs.</p>" +
          "<div class=\"micro-quiz-slot\" data-micro-quiz-id=\"m4-l3-mq1\"></div>" +
          "<h3>Case study: the CODECS Living Lab</h3>" +
          "<p>The presentation uses the Slovak Living Lab from the CODECS project as a practical example — " +
          "soil moisture sensors, weather stations and IoT devices support irrigation decisions and can also " +
          "be used for farm demonstrations and virtual farm tours. The learning point: a tool used for farm " +
          "management can also teach visitors about water-saving.</p>" +
          "<h3>Sustainability message</h3>" +
          "<p>Smart irrigation is easy to explain to visitors. A farmer can say: \"We do not water randomly; " +
          "we check the soil and use water only when plants need it.\" This message makes sustainability " +
          "visible and concrete.</p>" +
          "<h3>Applied learning activity: Irrigation Decision Worksheet</h3>" +
          "<p>Given a simple farm situation (soil moisture, rainfall forecast, crop stage, temperature), " +
          "decide whether to irrigate, what extra information is needed, and how the decision could be " +
          "explained to visitors. (Worksheet 3.)</p>" +
          "<h3>Key takeaways</h3>" +
          "<ul>" +
          "<li>Water is a practical starting point for precision agriculture.</li>" +
          "<li>Smart irrigation can be simple and affordable.</li>" +
          "<li>Soil moisture must be interpreted in context.</li>" +
          "<li>Water-saving can become a strong agritourism message.</li>" +
          "</ul>" +
          "<h3>Self-check</h3>" +
          "<ul>" +
          "<li>I can explain when a soil moisture sensor is useful.</li>" +
          "<li>I can name three tools used in smart irrigation.</li>" +
          "<li>I can create one visitor-friendly water-saving message.</li>" +
          "</ul>" +
          "<h3>Reflection</h3>" +
          "<p>Write a short response (150–200 words) applying this unit to one real or hypothetical " +
          "micro-farm.</p>",
        aiSummaryPrompt:
          "Summarize the key points about water and smart irrigation from this lesson, and briefly explain " +
          "when you would — and wouldn't — irrigate a small farm, based on evidence rather than guesswork.",
        microQuizzes: [
          {
            id: "m4-l3-mq1",
            question: "Why can the soil surface be misleading when deciding whether to irrigate, according to this lesson?",
            options: [
              "The surface may look dry while deeper soil layers still hold water",
              "Soil colour always indicates its nutrient level",
              "Surface appearance has no connection to irrigation decisions at all",
              "A dry-looking surface always means the crop needs no water whatsoever",
            ],
            correctIndex: 0,
          },
        ],
      },
      {
        id: "m4-l4",
        title: "4.4 Drones, Images and Farm Monitoring",
        content:
          "<h3>Learning objectives</h3>" +
          "<ul>" +
          "<li>explain how drones can support observation of micro-farms;</li>" +
          "<li>identify what can and cannot be concluded from aerial images;</li>" +
          "<li>describe how drone imagery can support both monitoring and storytelling;</li>" +
          "<li>recognise safety, privacy and proportionality concerns.</li>" +
          "</ul>" +
          "<h3>Seeing the farm from above</h3>" +
          "<p>Drones allow farmers to observe the farm from a different perspective. From above it may be " +
          "easier to see dry areas, weak crop growth, erosion, drainage issues, pest damage, crop-row " +
          "differences or visitor routes.</p>" +
          "<h3>Monitoring over time</h3>" +
          "<p>If images are collected regularly, they can document seasonal changes and help the farmer " +
          "compare how the farm develops — supporting both farm management and promotion and education.</p>" +
          "<h3>Visible crop stress and limitations</h3>" +
          "<p>A basic drone image can show visible differences, but it does not replace expert diagnosis — a " +
          "weak area still needs closer inspection. In advanced cases, multispectral imagery may provide " +
          "additional information, but simple visual imagery can already be useful for many micro-farms.</p>" +
          "<h3>Storytelling value</h3>" +
          "<p>For agritourism, drone images can show the beauty of the farm, crop diversity, landscape, water " +
          "sources and visitor routes — useful at the beginning of a tour or on the website to explain the " +
          "farm layout.</p>" +
          "<div class=\"micro-quiz-slot\" data-micro-quiz-id=\"m4-l4-mq1\"></div>" +
          "<h3>Responsible use</h3>" +
          "<p>Drones can be attractive, but they also require attention to safety, privacy, visitors, " +
          "neighbouring properties and legal rules. Technology should support the farm story and not replace " +
          "the farmer, land, product and human relationship.</p>" +
          "<h3>Applied learning activity: Read the Farm from Above</h3>" +
          "<p>Given (or imagining) an aerial farm image, identify what information can be interpreted " +
          "directly, what needs field verification, and how the image could be used during a visitor tour. " +
          "(Worksheet 4.)</p>" +
          "<h3>Key takeaways</h3>" +
          "<ul>" +
          "<li>Drone imagery can reveal patterns that are not visible from the ground.</li>" +
          "<li>Images need interpretation and field verification.</li>" +
          "<li>Drone views can also support visitor orientation and promotion.</li>" +
          "<li>Drone use must respect safety, privacy and authenticity.</li>" +
          "</ul>" +
          "<h3>Self-check</h3>" +
          "<ul>" +
          "<li>I can name three uses of drone imagery on a micro-farm.</li>" +
          "<li>I can explain one limitation of aerial images.</li>" +
          "<li>I can design a visitor explanation using a drone image.</li>" +
          "</ul>" +
          "<h3>Reflection</h3>" +
          "<p>Write a short response (150–200 words) applying this unit to one real or hypothetical " +
          "micro-farm.</p>",
        aiSummaryPrompt:
          "Summarize what drones can — and cannot — tell a farmer about their fields, and describe one way " +
          "drone imagery could be used both for farm management and for a visitor tour.",
        microQuizzes: [
          {
            id: "m4-l4-mq1",
            question: "Besides farm monitoring, what else does this lesson say drone imagery can support?",
            options: [
              "Visitor storytelling — showing the farm's beauty, layout and routes",
              "Automatically eliminating pests",
              "Replacing the farmer's relationship with visitors",
              "Avoiding all safety and privacy rules",
            ],
            correctIndex: 0,
          },
        ],
      },
      {
        id: "m4-l5",
        title: "4.5 Sustainability, Risks and Step-by-Step Implementation",
        content:
          "<h3>Learning objectives</h3>" +
          "<ul>" +
          "<li>explain how precision agriculture can make sustainability visible;</li>" +
          "<li>identify risks and limitations for micro-farms;</li>" +
          "<li>apply a simple step-by-step model for introducing one tool;</li>" +
          "<li>avoid technology without a clear purpose.</li>" +
          "</ul>" +
          "<h3>Sustainability made visible</h3>" +
          "<p>Farms, hotels and destinations often say they are sustainable, but visitors increasingly ask " +
          "what this means in practice. Precision agriculture can provide concrete examples: monitoring water " +
          "use, using drip irrigation, recording fertilisation, reducing unnecessary pesticide pressure, " +
          "protecting soil and documenting production practices.</p>" +
          "<h3>Climate resilience</h3>" +
          "<p>Monitoring soil, water, weather and crop condition can help farmers respond to drought, heat, " +
          "irregular rainfall and new pest pressures, supporting resilience while keeping decisions realistic " +
          "and local.</p>" +
          "<h3>Risks and limitations</h3>" +
          "<p>The presentation highlights several risks: high investment costs, lack of digital skills, weak " +
          "internet connection, device maintenance, incorrect data interpretation, technology without a clear " +
          "purpose, drone safety and privacy rules, and loss of authenticity in agritourism.</p>" +
          "<div class=\"micro-quiz-slot\" data-micro-quiz-id=\"m4-l5-mq1\"></div>" +
          "<h3>Step-by-step model</h3>" +
          "<p>Micro-farms can start by identifying one problem, choosing one simple tool, testing it on a " +
          "small scale, measuring the benefit, and turning the practice into a story. This <em>problem – tool " +
          "– test – benefit – story</em> model helps avoid overinvestment.</p>" +
          "<h3>Authenticity first</h3>" +
          "<p>Precision agriculture should not make the farm feel artificial. Visitors come for people, food, " +
          "landscape, culture and atmosphere. Technology should support the farm story, not replace it.</p>" +
          "<h3>Applied learning activity: One Tool, One Problem, One Season</h3>" +
          "<p>Select one farm problem and propose a small test of one tool for one crop, field, season or " +
          "visitor activity. Define how success will be measured and how the result can be communicated. " +
          "(Worksheet 5.)</p>" +
          "<h3>Key takeaways</h3>" +
          "<ul>" +
          "<li>Sustainability must be shown through concrete practices.</li>" +
          "<li>Technology can create risk if it has no purpose or is hard to maintain.</li>" +
          "<li>A micro-farm can start with one small test.</li>" +
          "<li>The farmer, land and product remain at the centre.</li>" +
          "</ul>" +
          "<h3>Self-check</h3>" +
          "<ul>" +
          "<li>I can list four risks of digital tools on micro-farms.</li>" +
          "<li>I can design a small-scale test of one tool.</li>" +
          "<li>I can turn one smart practice into a simple sustainability story.</li>" +
          "</ul>" +
          "<h3>Reflection</h3>" +
          "<p>Write a short response (150–200 words) applying this unit to one real or hypothetical " +
          "micro-farm.</p>",
        aiSummaryPrompt:
          "Summarize the step-by-step model (problem – tool – test – benefit – story) and the main risks of " +
          "adopting new technology on a micro-farm, then describe how you'd introduce one precision-agriculture " +
          "tool without losing the farm's authenticity.",
        microQuizzes: [
          {
            id: "m4-l5-mq1",
            question: "Which of these is listed in this lesson as a real risk of adopting new farm technology?",
            options: [
              "Adopting technology without a clear purpose",
              "Having too much authenticity",
              "Too much interaction between farmers and visitors",
              "Owning too few digital tools",
            ],
            correctIndex: 0,
          },
        ],
      },
      {
        id: "m4-l6",
        title: "4.6 Smart Agritourism and Digital Storytelling",
        content:
          "<h3>Learning objectives</h3>" +
          "<ul>" +
          "<li>explain how a farm practice can become a visitor experience;</li>" +
          "<li>design a smart agritourism activity using one precision tool;</li>" +
          "<li>create a clear sustainability message for visitors;</li>" +
          "<li>use simple digital storytelling to build trust and transparency.</li>" +
          "</ul>" +
          "<h3>From farm practice to visitor experience</h3>" +
          "<p>A soil sensor helps the farmer know when plants need water — and can also become a " +
          "demonstration. A weather station supports farm management and can teach visitors about climate. " +
          "Drip irrigation saves water and can be shown in a water-saving workshop. A digital diary can become " +
          "a \"from seed to plate\" story.</p>" +
          "<h3>Examples of smart agritourism activities</h3>" +
          "<p>Smart farm walks, soil moisture demonstrations, drone-view farm presentations, water-saving " +
          "workshops, from-soil-to-plate experiences, QR-coded product tastings, climate-smart farming corners, " +
          "or a children's activity called \"Young Farm Scientist\".</p>" +
          "<h3>Digital storytelling and promotion</h3>" +
          "<p>Precision agriculture provides real communication content: short field videos, before-and-after " +
          "visuals, farmer explanations, drone shots, QR codes, and educational posts. The lecture's message: " +
          "do not only say \"we are sustainable\" — show how sustainability works.</p>" +
          "<h3>Example: Water-Smart Garden Walk</h3>" +
          "<p>A small vegetable farm uses a soil moisture sensor and drip irrigation. Visitors first guess " +
          "whether plants need water, then check the soil with the sensor, learn how drip irrigation works, " +
          "and taste vegetables grown with careful water use. The promotional message: \"Taste vegetables grown " +
          "with respect for every drop of water.\"</p>" +
          "<h3>Discussion and adaptation</h3>" +
          "<p>The final step is to adapt the idea to local farms and regions — considering which tool is " +
          "realistic, what problem can be solved with simple data, how to explain smart farming to visitors, " +
          "and how to combine tradition and innovation without losing authenticity.</p>" +
          "<h3>Applied learning activity: Design a Smart Agritourism Experience</h3>" +
          "<p>Choose a farm type, one precision tool, a visitor activity, a sustainability message and a " +
          "promotional sentence. The result should be practical enough for a real farmer with limited " +
          "resources. (Worksheet 6.)</p>" +
          "<h3>Key takeaways</h3>" +
          "<ul>" +
          "<li>Real farming practices can become educational visitor experiences.</li>" +
          "<li>Smart agritourism should be simple, authentic and meaningful.</li>" +
          "<li>Digital tools can build trust when they make practices transparent.</li>" +
          "<li>Good storytelling shows how sustainability works.</li>" +
          "</ul>" +
          "<h3>Self-check</h3>" +
          "<ul>" +
          "<li>I can turn a soil sensor, drone image or QR code into a visitor activity.</li>" +
          "<li>I can write a short visitor-friendly sustainability message.</li>" +
          "<li>I can explain how smart farming and agritourism support each other.</li>" +
          "</ul>" +
          "<h3>Module summary and proficiency test</h3>" +
          "<p>A 10-question test follows to check understanding of the module (pass mark: at least 7/10). " +
          "Scoring guide: 8–10 correct = strong understanding; 6–7 = acceptable, review the units linked to " +
          "incorrect answers; 0–5 = review the module materials before continuing.</p>",
        quiz: {
          questions: [
            {
              id: "m4-q1",
              question: "Which statement best describes precision agriculture in this module?",
              options: [
                "A system used only by large farms with expensive machinery",
                "A practical approach using observation, data and technology to support better farm decisions",
                "A marketing term for organic farming",
                "A way to replace farmer experience completely",
              ],
              correctIndex: 1,
            },
            {
              id: "m4-q2",
              question: "For micro-farms, precision agriculture should be:",
              options: [
                "Expensive and highly automated",
                "Standardised exactly like large cereal farms",
                "Affordable, simple, locally relevant and scalable step by step",
                "Used only for export-oriented farms",
              ],
              correctIndex: 2,
            },
            {
              id: "m4-q3",
              question: "What is the correct order of the decision cycle used in the module?",
              options: [
                "Act – Measure – Communicate – Understand – Evaluate",
                "Measure – Understand – Act – Evaluate – Communicate",
                "Communicate – Act – Measure – Evaluate – Understand",
                "Understand – Communicate – Measure – Act – Evaluate",
              ],
              correctIndex: 1,
            },
            {
              id: "m4-q4",
              question: "Why are soil moisture sensors useful for small farms?",
              options: [
                "They decide everything automatically without farmer interpretation",
                "They help farmers understand whether irrigation may really be needed",
                "They replace rainfall monitoring",
                "They are used only for visitor entertainment",
              ],
              correctIndex: 1,
            },
            {
              id: "m4-q5",
              question: "What is the main goal of smart irrigation in the module?",
              options: [
                "To water crops every day at the same time",
                "To use water only when and where it is needed",
                "To replace all farmer decisions with software",
                "To increase water use in dry periods",
              ],
              correctIndex: 1,
            },
            {
              id: "m4-q6",
              question: "Which statement about drones is most accurate?",
              options: [
                "Drones can show patterns from above, but the results still need interpretation and field verification",
                "Drones always identify the exact cause of every crop problem",
                "Drones are useful only for large farms",
                "Drones should replace visitor explanations",
              ],
              correctIndex: 0,
            },
            {
              id: "m4-q7",
              question: "A digital farm diary can help a micro-farm mainly by:",
              options: [
                "Removing the need for observations",
                "Turning seasonal experience into structured records",
                "Guaranteeing higher yield",
                "Replacing farm tours",
              ],
              correctIndex: 1,
            },
            {
              id: "m4-q8",
              question: "How can precision agriculture support sustainability communication?",
              options: [
                "By making broad claims without evidence",
                "By showing concrete practices such as water monitoring, drip irrigation or crop records",
                "By hiding farm practices from visitors",
                "By using only technical language",
              ],
              correctIndex: 1,
            },
            {
              id: "m4-q9",
              question: "Which risk is specifically mentioned in the module?",
              options: [
                "Too many visitors always improve authenticity",
                "Incorrect interpretation of data",
                "Precision agriculture has no maintenance needs",
                "Weak internet connection improves data collection",
              ],
              correctIndex: 1,
            },
            {
              id: "m4-q10",
              question: "What is the main idea of smart agritourism in this module?",
              options: [
                "To create artificial attractions unrelated to farming",
                "To turn real farming practices into educational visitor experiences",
                "To use technology only for social media",
                "To avoid explaining production methods to visitors",
              ],
              correctIndex: 1,
            },
          ],
        },
      },
    ],
    supplementaryMaterials: [
      {
        id: "m4-mat1",
        type: "fact-sheet",
        title: "Module glossary",
        note: "Real content — D3.2 Module 4 Scripts & Annexes, Section 2",
        body:
          "<dl>" +
          MODULE4_GLOSSARY.map(({ term, definition }) => `<dt>${term}</dt><dd>${definition}</dd>`).join("") +
          "</dl>",
        glossaryGame: MODULE4_GLOSSARY,
      },
      worksheetMaterial("m4-mat2", "Worksheet 1 – Micro-Farm Problem–Tool Match", [
        "Type of farm",
        "Main farm problem",
        "Why this problem matters",
        "Possible precision tool",
        "Why this tool fits the farm",
        "Expected benefit",
        "Possible visitor explanation",
      ]),
      worksheetMaterial("m4-mat3", "Worksheet 2 – Decision Cycle Canvas", [
        "Decision to be made",
        "Measure: what information is collected?",
        "Understand: what does the information mean?",
        "Act: what will the farmer do?",
        "Evaluate: how will success be checked?",
        "Communicate: how will this be explained to visitors?",
      ]),
      worksheetMaterial("m4-mat4", "Worksheet 3 – Irrigation Decision Worksheet", [
        "Crop and growth stage",
        "Current soil moisture information",
        "Recent rainfall",
        "Weather forecast",
        "Farmer observation",
        "Would you irrigate today? Why / why not?",
        "What could happen if the decision is wrong?",
        "How would you explain the decision to visitors?",
      ]),
      worksheetMaterial("m4-mat5", "Worksheet 4 – Farm Image / Drone Interpretation", [
        "What can be seen from above?",
        "Which areas look different?",
        "What could be the possible reasons?",
        "What must be checked in the field?",
        "How could this image be used in a farm tour?",
        "What privacy or safety issues must be considered?",
      ]),
      worksheetMaterial("m4-mat6", "Worksheet 5 – One Tool, One Problem, One Season", [
        "Problem to solve",
        "Chosen tool",
        "Pilot area or crop",
        "Duration of the test",
        "What will be measured?",
        "How will benefit be evaluated?",
        "What is the next step if the test works?",
        "What is the next step if the test does not work?",
      ]),
      worksheetMaterial("m4-mat7", "Worksheet 6 – Smart Agritourism Experience Template", [
        "Type of farm",
        "Precision agriculture tool",
        "Visitor activity",
        "Sustainability message",
        "What visitors see",
        "What visitors do",
        "What visitors learn",
        "Promotional sentence",
      ]),
      {
        id: "m4-mat8",
        type: "checklist",
        title: "Step-by-step implementation model: problem – tool – test – benefit – story",
        note: "Real content — D3.2 Module 4 Scripts & Annexes, Unit 5 \"Step-by-step model\"",
        checklistItems: [
          "Identify one real problem on the farm",
          "Choose one simple, affordable tool",
          "Test it on a small scale (one crop, field or season)",
          "Measure the benefit",
          "Turn the practice into a visitor story",
        ],
      },
      {
        id: "m4-mat9",
        type: "case-study",
        title: "CODECS Slovak Living Lab: supporting irrigation decisions",
        note: "Real case study — D3.2 Module 4, Annex B",
        body:
          "<p>The presentation introduces the Slovak Living Lab – CODECS as a relevant case study. It describes " +
          "soil moisture sensors, weather stations and IoT devices as tools that support irrigation decisions " +
          "and can also be used for farm demonstrations and virtual farm tours. In this module, the case study " +
          "is used to show that precision agriculture is not only about collecting data — it is about " +
          "translating data into a practical decision and communicating the decision in an educational way.</p>",
      },
      {
        id: "m4-mat10",
        type: "case-study",
        title: "Dingle Peninsula, Ireland / PLOUTOS SIP5: sensor data, food tourism and local branding",
        note: "Real case study — D3.2 Module 4, Annex B",
        body:
          "<p>The presentation uses this case as an example of farm sensor data supporting smart farming, food " +
          "tourism, local branding and rural business diversification. It helps learners understand that farm " +
          "data can contribute not only to internal farm management, but also to local identity and tourism " +
          "value.</p>",
      },
      {
        id: "m4-mat11",
        type: "case-study",
        title: "Aegean Islands and Crete, Greece: AI, drones and precision agriculture for sustainable island tourism",
        note: "Real case study — D3.2 Module 4, Annex B",
        body:
          "<p>The presentation refers to AI, UAVs and precision agriculture as tools explored for sustainable " +
          "island agriculture and tourism development. This supports the module's focus on island and remote " +
          "contexts, where agriculture, tourism and climate vulnerability are connected.</p>",
      },
      noteMaterial("m4-mat12", "case-study", "Interview with a VAC student — Plant Science Cert III (Vanuatu Agricultural College)", "Real video — https://www.youtube.com/watch?v=RQygpO_AKk8"),
      noteMaterial("m4-mat13", "interview-video", "Interview with a VAC student — Agribusiness Cert IV", "Real video, no transcript — https://www.youtube.com/watch?v=__9XltiDXrk"),
    ],
    references: [
      "AGRI-TOUR SUA presentation: Precision Agriculture for Micro-Farms (prof. Ing. Zuzana Palková, PhD., Slovak University of Agriculture in Nitra)",
      "AGRI-TOUR related material: Farm to Fork in Practice (where available on the project platform)",
      "CODECS Horizon Europe project – Slovak Living Lab / Artificial Irrigation Management Systems",
      "PLOUTOS SIP5 / Dingle Peninsula case study",
      "Aegean Islands and Crete smart agriculture examples",
    ],
  },
  {
    id: "m5",
    title: "Module 5: Samoan Food Culture (NUS)",
    owner: "NUS",
    intro:
      "Food in Samoa is far more than nourishment. It is an expression of fa'a Samoa, identity, respect, " +
      "hospitality, family and community, connecting people to the land, the ocean and the traditional knowledge " +
      "that have supported Samoan communities for generations. This module introduces Samoan food culture as a " +
      "living heritage and examines the roles of traditional crops, particularly taro and coconut, in diets, " +
      "agriculture, culture and livelihoods, together with the nutritional value of traditional foods. It then " +
      "explores entrepreneurship based on local foods, follows food from plantation to plate through agritourism " +
      "and farm-to-table experiences, and closes with safeguarding Samoa's food heritage: protecting traditional " +
      "crops, recipes, preparation methods, knowledge and stories, and passing them on to future generations.",
    lessons: [
      {
        id: "m5-l1",
        title: "5.1 Introduction to Samoan Food Culture",
        content: `<h3>Learning objectives</h3>
<p>By the end of this unit, you will be able to:</p>
<ul>
<li>explain how food represents respect, hospitality, collective responsibility and identity in <em>fa'a Samoa</em>;</li>
<li>describe the significance of serving chiefs, church leaders and other leaders first, and what this order says about social structure;</li>
<li>identify locally grown and harvested foods as the cultural foundation of Samoan meals;</li>
<li>explain why visitors to a Samoan community need to understand food protocol.</li>
</ul>

<h3>Why start with food?</h3>
<p>Think about the last meal that mattered to you. It was probably important not because of the calories, but
because of who was there, who cooked it and what it meant. Scholars call the whole set of practices around food
(growing, gathering, preparing, serving, sharing and remembering) <strong>foodways</strong>. Foodways are learned,
not biologically inherited, which is why a dish can feel ordinary to the host and extraordinary to a guest.</p>
<p>A taro leaf, a coconut or a fish is a biological fact, but it is also a symbol. In one setting it is everyday
food; in another it is a gift that honours someone; in a third it may be avoided. The ingredient does not change,
but its meaning does. When you look at food in Samoa, you see more than nourishment: you see respect, hospitality
and shared responsibility. Visitors therefore do not simply buy a meal — they receive meanings, and anyone who
hosts visitors, designs a food trail or sells local produce shares a piece of culture that belongs to someone.</p>

<h3>Fa'a Samoa and food culture</h3>
<p><em>Fa'a Samoa</em> means "the Samoan way", the way of life that organises family, village, church and land:</p>
<ul>
<li><strong>The <em>aiga</em> (extended family)</strong> is the basic unit of life. A family includes many households and often many generations, linked to a family <em>matai</em>.</li>
<li><strong>The <em>matai</em> system</strong> gives each family and village a structure of leadership. <em>Matai</em> hold titles on behalf of the family, represent it in the village council (<em>fono</em>) and are responsible for its welfare and land.</li>
<li><strong>The <em>nu'u</em> (village)</strong> is governed by its <em>fono</em> and by committees, including women's committees and groups of untitled men and women, each with duties.</li>
<li><strong>The church (<em>lotu</em>)</strong> is central to village life. Church leaders and ministers are respected figures, and Sunday worship shapes the weekly rhythm of meals.</li>
</ul>
<p>Three values run through all of these, and you will see all three at the table:</p>
<table>
<thead><tr><th>Value</th><th>Meaning</th><th>How it appears in food</th></tr></thead>
<tbody>
<tr><td><em>Fa'aaloalo</em></td><td>Respect</td><td>Serving the right people first, in the right way; not eating before others are served</td></tr>
<tr><td><em>Alofa</em></td><td>Love, care, compassion</td><td>Cooking for the family, feeding visitors well, sharing with those in need</td></tr>
<tr><td><em>Tautua</em></td><td>Service</td><td>Younger or untitled members cooking, serving and working the plantation for the family and its leaders</td></tr>
</tbody>
</table>
<p>The NUS agritourism outline adds a wider idea, the <em>Pasifika Whole of Life</em> framework, which stresses
balance, respect and community. Food is one of the clearest places where this balance becomes visible.</p>

<div class="micro-quiz-slot" data-micro-quiz-id="m5-l1-mq1"></div>

<h3>Food as respect: who is served first?</h3>
<p>At formal meals and gatherings, the people honoured with the first and best food are:</p>
<ol>
<li><strong>High chiefs and chiefs (<em>matai</em>)</strong> — serving chiefs first reflects social hierarchy and respect at mealtimes;</li>
<li><strong>Church leaders and ministers</strong> — serving them first is a symbol of respect in food service;</li>
<li><strong>Government leaders and other officials</strong> — leaders in the modern state are also honoured as guests.</li>
</ol>
<p>The order is not a ranking of human worth. It acknowledges the responsibilities that leaders carry for the
family, the church and the community. Orators (<em>tulafale</em>) often speak for the host or the chief when food
is presented, and those who serve — often the younger and untitled members of the family — show <em>tautua</em>
through their work.</p>
<p>The pattern is flexible in ways that reveal its logic. On White Sunday (<em>Lotu a Tamaiti</em>), the day of the
children's church service, children are the guests of honour and are served first by the adults. In the same way,
visitors from outside the village (a <em>malaga</em> or visiting party) are honoured guests whose welcome is
expressed through food.</p>
<ul>
<li><strong>Serving order is observed, not improvised.</strong> If you are a guest, wait to be invited to eat and follow the lead of your hosts.</li>
<li><strong>Respect includes the quality and quantity of food.</strong> The best portions, the freshest fish and the most carefully prepared dishes go to those being honoured.</li>
</ul>

<h3>Hospitality and generosity</h3>
<p>Hospitality is one of the first things visitors notice in Samoa, and food is the main way it is expressed. A
family that receives guests is expected to feed them well, often with more than they can eat. Generosity brings
honour to the family. Meals are usually communal; eating together as a social act is called
<em>commensality</em>, and Samoan meals are a very clear example.</p>
<p>The weekly Sunday feast, the <em>to'ona'i</em>, is the best-known example. After church, families gather for the
main meal of the week, often prepared in an <em>umu</em> (earth oven). It is a time of rest, thanksgiving and
togetherness, and it ensures that elders, children and visitors share the same table. Weddings, funerals, title
ceremonies and church events also depend on food. Generosity is reciprocal: families give, and over time they
receive. This circulation of food, labour and gifts helps hold the community together.</p>

<h3>Collective responsibility</h3>
<p>Many tasks behind a meal are shared. Families work their plantations (<em>fa'ato'aga</em>), fish on the reef and
in the lagoon, gather coconuts, prepare the <em>umu</em> and cook. Responsibilities are often divided by age and
gender, and village committees may organise food for community events. This teamwork demonstrates <em>tautua</em>
and strengthens family and community relationships. It has two sides:</p>
<ul>
<li><strong>Strength:</strong> nobody is left without food, and knowledge about growing, fishing and cooking is passed on by working together.</li>
<li><strong>Pressure:</strong> large gatherings and obligations can be costly for families, and preparing food for ceremonies may compete with other household needs.</li>
</ul>

<h3>Food and Samoan identity</h3>
<p>For Samoans at home and abroad, food is a marker of identity. A plate of taro, <em>palusami</em> (taro leaves
baked with coconut cream) or <em>oka</em> (raw fish with citrus and coconut cream) can bring back memories of family
and village. For the Samoan diaspora in New Zealand, Australia and the United States, cooking an <em>umu</em> or
sharing a Sunday meal is a way of keeping <em>fa'a Samoa</em> alive far from home. Identity is also tied to the
environment: traditional Samoan food culture relies on locally grown and harvested root crops, vegetables, fruits
and seafood — the subject of lesson 5.2.</p>

<h3>The umu: cooking is more than a method</h3>
<p>The NUS presentation describes the <em>umu</em> as an earth oven that uses heated stones and leaves to slow-cook
food, preserving nutrients and flavour. Just as importantly, the <em>umu</em> is a social event: it gathers family
members around a shared task, follows a rhythm of roles and timing, and produces food that is shared with the whole
household and guests. It is usually prepared in the early morning, especially on Sundays before church, or the day
before a major event. Each family has its own way; the steps below are an introduction, not a recipe.</p>
<ol>
<li><strong>Prepare the fire and the stones.</strong> Firewood is stacked in a shallow pit or on the ground, volcanic stones are placed on top, and the fire burns until the stones are very hot.</li>
<li><strong>Prepare the food.</strong> Taro, breadfruit and bananas are peeled or cleaned, fish and meat are seasoned or wrapped, and taro leaves are filled with coconut cream and folded into parcels (<em>palusami</em>).</li>
<li><strong>Clear the embers and arrange the stones.</strong> The burning wood is raked away and the hot stones are spread out evenly.</li>
<li><strong>Load the oven.</strong> Sturdier foods such as root crops usually go in first, followed by wrapped and more delicate foods; layers of leaves separate food from stones and keep it moist.</li>
<li><strong>Cover and cook.</strong> The food is covered with more leaves (banana leaves and coconut fronds are common) and cloths or mats to hold in the steam, and cooks slowly, often for an hour or more.</li>
<li><strong>Open and serve.</strong> The covers are lifted carefully and the food is served first to those being honoured, following the serving order above.</li>
</ol>
<p><strong>Roles.</strong> In many families the fire, stones and oven and the main foods are mainly handled by men,
while women prepare many of the wrapped dishes, the coconut cream and the table, and children and young people help
with fetching, carrying and cleaning. These roles are flexible and vary between families. Other traditional
methods include boiling, roasting over an open fire, wrapping food in leaves, preparing raw fish with citrus and
coconut cream, and fermenting breadfruit for storage; food is shared from woven baskets, leaves and wooden bowls
(<em>umete</em>).</p>

<h3>Food culture and agritourism</h3>
<p>Agritourism invites visitors into places where food is grown and shared, so visitors meet food protocols
directly. Tourism practitioners should:</p>
<ul>
<li><strong>Brief visitors before they arrive</strong> — explain how food is served, why leaders are served first and what behaviour is expected;</li>
<li><strong>respect village protocols and cultural values</strong> — serving order is part of real social life; if it is demonstrated for visitors, the community decides how and says clearly that it is a demonstration;</li>
<li><strong>let local families and knowledge holders tell their own stories</strong>;</li>
<li><strong>honour the meaning, not only the menu</strong> — promote traditional foods while protecting their cultural meanings.</li>
</ul>
<p><strong>In practice: a village lunch for visitors.</strong> A small agritourism group in a coastal village receives
eight visitors for a farm-to-table lunch. Before the meal, the host family explains that the village <em>matai</em>
and the pastor will be welcomed first, that visitors will be served after them and that everyone will wait until a
short blessing is said. The visitors help carry food from the <em>umu</em> and learn the names of the dishes; after
the meal the host answers questions about how the plantation and the reef supply the table. <em>Which parts of this
lunch express respect, which hospitality, and what could be misunderstood by a visitor who had not been
briefed?</em></p>

<h3>Applied learning activity: observation, role play and scenario</h3>
<p><strong>1. Observe and identify — "What happens at a to'ona'i?"</strong> During a demonstration (or a recorded
one), observe the preparation and presentation of food, the use of the <em>umu</em>, the locally grown or harvested
foods, who prepares and serves, who is welcomed or served first, how food is presented to leaders and visitors, the
prayer or blessing, how people sit and eat together and how food is shared. For each of these — prayer/blessing,
food preparation, <em>umu</em>, serving order, serving visitors, sharing food, eating together — note <em>what
happened</em> and its <em>cultural meaning</em>.</p>
<p><strong>2. Role play — "Preparing for a to'ona'i".</strong> In groups, take the roles of <em>matai</em>,
pastor, village representative, host family, untitled men and women, young people serving food, visitors, a farmer
and a tourism guide. <em>Scenario:</em> a village is hosting eight visitors for a Sunday <em>to'ona'i</em>; they have
never experienced a Samoan communal meal. Demonstrate: welcoming the visitors; explaining the food; preparing and
presenting it; acknowledging leaders; serving appropriately; explaining when visitors should eat; sharing the meal;
and explaining the cultural meaning of the food.</p>
<p><strong>3. Group activity — the umu.</strong> In groups of four to six, put the six steps of the <em>umu</em> in
order, identify family roles, discuss why the <em>umu</em> is more than a cooking technique, list at least three
safety and hygiene practices, and present a short poster or talk. Use the <em>umu</em> group activity template in
the supplementary materials.</p>

<h3>Key takeaways</h3>
<ul>
<li>Food is more than nourishment: Samoan food represents culture, traditions, values and identity.</li>
<li><em>Fa'a Samoa</em> guides food practices: the <em>aiga</em>, <em>matai</em>, <em>nu'u</em> and <em>lotu</em> influence how food is prepared, served and shared.</li>
<li>Serving arrangements reflect respect for <em>matai</em>, church leaders, children (on White Sunday) and honoured guests.</li>
<li>Hospitality shows generosity: sharing food, particularly at the <em>to'ona'i</em>, strengthens relationships and welcomes visitors.</li>
<li>Families and communities work together to grow, harvest, prepare and share food.</li>
<li>Foods such as taro, coconut, <em>palusami</em> and <em>oka</em> connect Samoans to their land, sea, ancestors and heritage.</li>
<li>Sharing traditional food experiences lets visitors appreciate Samoan culture while respecting local customs.</li>
</ul>

<h3>Self-check and reflection</h3>
<ul>
<li>Can I explain the meaning of <em>fa'a Samoa</em> and the importance of <em>aiga</em>, <em>matai</em>, <em>nu'u</em> and <em>lotu</em>?</li>
<li>Can I explain the importance of the <em>to'ona'i</em> and of collective responsibility in food preparation?</li>
<li>How does sharing food demonstrate love, respect and hospitality?</li>
<li>How could you share Samoan food culture with visitors through agritourism, and what is one cultural value you will take away from this unit?</li>
</ul>`,
        video: {
          youtubeId: "6-8PTVWURdY",
          checkpoints: [
            {
              id: "m5-l1-cp1",
              atSeconds: 220,
              question: {
                id: "m5-l1-cp1-q",
                question: "Which foods does the presentation mention as a reminder of Samoa's \"land and ocean\" for Samoans living abroad?",
                options: [
                  "Taro, coconut, breadfruit and seafood",
                  "Rice, wheat and corn",
                  "Beef and pork",
                  "Potatoes and carrots",
                ],
                correctIndex: 0,
              },
            },
            {
              id: "m5-l1-cp2",
              atSeconds: 380,
              question: {
                id: "m5-l1-cp2-q",
                question: "According to the presentation, why were people in traditional Samoa strong, active and healthy?",
                options: [
                  "Because they ate natural food and lived active lives",
                  "Because most food was imported from abroad",
                  "Thanks to industrially processed food",
                  "Thanks to dietary supplements",
                ],
                correctIndex: 0,
              },
            },
          ],
        },
        aiSummaryPrompt:
          "Write a short reflection (100–150 words): how does food express respect, hospitality and collective " +
          "responsibility in fa'a Samoa? Use at least two examples from this lesson (for example serving order, " +
          "the to'ona'i, White Sunday or the umu).",
        microQuizzes: [
          {
            id: "m5-l1-mq1",
            question: "Which value means \"service\" and is shown by younger or untitled family members cooking and serving?",
            options: ["Tautua", "Fa'aaloalo", "Alofa", "Malaga"],
            correctIndex: 0,
          },
        ],
      },
      {
        id: "m5-l2",
        title: "5.2 Traditional Crops (Taro and Coconut) and Their Role",
        content: `<h3>Learning objectives</h3>
<p>By the end of this unit, you will be able to:</p>
<ul>
<li>list the main root crops, fruits, leafy vegetables, coconut products and seafood of the traditional Samoan diet;</li>
<li>explain what each food group contributes to nutrition;</li>
<li>describe how the plantation, the reef and the forest supply the Samoan table through the year;</li>
<li>explain how customary land and village rules shape access to food resources;</li>
<li>identify pressures on local food supply, including climate change, and why they matter for agritourism.</li>
</ul>

<h3>An island food system</h3>
<p>Samoa is a group of volcanic islands in the tropical Pacific, with two large islands, Upolu and Savai'i, and
several smaller ones. Warm temperatures, high rainfall, fertile volcanic soils, coral reefs and lagoons give the
islands a rich natural larder. A traditional village is organised around three zones:</p>
<ul>
<li><strong>the sea in front</strong> — reef, lagoon and open ocean, from which fish, octopus, shellfish and seaweed are gathered;</li>
<li><strong>the village in the middle</strong> — houses, family gardens, coconut palms and fruit trees close to the home;</li>
<li><strong>the plantation and forest behind</strong> — the <em>fa'ato'aga</em>, where root crops, bananas and other food crops are grown, and the forest, which supplies timber, leaves and wild foods.</li>
</ul>
<p>A traditional meal is the end of a short chain that starts a few hundred metres from where it is eaten. This link
between food and its place is sometimes called <em>terroir</em> or <em>sense of place</em>. In Samoa it is not
guaranteed by a label; it is held in family knowledge and in the village rules that govern land and sea.</p>

<h3>Taro (talo)</h3>
<p>Taro (<em>Colocasia esculenta</em>) is one of Samoa's most important traditional staple foods. It is grown in
family plantations and provides energy for everyday meals and special occasions.</p>
<ul>
<li><strong>Food and nutrition:</strong> taro provides carbohydrates for energy, fibre and some minerals.</li>
<li><strong>Traditional cooking:</strong> the corm is boiled or cooked in the <em>umu</em>.</li>
<li><strong>Taro leaves (<em>lu'au</em>):</strong> young leaves are cooked with coconut cream to prepare <em>palusami</em>.</li>
<li><strong>Cultural importance:</strong> taro is a prestige food, served at family gatherings, celebrations and ceremonies.</li>
<li><strong>Family livelihoods:</strong> families grow taro for household use, sharing and selling at local markets.</li>
</ul>
<p>Other staples complement taro: <em>ta'amu</em> (giant taro), <em>ulu</em> (breadfruit, baked, boiled or fried,
and traditionally also fermented and stored in pits to help families through lean times), <em>fa'i</em> (bananas,
eaten green or ripe) and <em>ufi</em> (yams). Tree crops such as breadfruit and coconut give a lasting source of food
for relatively little labour.</p>
<p><strong>A lesson in resilience: the taro blight of 1993.</strong> Taro was Samoa's main staple and an export crop
until taro leaf blight spread rapidly across the islands in 1993 and devastated production. Farmers and researchers
responded with new crops and resistant varieties, and families relied more on bananas, breadfruit and giant taro.
The episode shows that a food system that depends on one crop is fragile, and that traditional diversity is a form
of food security.</p>

<div class="micro-quiz-slot" data-micro-quiz-id="m5-l2-mq1"></div>

<h3>Coconut (niu): the tree of life</h3>
<p>Coconut (<em>Cocos nucifera</em>) is often called the tree of life because almost every part has a practical use
in Samoan households:</p>
<ul>
<li><strong>coconut water</strong> — a refreshing natural drink;</li>
<li><strong>coconut cream</strong> — squeezed from grated flesh, used in <em>palusami</em>, fish dishes and desserts;</li>
<li><strong>coconut oil</strong> — used for cooking and traditional skin and hair care;</li>
<li><strong>leaves</strong> — woven into baskets, mats and other household items;</li>
<li><strong>shells and fibre</strong> — household materials and other practical uses;</li>
<li><strong>family income</strong> — dried coconut (copra) has long been a cash product.</li>
</ul>
<p>Coconut cream and oil provide energy but are high in saturated fat. A traditional diet used them as flavouring in
meals rich in vegetables and fibre, balanced by physical work; they should be used in appropriate amounts as part of
a balanced diet (see lesson 5.3).</p>

<h3>The role of taro and coconut in Samoan life</h3>
<table>
<thead><tr><th>Area</th><th>Taro</th><th>Coconut</th></tr></thead>
<tbody>
<tr><td>Nutrition</td><td>Provides energy and fibre</td><td>Provides energy and fat</td></tr>
<tr><td>Food preparation</td><td>Boiled, baked and cooked in the <em>umu</em></td><td>Used for cream, water and oil</td></tr>
<tr><td>Culture</td><td>Important in ceremonies and feasts</td><td>Essential in traditional food preparation</td></tr>
<tr><td>Economy</td><td>Grown for family use and sale</td><td>Used for household products and income</td></tr>
<tr><td>Agritourism</td><td>Visitors can experience taro planting and harvesting</td><td>Visitors can learn coconut harvesting and cream preparation</td></tr>
</tbody>
</table>

<h3>The wider table: leaves, fruit, sea and festive foods</h3>
<table>
<thead><tr><th>Food group</th><th>Examples</th><th>Main contribution</th><th>Cultural note</th></tr></thead>
<tbody>
<tr><td>Root crops and starchy fruits</td><td><em>talo, ta'amu, ulu, fa'i, ufi</em></td><td>Carbohydrates, energy, fibre</td><td>Staples at daily meals and feasts</td></tr>
<tr><td>Leafy vegetables</td><td>Taro leaves (<em>lu'au</em>) and garden greens</td><td>Vitamins, minerals, fibre</td><td><em>Palusami</em> is a signature dish</td></tr>
<tr><td>Fruits</td><td>Papaya, mango, pineapple, banana, citrus</td><td>Vitamins, fibre</td><td>Eaten fresh, in desserts and as snacks</td></tr>
<tr><td>Seafood</td><td>Fish, octopus, shellfish, seaweed, <em>palolo</em></td><td>Protein, minerals such as iron</td><td>Seasonal and community-managed</td></tr>
<tr><td>Coconut products</td><td>Drinking nut, cream, oil</td><td>Energy, flavour</td><td>Used in many dishes; portion size matters</td></tr>
<tr><td>Animal foods</td><td>Pork (<em>pua'a</em>), chicken (<em>moa</em>)</td><td>Protein, fat</td><td>Closely linked to ceremonies and festive meals</td></tr>
</tbody>
</table>
<p>The <em>palolo</em>, a marine worm that rises from the reef once a year (usually in October or November, a few
nights after the full moon), shows how food, the moon and the seasons are tied together in local knowledge. Under
Samoa's community-based fisheries management approach, villages make bylaws, set aside reserves and decide who may
fish and what they may take — customary governance protecting food resources.</p>

<h3>Land, tenure, seasons and pressures</h3>
<p>About four-fifths of land in Samoa is customary land, held by families under the authority of their
<em>matai</em> and not bought and sold like freehold property. A family decides what is grown on its land and who may
enter it, so a farm visit or plantation tour usually needs agreement from the family or village, and benefits need
to be shared in ways they find fair. <strong>You cannot design a farm-to-table experience on customary land without
the consent of the people who hold it.</strong></p>
<p>Samoa has a wetter season from about November to April, overlapping with the cyclone season, and a drier season
from about May to October; severe cyclones in 1990 and 1991 showed how quickly crops, breadfruit trees and reefs can
be damaged. Other pressures on local food supply include competition from cheap, storable imports, fewer people
working the plantation as young people move for education and work, the time needed to grow and cook fresh food,
and storms, disease and reef damage. Markets such as the Fugalei Fresh Produce Market in Apia show the other side:
places where growers sell directly to consumers and visitors can meet food producers.</p>

<h3>Taro and coconut in agritourism</h3>
<p>Agritourism operators can organise plantation tours that show how taro is planted and harvested, demonstrate how
coconut cream is traditionally prepared, introduce visitors to dishes such as <em>palusami</em>, explain the cultural
and nutritional importance of these crops, and encourage visitors to buy local produce. Good practice: show the full
chain (sea, plantation, kitchen, table), name the people, follow the seasons and respect land and sea rules.</p>
<p><strong>In practice: from plantation to table.</strong> A family welcomes visitors to their plantation and
introduces them to taro and coconut trees. Visitors learn how taro is harvested, how coconut cream is prepared and
how both are used to make <em>palusami</em>, and then share the meal with the host family. The host says clearly
which areas are family gardens that visitors may enter, and which are not. <em>What does a visitor learn about the
sense of place on this walk? What would you ask the family before including it in a tourism programme?</em></p>

<h3>Climate change and sustainability</h3>
<p><strong>Climate change</strong> refers to long-term changes in temperature, rainfall, sea levels and weather
patterns, which affect farming, fishing, food production and tourism. <strong>Sustainability</strong> means using
natural resources responsibly so that they meet people's needs today without reducing the ability of future
generations to meet theirs. Climate change can affect taro, coconut and the whole food system through:</p>
<ul>
<li><strong>higher temperatures</strong> affecting crop growth and livestock;</li>
<li><strong>heavy rainfall and flooding</strong> damaging plantations and roads and washing away fertile soil;</li>
<li><strong>drought</strong> reducing water for crops and animals;</li>
<li><strong>cyclones and strong winds</strong> destroying coconut trees, taro, fruit trees and infrastructure;</li>
<li><strong>sea-level rise and saltwater intrusion</strong> affecting coastal gardens and freshwater supplies;</li>
<li><strong>changing ocean conditions</strong> affecting fish and other marine food resources;</li>
<li><strong>pests and diseases</strong> under changing conditions, and higher food prices and food insecurity when crops are damaged.</li>
</ul>

<h3>Traditional knowledge, modern practice and food solutions</h3>
<table>
<thead><tr><th>Traditional practices</th><th>Modern sustainable practices</th></tr></thead>
<tbody>
<tr><td>Growing different crops together</td><td>Compost and organic fertilisers</td></tr>
<tr><td>Seasonal planting and harvesting knowledge</td><td>Collecting and storing rainwater; better soil and water management</td></tr>
<tr><td>Traditional preservation (drying, smoking, fermenting)</td><td>Improved food storage and processing; food safety and hygiene</td></tr>
<tr><td>Selecting crops suited to local environments</td><td>Climate-resilient crop varieties; agroforestry and mixed cropping</td></tr>
<tr><td>Protecting family plantations and natural resources</td><td>Sustainable fishing and farming; renewable energy such as solar</td></tr>
<tr><td>Sharing knowledge between generations through <em>aiga</em> and <em>nu'u</em></td><td>Climate-smart farming</td></tr>
</tbody>
</table>
<p>Combining traditional knowledge with modern science and technology can strengthen Samoa's food security and
protect traditional crops. Practical food solutions include planting more taro, coconut and other locally adapted
crops; composting and tree planting; rainwater harvesting; buying local produce; reducing food waste and reusing
by-products; protecting forests, rivers, reefs and coasts; and developing local food products. For agritourism these
solutions can themselves become visitor experiences: farm tours, food-growing activities, composting demonstrations
and workshops on local food preservation.</p>

<h3>Applied learning activity: from local food map to food waste challenge</h3>
<ol>
<li><strong>Local food map</strong> — identify local foods, where they come from, who produces or collects them, their availability and their food group.</li>
<li><strong>Seasonal food calendar</strong> — record when five local foods are most available and compare with a family member, neighbour or classmate.</li>
<li><strong>Protecting local foods</strong> — discuss which local food is under pressure and suggest practical ways to protect it.</li>
<li><strong>Food waste challenge</strong> — identify common sources of food waste at home, school, farms or tourism businesses; suggest three ways to reduce it and explain the environmental and economic benefits.</li>
</ol>

<h3>Key takeaways</h3>
<ul>
<li>Taro (<em>talo</em>) is a traditional staple that provides energy and fibre and is central to meals, gatherings and ceremonies.</li>
<li>Coconut (<em>niu</em>) is the tree of life: its parts are used for food, cooking, household materials, traditional practices and income.</li>
<li>Taro and coconut support livelihoods and cultural identity, and offer agritourism opportunities such as plantation tours and cooking demonstrations.</li>
<li>Climate change threatens traditional crops through heat, drought, flooding, cyclones and saltwater intrusion.</li>
<li>Traditional knowledge (seasonal planting, mixed cropping, preservation) and sustainable farming (composting, rainwater harvesting, resilient crops) protect the future food supply.</li>
</ul>

<h3>Self-check and reflection</h3>
<ul>
<li>Can I explain the importance of taro and identify the different uses of coconut?</li>
<li>Why does customary land matter when planning a farm visit?</li>
<li>How can climate change affect the availability of traditional Samoan foods, and what can farmers do about it?</li>
<li>How can young people help preserve traditional crops and promote sustainable agriculture?</li>
</ul>`,
        aiSummaryPrompt:
          "Write a short summary (100–150 words): why are taro and coconut important to Samoan food, culture and " +
          "livelihoods, and how can traditional knowledge and sustainable practices protect them from climate change?",
        microQuizzes: [
          {
            id: "m5-l2-mq1",
            question: "What did the 1993 taro leaf blight teach about Samoa's food system?",
            options: [
              "That a food system relying on one crop is fragile, and crop diversity is a form of food security",
              "That taro cannot be grown in Samoa at all",
              "That imported rice is always the safest staple",
              "That breadfruit and bananas were no longer eaten",
            ],
            correctIndex: 0,
          },
        ],
      },
      {
        id: "m5-l3",
        title: "5.3 Samoan Food and Nutrition",
        content: `<h3>Learning objectives</h3>
<p>By the end of this unit, you will be able to:</p>
<ul>
<li>explain why the traditional Samoan diet is regarded as nutritious, and where it needs a more careful look;</li>
<li>describe the nutrition transition in Samoa and its main causes;</li>
<li>identify obesity, type 2 diabetes, hypertension and heart disease as health outcomes linked to dietary change;</li>
<li>explain the risk of losing traditional knowledge of farming, fishing and cooking;</li>
<li>propose healthy practical choices based on local foods, without blaming individuals.</li>
</ul>

<h3>What made the traditional diet nutritious?</h3>
<p>Traditional Samoan food is based on fresh, local and seasonal ingredients. A typical meal combines a starchy root
crop or breadfruit, a leafy vegetable, fish or other seafood, and fruit, with coconut as a flavouring. The NUS
presentation summarises the pattern as root crops for carbohydrates and energy, fresh fruits and vegetables for
vitamins, and fresh seafood for protein and minerals such as iron. Key features were:</p>
<ul>
<li><strong>Whole, unprocessed foods</strong> — foods went from garden or sea to the kitchen with little processing.</li>
<li><strong>Variety</strong> — root crops, leaves, fruits and seafood supplied energy, vitamins, protein and minerals.</li>
<li><strong>Fibre</strong> — root crops, fruits and vegetables support healthy digestion.</li>
<li><strong>Low added sugar and salt</strong> — flavour came from coconut, citrus, herbs, smoke and leaves.</li>
<li><strong>Gentle cooking</strong> — the <em>umu</em>, boiling and steaming used little added fat and kept nutrients and flavour.</li>
<li><strong>Physical activity</strong> — gardening, fishing, carrying and cooking meant that most people were active every day.</li>
</ul>
<p>The NUS presentation puts it this way: traditional meals were balanced with physical activity, which supported
strong bodies and helped prevent diet-related illness. The pathway from plate to health is:
<strong>Food → Nutrients → Digestion → Absorption → Transportation → Utilisation → Health</strong>.</p>
<p><strong>A more careful look.</strong> It is easy to romanticise the past. Coconut cream, pork and feast foods are
energy-dense, so moderation, activity and the overall pattern mattered; traditional life was not free of illness or
hardship; and a diet is a pattern, not a single food — it is the mix of foods, portion sizes and lifestyle that
determines health.</p>

<h3>The nutrition transition</h3>
<p>In recent decades Samoa, like many Pacific countries, has experienced a <em>nutrition transition</em>: a shift
from traditional diets of local foods towards diets with many imported and processed foods, such as tinned corned
beef (<em>pisupo</em>), instant noodles, white rice and bread, fatty cuts of imported meat and sugary drinks.
Imported products have partly replaced locally produced fruits, vegetables and meat. The drivers are not simply a
matter of personal choice:</p>
<table>
<thead><tr><th>Driver</th><th>What it means</th></tr></thead>
<tbody>
<tr><td>Imports and trade</td><td>Imported foods became widely available and often cheap, especially shelf-stable and fatty products</td></tr>
<tr><td>Cash economy</td><td>Families rely more on cash income and shops, and less on subsistence production</td></tr>
<tr><td>Time and convenience</td><td>Processed food is quick to prepare; traditional food takes time to grow, harvest and cook</td></tr>
<tr><td>Urbanisation and migration</td><td>People moving to Apia or overseas have less land and fewer chances to garden or fish</td></tr>
<tr><td>Reduced physical activity</td><td>Motor transport and desk work reduce daily energy use</td></tr>
<tr><td>Marketing and food environment</td><td>Shops, advertising and school canteens may promote processed food more than local produce</td></tr>
<tr><td>Cost and availability of local foods</td><td>Fresh fish and local vegetables can be more expensive or harder to find than imports</td></tr>
</tbody>
</table>

<div class="micro-quiz-slot" data-micro-quiz-id="m5-l3-mq1"></div>

<h3>Health consequences</h3>
<p>A diet high in processed foods, sugar, salt and unhealthy fats, combined with lower physical activity, raises the
risk of <em>non-communicable diseases</em> (NCDs): <strong>obesity</strong>, <strong>type 2 diabetes</strong>,
<strong>hypertension (high blood pressure)</strong> and <strong>heart disease</strong>. These conditions burden
individuals, families, communities and the health system. Over three decades of population surveys, for example,
obesity among Samoan men aged 25 to 64 was reported to rise from about 28% in 1978 to about 53% in 2013, with levels
among women higher still. Survey methods and definitions differ between studies, so treat any single figure with
care and check the most recent national survey (for example WHO STEPS and the Samoa Demographic and Health Survey)
before quoting numbers.</p>
<p><strong>A note on language:</strong> obesity and diabetes have many causes, including genetics, history, poverty,
food prices and lifestyle. Use respectful language and focus on conditions and solutions — healthy choices and
supportive environments — not on blaming individuals.</p>

<h3>Cultural consequences: losing knowledge</h3>
<p>The NUS presentation highlights that younger generations risk losing knowledge of traditional farming, fishing and
cooking practices. When traditional foods are no longer regularly grown, prepared or shared, skills that are learned
by doing may not pass on; food-related language, stories and names of crops, fishing grounds and seasons may
disappear; fewer crop varieties are grown; and connections between food, family, culture and place weaken. Health
and culture cannot be separated: a strategy that improves nutrition without respecting culture is unlikely to last,
and one that preserves culture without caring about health is incomplete.</p>

<h3>Case study: the turkey tail policy</h3>
<p>Turkey tails are a fatty cut of poultry that was cheap and widely imported to Pacific countries, including Samoa.
In 2007, concerned about obesity and related disease, Samoa banned their import. When Samoa negotiated to join the
World Trade Organization, the ban became a trade issue and Samoa agreed to remove it as part of its accession
(accession took place in 2012, and the import ban was repealed in 2013). The government then used other tools,
including import duties and nutrition policy and education. The case shows that price and availability shape diets
as much as culture and taste; that governments may use bans, taxes, education or support for local foods, each with
costs and benefits; that public health goals can conflict with trade rules and commercial interests; and that local
foods compete poorly if they cost more than cheap imports. <em>Which policy tools would you choose to promote
healthier eating while respecting culture and livelihoods, and why?</em></p>

<h3>A traditional and a modern plate</h3>
<p>A simplified teaching comparison — not a statement that every traditional meal is healthy or every modern meal
is not:</p>
<table>
<thead><tr><th>Aspect</th><th>Traditional meal (<em>umu</em>-baked taro, fish, <em>palusami</em>, fruit)</th><th>Modern processed meal (instant noodles, tinned meat, sugary drink)</th></tr></thead>
<tbody>
<tr><td>Processing</td><td>Fresh or lightly prepared</td><td>Highly processed and packaged</td></tr>
<tr><td>Fibre and vitamins</td><td>Higher: root crops, leaves, fruit</td><td>Usually lower</td></tr>
<tr><td>Added sugar and salt</td><td>Low</td><td>Often high</td></tr>
<tr><td>Fat</td><td>From coconut and fish; moderate in typical portions</td><td>Often higher in saturated fat</td></tr>
<tr><td>Cost</td><td>Depends on whether grown at home or bought</td><td>Often cheap per serving</td></tr>
<tr><td>Preparation</td><td>Slower, shared task</td><td>Quick, often eaten alone</td></tr>
<tr><td>Social and cultural value</td><td>High: shared, local, tied to knowledge</td><td>Low</td></tr>
<tr><td>Environmental footprint</td><td>Local, low packaging</td><td>Imported, packaged, higher waste</td></tr>
</tbody>
</table>

<h3>Healthy choices based on local foods</h3>
<p>"Back to traditional food" is a growing idea across the Pacific. Practical steps include:</p>
<ul>
<li>fill more of the plate with vegetables, leafy greens, fruit and fish, with root crops such as taro and breadfruit as the energy food;</li>
<li>use coconut cream and oil in moderate amounts, and choose baking, steaming or boiling over frequent frying;</li>
<li>drink water and unsweetened drinks instead of sugary drinks;</li>
<li>keep processed and tinned foods for occasional use, and look for lower-salt options;</li>
<li>plant a home or community garden, even a small one;</li>
<li>stay active through walking, gardening, fishing and sport;</li>
<li>follow the national dietary guidelines and advice from the Ministry of Health or a nutrition professional for individual needs.</li>
</ul>
<p><em>This is general educational information, not personal medical advice.</em> Individual choices work best when
the wider environment supports them: affordable local produce, accessible markets, school canteens with healthy
meals, and community events that include local foods. Policies, businesses and agritourism can all contribute —
agritourism promotes local foods to visitors and communities, builds traditional cooking and farming skills, creates
income for farmers and encourages hotels and restaurants to buy local produce (lesson 5.5).</p>

<h3>Applied learning activity: from traditional meal to food diary</h3>
<ol>
<li><strong>Traditional meal vs fast food</strong> — compare a traditional Samoan meal with a modern fast-food meal: ingredients; vegetables, fruit, fibre and protein; sugar, salt and fat; cost and availability; family, culture and hospitality.</li>
<li><strong>Class debate</strong> — motion: <em>"Returning to traditional Samoan foods and food practices is the best way to improve health in Samoa today."</em> Team A agrees, Team B disagrees; discuss nutrition, cost, availability, family and culture, modern food choices and health.</li>
<li><strong>Healthy eating poster</strong> — "Healthy Eating in Samoa Today": a healthy plate using local foods, one tip for families and one for schools (in English or Samoan).</li>
<li><strong>Three-day food diary</strong> — record everything you eat and drink, who you ate with and where it came from, and mark each item as <em>local and fresh</em>, <em>local and processed</em> or <em>imported and processed</em>. The purpose is to understand your food environment, not to judge.</li>
</ol>

<h3>Key takeaways</h3>
<ul>
<li>Traditional Samoan foods are nutritious because they are fresh, local and seasonal: root crops, vegetables, fruits, fish and coconut.</li>
<li>A balanced diet and an active lifestyle support good health.</li>
<li>The nutrition transition to imported and processed foods is linked to NCDs such as obesity, type 2 diabetes, hypertension and heart disease.</li>
<li>Food changes also affect culture and knowledge of farming, fishing, cooking and customs.</li>
<li>Healthy eating means balanced, culturally appropriate choices, combining local foods with suitable modern foods while limiting sugar, salt and unhealthy fats.</li>
</ul>

<h3>Self-check and reflection</h3>
<ul>
<li>Can I explain why traditional Samoan food can be nutritious, and what the nutrition transition means?</li>
<li>How much of my usual food is local and fresh compared with imported or processed?</li>
<li>What are the main differences between the foods our grandparents ate and the foods commonly eaten today?</li>
<li>How could I design a visitor experience that promotes healthy Samoan food while supporting local farmers?</li>
</ul>`,
        aiSummaryPrompt:
          "Write a short summary (100–150 words): what is the nutrition transition in Samoa, what drives it, and " +
          "what are its health and cultural consequences? Suggest two practical, non-blaming ways that local foods " +
          "can support healthier diets.",
        microQuizzes: [
          {
            id: "m5-l3-mq1",
            question: "Which statement about the drivers of the nutrition transition is most accurate?",
            options: [
              "It is driven by many factors — imports, the cash economy, convenience, migration, marketing and cost — not simply personal choice",
              "It is caused only by individuals choosing unhealthy food",
              "It happened because traditional crops can no longer grow in Samoa",
              "It is caused mainly by too much physical activity",
            ],
            correctIndex: 0,
          },
        ],
      },
      {
        id: "m5-l4",
        title: "5.4 Entrepreneurship and Food Culture",
        content: `<h3>Learning objectives</h3>
<p>By the end of this unit, you will be able to:</p>
<ul>
<li>explain the role of entrepreneurship in preserving and promoting Samoa's traditional food culture;</li>
<li>identify local food business opportunities and value-added products that use Samoan crops and traditional foods;</li>
<li>describe climate-smart, sustainable and food-waste reduction practices that can be applied in agritourism;</li>
<li>identify opportunities for local farmers, food producers and communities to participate in and benefit from agritourism.</li>
</ul>

<h3>The role of entrepreneurship in preserving food culture</h3>
<p>Entrepreneurship can help protect Samoan food culture while creating income and employment for local communities
from their traditional foods, crops and cultural knowledge. Agritourism connects farmers and food producers directly
with visitors and local consumers. Examples of food-related businesses include:</p>
<ul>
<li>farm tours and farm-to-table meals;</li>
<li>local cafés and restaurants, and traditional food catering;</li>
<li>fresh fruit and vegetable stalls;</li>
<li>traditional cooking classes and food experiences for tourists;</li>
<li>local juices, jams and preserves;</li>
<li>coconut, cocoa and vanilla products;</li>
<li>selling local products at markets, hotels and resorts.</li>
</ul>
<p>Entrepreneurs can sell fresh produce, prepare and sell traditional foods, create food experiences for visitors,
supply local food to hotels and restaurants, and develop packaged local food products. These businesses increase the
value of locally produced food and create employment.</p>

<h3>Value-added products</h3>
<p><strong>Value addition</strong> means processing or improving a local product so that it becomes more useful,
attractive or valuable and can be sold at a higher price.</p>
<table>
<thead><tr><th>Local crop</th><th>Value-added product</th></tr></thead>
<tbody>
<tr><td>Taro</td><td>Chips, flour, packaged cooked taro</td></tr>
<tr><td>Banana</td><td>Chips, flour, banana bread</td></tr>
<tr><td>Coconut</td><td>Oil, cream, milk, soap</td></tr>
<tr><td>Breadfruit</td><td>Flour, chips</td></tr>
<tr><td>Pineapple and other fruits</td><td>Juice, jam, dried fruit</td></tr>
<tr><td>Cocoa</td><td>Cocoa products, chocolate</td></tr>
<tr><td>Cassava</td><td>Chips, flour</td></tr>
</tbody>
</table>
<p>Value-added products can reduce food losses, create new businesses and increase farmers' income.</p>

<div class="micro-quiz-slot" data-micro-quiz-id="m5-l4-mq1"></div>

<h3>Climate-smart and sustainable practices</h3>
<p>Climate-smart agritourism uses farming and tourism practices that help businesses adapt to climate change while
protecting Samoa's natural resources:</p>
<ul>
<li>growing climate-resilient crops;</li>
<li>using compost and organic materials to improve soil;</li>
<li>collecting rainwater and reducing unnecessary water use;</li>
<li>using renewable energy such as solar power;</li>
<li>planting trees and protecting rivers and coastal areas;</li>
<li>using environmentally friendly farming methods;</li>
<li>reducing plastic use in tourism businesses;</li>
<li>buying food locally to reduce transport and emissions.</li>
</ul>
<p>These practices help protect Samoa's land, water, biodiversity and food systems for future generations.</p>

<h3>Food waste and its environmental impacts</h3>
<p>Food waste occurs when food that could have been eaten or used is thrown away — on farms, during processing, in
restaurants, hotels, markets and households. Food waste:</p>
<ul>
<li>wastes the water, land, energy and labour used to produce food;</li>
<li>increases household and business costs;</li>
<li>produces greenhouse gases when food decomposes in landfills;</li>
<li>attracts pests and creates unpleasant smells;</li>
<li>increases the amount of waste entering the environment.</li>
</ul>
<p>Agritourism businesses can reduce waste by following a simple sequence:
<strong>Plan quantities → Store properly → Use leftovers safely → Compost → Educate visitors</strong>.</p>

<h3>Opportunities for farmers, producers and communities</h3>
<p>Agritourism creates opportunities to earn income from local food, culture and natural resources:</p>
<ul>
<li>supplying fresh food to hotels, restaurants and resorts;</li>
<li>selling products directly to tourists and at farmers' markets;</li>
<li>offering farm tours, cultural experiences and traditional cooking demonstrations;</li>
<li>producing and selling value-added foods;</li>
<li>working with hotels and tour operators, and developing community-based tourism;</li>
<li>forming farmer or community cooperatives;</li>
<li>promoting products through social media and online platforms.</li>
</ul>

<h3>Applied learning activity: from traditional food business to food waste audit</h3>
<ol>
<li><strong>Traditional food business idea</strong> — in pairs, choose one traditional Samoan food and develop a one-page business idea: the food or product, target customers, how it will be prepared and presented, and how the business will preserve Samoan food culture.</li>
<li><strong>Local food business opportunities</strong> — in small groups, identify five opportunities in your village or community; for each, note the product or service, target customer, local resources needed and possible income.</li>
<li><strong>Sustainable farm or food business checklist</strong> — visit or observe a farm, garden or food business and identify two sustainable practices already used, two that could be improved and one new climate-smart practice that could be introduced.</li>
<li><strong>Food waste audit</strong> — observe a household, school kitchen, farm or food business for one day and record the types and approximate amounts of food wasted, the reasons, and how the waste could be reduced, reused or composted.</li>
</ol>

<h3>Key takeaways</h3>
<ul>
<li>Entrepreneurship can preserve food culture by turning traditional foods, recipes and knowledge into sustainable businesses.</li>
<li>Local food businesses create income for farmers, producers, families and communities from locally available resources.</li>
<li>Value addition increases the value of local crops — taro into chips or flour, coconut into oil or cream, fruit into juice, jam or dried products.</li>
<li>Climate-smart practices protect Samoa's land, water, biodiversity and food resources.</li>
<li>Reducing food waste saves resources and money through planning, storage, reuse, portion control and composting.</li>
<li>Agritourism connects food, culture and business through farm tours, cooking demonstrations, farm-to-table meals and cultural food activities.</li>
</ul>

<h3>Self-check and reflection</h3>
<ul>
<li>Can I explain value addition and give two examples using Samoan crops?</li>
<li>What traditional Samoan food could I turn into a small business, and who would my customers be?</li>
<li>How could that business help preserve Samoan culture and traditional food knowledge?</li>
<li>What is one type of food waste in my community that could be reduced or turned into something useful?</li>
</ul>`,
        aiSummaryPrompt:
          "Write a short business idea (100–150 words) based on one traditional Samoan food or crop: the product, " +
          "the target customers, how it adds value, one climate-smart or waste-reduction practice, and how it helps " +
          "preserve Samoan food culture.",
        microQuizzes: [
          {
            id: "m5-l4-mq1",
            question: "Which of these is an example of value addition?",
            options: [
              "Turning taro into chips or flour for sale",
              "Leaving bananas to rot in the plantation",
              "Selling imported tinned meat at the market",
              "Throwing away surplus coconuts",
            ],
            correctIndex: 0,
          },
        ],
      },
      {
        id: "m5-l5",
        title: "5.5 Agritourism and Farm to Table in Samoa: From Plantation to Plate",
        content: `<h3>Learning objectives</h3>
<p>By the end of this unit, you will be able to:</p>
<ul>
<li>define agritourism and farm-to-table, and explain their role in Samoa;</li>
<li>describe examples of agritourism and gastronomy tourism initiatives in Samoa and the Pacific;</li>
<li>explain five ways agritourism can promote healthy food, culture and livelihoods, and the conditions needed for each;</li>
<li>map a simple value chain from plantation to plate and identify who benefits;</li>
<li>identify the main challenges facing agritourism in island contexts.</li>
</ul>

<h3>What is agritourism?</h3>
<p>Agritourism connects agriculture and tourism. Visitors go to farms, plantations and rural communities to see how
food is grown, learn how it is prepared, take part in activities and eat fresh local food. Typical activities
include farm and plantation tours; hands-on harvesting and food preparation; traditional cooking demonstrations such
as an <em>umu</em>; tasting sessions and cooking classes; market visits and meetings with producers; food trails
linking several stops; and farm or village stays. Agritourism overlaps with <em>gastronomy tourism</em> (food or
culinary tourism), <em>cultural tourism</em> and <em>ecotourism</em>; many Samoan experiences combine all four,
because food connects land, culture and community.</p>

<h3>Farm-to-table and the Farm to Fork approach</h3>
<p><em>Farm-to-table</em> describes a short, transparent chain from the producer to the plate:
<strong>Farm → Harvest → Prepare → Cook → Serve → Visitor</strong>. It promotes fresh local food, supports local
farmers, keeps more income within communities, helps visitors understand where their food comes from and reduces
reliance on imported foods.</p>
<p>The AGRI-TOUR project, an Erasmus+ capacity-building initiative linking universities in the Pacific and Europe
("Agriculture-Tourism Alliance: From Farm to Fork Strategy Applied in the Pacific Island Countries"), is inspired by
the European Union's <em>Farm to Fork Strategy</em>, which aims for fairer, healthier and more environmentally
friendly food systems. The approach fits the Samoan context well because local food is already deeply tied to
culture and place.</p>

<h3>Agritourism in Samoa</h3>
<ul>
<li><strong>2016 — policy discussions.</strong> The Samoa Tourism Authority (STA), with regional partners, held an agritourism policy-setting workshop; recommendations included an action plan bringing together food tourism, health tourism, local culinary development, village tours and private plantation tours.</li>
<li><strong>2025 onwards — food and gastronomy tourism workshops.</strong> In November 2025 the Pacific Tourism Organisation (SPTO) and STA hosted a Gastronomy Tourism Workshop in Samoa on localising cuisine in the visitor experience, developing food trails and integrating culinary heritage into sustainable itineraries. The National University of Samoa presented its agritourism training, research and innovation; participants discussed a national agritourism strategy, and STA announced plans for a dedicated taskforce.</li>
<li><strong>Regional work.</strong> UN Tourism, FAO and SPTO have run regional programmes on gastronomy tourism in Pacific Island countries, bringing producers and tourism operators together.</li>
</ul>
<p>In practice, Samoan agritourism includes food and gastronomy workshops, farm visits, cocoa plantation tours and
local producer experiences, food trails showcasing traditional ingredients, <em>umu</em> demonstrations, and
partnerships in which hotels and restaurants buy local produce. These developments are still evolving; check the
latest information from STA, SPTO and the Ministry of Agriculture and Fisheries.</p>

<div class="micro-quiz-slot" data-micro-quiz-id="m5-l5-mq1"></div>

<h3>Five ways agritourism can promote healthy food</h3>
<table>
<thead><tr><th>How agritourism helps</th><th>What happens</th><th>What is needed for it to work</th></tr></thead>
<tbody>
<tr><td>1. Encourages local, fresh food</td><td>Visitors and communities see and eat fresh crops, vegetables, fruit and locally caught fish</td><td>Reliable supply, quality, fair prices</td></tr>
<tr><td>2. Educates visitors and locals</td><td>People learn the nutritional value of traditional foods, balanced diets and traditional cooking skills</td><td>Skilled hosts, accurate nutrition information</td></tr>
<tr><td>3. Supports farmers and food systems</td><td>Income for farmers, more demand for local produce, stronger food security</td><td>Fair payment, regular orders, inclusive planning</td></tr>
<tr><td>4. Preserves traditional knowledge</td><td><em>Umu</em> cooking, indigenous crops and food practices are valued and practised</td><td>Community consent, involvement of elders and youth</td></tr>
<tr><td>5. Shifts demand towards healthy food</td><td>Hotels and restaurants buy more local ingredients, reducing reliance on imported processed food</td><td>Procurement agreements, chef training, food safety</td></tr>
</tbody>
</table>
<p><strong>A realistic view.</strong> Agritourism is a useful tool, not a miracle cure. Tourism alone cannot change a
national diet; <em>leakage</em> shrinks local benefits when hotels import most of their food or profits leave the
community; unequal benefits can create tension; visitor numbers and harvests fall after storms or global shocks; and
poorly designed experiences may commercialise or stage things that should remain private.</p>

<h3>Following one product: from plantation to plate</h3>
<p>A value chain shows each step that turns a crop into a product and who takes part. Cocoa is a good example
because Samoan cocoa tours are a recognised part of agritourism. This is a generic teaching model; use real details
from a named farm, with its consent, when you complete the activity.</p>
<table>
<thead><tr><th>Step</th><th>What happens</th><th>Who is involved</th><th>Visitor opportunity</th></tr></thead>
<tbody>
<tr><td>Growing</td><td>Cocoa trees are tended on family land</td><td>Farm family</td><td>Walk through the plantation</td></tr>
<tr><td>Harvesting</td><td>Ripe pods are picked and opened</td><td>Family members, helpers</td><td>Try opening a pod</td></tr>
<tr><td>Fermenting and drying</td><td>Beans are fermented and dried</td><td>Farm family</td><td>See and smell the process</td></tr>
<tr><td>Roasting and grinding</td><td>Dried beans are roasted and ground</td><td>Family or local processor</td><td>Watch and taste</td></tr>
<tr><td>Making and serving</td><td>Ground cocoa becomes <em>koko Samoa</em> or chocolate and is served</td><td>Family, producer groups</td><td>Taste and buy</td></tr>
<tr><td>Selling</td><td>Products are sold at markets, shops and to visitors</td><td>Producer, shops, tourism businesses</td><td>Buy directly from the producer</td></tr>
</tbody>
</table>
<p>At each step, ask <strong>who earns, who decides, who carries the work and who is named</strong>. These four
questions are the basis of the benefit audit in lesson 5.6.</p>

<h3>Hotels, restaurants and local sourcing</h3>
<p>One of the largest farm-to-table opportunities is the link between farmers and hotels, restaurants and cafés.
Buying local fruit, vegetables, root crops, seafood, cocoa and coconut products creates stable demand, keeps money in
the economy and exposes visitors to local food. It needs agreements on volume, quality, timing and price; reliable
transport and storage, including cooling for fish and fresh produce; food safety and hygiene training for producers
and chefs; seasonal menus; and honest labelling so guests know what is local. Chefs can also help change taste: if
local dishes are presented well and priced fairly, visitors and residents are more likely to choose them.</p>

<h3>Challenges for agritourism in island contexts</h3>
<ul>
<li><strong>Capacity and skills</strong> — training in hospitality, hygiene, storytelling and business management.</li>
<li><strong>Quality and standards</strong> — consistent quality and safe food.</li>
<li><strong>Supply and seasonality</strong> — crops and catches vary, and storms disrupt supply.</li>
<li><strong>Transport and infrastructure</strong> — roads, markets, cold storage and communications, especially in Savai'i and outer areas.</li>
<li><strong>Land and consent</strong> — customary land requires agreement from families and villages.</li>
<li><strong>Coordination</strong> — agriculture, fisheries, tourism, health and village authorities must work together.</li>
<li><strong>Fair benefit-sharing</strong> and <strong>climate and disaster risk</strong>.</li>
</ul>

<h3>In practice: a one-day Samoan food trail</h3>
<p>An illustrative planning example, not an existing programme:</p>
<table>
<thead><tr><th>Stop</th><th>Activity</th><th>Local partner</th><th>Healthy food message</th></tr></thead>
<tbody>
<tr><td>1. Morning market</td><td>Meet growers, buy ingredients</td><td>Market vendors</td><td>Fresh, seasonal produce</td></tr>
<tr><td>2. Plantation</td><td>Harvest taro and taro leaves</td><td>Farm family</td><td>Where root crops and greens come from</td></tr>
<tr><td>3. Cocoa farm</td><td>Follow the bean to <em>koko Samoa</em></td><td>Cocoa farmers</td><td>Value from processing locally</td></tr>
<tr><td>4. Village lunch</td><td>Prepare and eat an <em>umu</em> meal</td><td>Village women's committee and host family</td><td>Balanced plate with local foods</td></tr>
<tr><td>5. Reef or lagoon</td><td>Learn about village fisheries rules</td><td>Village fisheries committee</td><td>Sustainable seafood</td></tr>
<tr><td>6. Closing talk</td><td>Share what was learned</td><td>Host family</td><td>Back to traditional food</td></tr>
</tbody>
</table>

<h3>Applied learning activity: value chain mapping</h3>
<ol>
<li><strong>Value chain mapping</strong> — choose one product (cocoa, coconut, taro, fish, banana) and map its journey from plantation or sea to plate; mark who gains and who may lose at each step, and where a visitor could join.</li>
<li><strong>Field trip or virtual visit</strong> — visit a cocoa plantation, farm or farm-to-table initiative, or watch a recorded visit (see the farm videos in the supplementary materials); note three things the host did well and one question for the host.</li>
<li><strong>Four questions on an initiative</strong> — for one agritourism initiative, answer: who earns, who decides, who carries the burden, who is credited?</li>
</ol>

<h3>Key takeaways</h3>
<ul>
<li>Agritourism connects agriculture, tourism, food and culture by letting visitors experience farms, plantations, local foods and traditional practices.</li>
<li>Farm-to-table connects the producer to the consumer, from growing and harvesting to preparation and serving.</li>
<li>Local sourcing by hotels and restaurants supports farmers and keeps income in Samoa, but needs reliable supply, food safety, fair prices and cooperation.</li>
<li>Agritourism can create shared benefits, but communities should ask who does the work, who decides, who earns and how benefits are distributed.</li>
</ul>

<h3>Self-check and reflection</h3>
<ul>
<li>Can I explain agritourism and farm-to-table in my own words?</li>
<li>Can I describe the journey of one food product from farm to plate and say who benefits at each step?</li>
<li>How could hotels and restaurants increase their use of locally produced Samoan foods?</li>
<li>Who should benefit from an agritourism activity, and how could income be shared fairly?</li>
</ul>`,
        aiSummaryPrompt:
          "Write a short summary (100–150 words): follow one Samoan food product (for example cocoa, taro or " +
          "coconut) from plantation to plate. Name the steps, who is involved at each step, where visitors could " +
          "take part, and how the benefits could be shared fairly.",
        microQuizzes: [
          {
            id: "m5-l5-mq1",
            question: "What does \"farm-to-table\" describe?",
            options: [
              "A short, transparent chain in which food moves from local production to the people who eat it",
              "Food imported from overseas and served in hotels",
              "Food stored permanently on the farm",
              "A farm that does not sell its produce",
            ],
            correctIndex: 0,
          },
        ],
      },
      {
        id: "m5-l6",
        title: "5.6 Safeguarding Food Heritage in Samoa",
        content: `<h3>Learning objectives</h3>
<p>By the end of this unit, you will be able to:</p>
<ul>
<li>apply principles of consent, respect, health and sustainability to a food experience for visitors;</li>
<li>design a simple food trail or farm experience based on Samoan food culture;</li>
<li>plan a healthy, culturally appropriate menu and a safe programme;</li>
<li>audit an experience for community benefit using four questions and a checklist;</li>
<li>present a proposal and explain its cultural relevance and feasibility.</li>
</ul>

<h3>From understanding to designing</h3>
<p>Safeguarding Samoa's food heritage means protecting the knowledge, traditions, practices, foods and cultural
values that connect people to their land, sea, families and communities, so that families and communities remain the
owners and storytellers of their food heritage while gaining meaningful benefits. Safeguarding does not mean keeping
traditions unchanged; it means respecting their cultural value while keeping them relevant and sustainable. In this
unit you act as a planner who helps a family or village design a food experience that is respectful, healthy and
sustainable.</p>

<h3>Six guiding principles</h3>
<ol>
<li><strong>Consent first.</strong> The family and village that hold the knowledge, land and sea decide whether and how to take part. Consent is informed, given before planning begins, and open to withdrawal.</li>
<li><strong>Respect for protocol and meaning.</strong> Serving order, blessings, dress, behaviour and ceremonies are honoured; what is private stays private.</li>
<li><strong>Honesty about what is staged.</strong> Visitors are told what is a demonstration and what is real daily life.</li>
<li><strong>Healthy, local and seasonal food</strong>, in line with lesson 5.3.</li>
<li><strong>Environmental care.</strong> Land, reef and water are protected, and waste is kept low.</li>
<li><strong>Fair benefit.</strong> Income, credit and decision-making are shared with those who do the work and hold the knowledge, including women, young people and elders.</li>
</ol>

<h3>Three dimensions of sustainability</h3>
<table>
<thead><tr><th>Dimension</th><th>Questions to ask</th><th>Practical measures</th></tr></thead>
<tbody>
<tr><td>Environmental</td><td>Does it protect soil, water, reef, forest and climate?</td><td>Buy local, avoid single-use plastic (use leaves, woven baskets and reusable items), reduce food waste, follow village fisheries rules, limit group size</td></tr>
<tr><td>Economic</td><td>Does it provide fair income and local jobs?</td><td>Pay fair prices to producers, written benefit-sharing, train local hosts, keep money in the village</td></tr>
<tr><td>Cultural</td><td>Does it keep traditions alive and respect dignity?</td><td>Community consent, elders and youth involved, correct names and stories, clear limits on what is shared</td></tr>
</tbody>
</table>
<p>A project that protects soil but takes recipes without permission is not sustainable. A project that earns money
but harms the reef is not sustainable either.</p>

<h3>Designing the visitor experience</h3>
<p>Researchers on the experience economy, such as Pine and Gilmore, argue that memorable experiences involve
visitors actively. A simple structure for a two-hour or half-day programme:</p>
<ol>
<li><strong>Welcome</strong> — a greeting, a short blessing if the family wishes, and a brief introduction to protocol;</li>
<li><strong>Place and story</strong> — a walk through the plantation, village or reef, and a story told by a host;</li>
<li><strong>Hands-on activity</strong> — harvesting, preparing or cooking under the guidance of hosts;</li>
<li><strong>Shared meal</strong> — served following local custom, with guests and hosts eating together;</li>
<li><strong>Farewell and feedback</strong> — thanks, an opportunity to buy local products and a short feedback conversation.</li>
</ol>
<p><strong>Storytelling rules:</strong> stories are honest, agreed in advance and credited to the families and
villages that hold them; do not invent legends to make a dish seem more exotic. <strong>Visitor briefing:</strong>
before arrival, explain how to greet, who is served first, when to wait before eating, modest dress, asking before
taking photographs, quiet times such as Sunday worship and evening prayers (<em>sa</em>), and how to say thank you.
<strong>Group size and pace:</strong> small groups, a slow pace and time for conversation protect both hosts and the
experience.</p>

<h3>A healthy menu for visitors and hosts</h3>
<ul>
<li>build the plate around local root crops, leafy greens, vegetables, fruit and fish;</li>
<li>use coconut cream in moderation, and consider baking, steaming and grilling in place of frying;</li>
<li>offer water, fresh coconut water or unsweetened drinks instead of sugary drinks;</li>
<li>end the meal with fruit or a lightly sweetened local dessert;</li>
<li>label dishes and ingredients, and ask about allergies, dietary and religious needs in advance;</li>
<li>explain the nutrition story — why each food is included and what it provides;</li>
<li>follow food safety rules for storage, handwashing and cooking temperatures.</li>
</ul>
<p>The aim is not to change tradition for tourists, but to show how traditional foods already offer a healthy base.</p>

<div class="micro-quiz-slot" data-micro-quiz-id="m5-l6-mq1"></div>

<h3>Ethics: credit, consent and cultural appropriation</h3>
<p><em>Cultural appropriation</em> means using a culture's elements — recipes, names, designs or stories — without
credit, consent or fair benefit. In food tourism it appears when a business sells a family dish under its own name;
a village's name or sacred story is used in marketing without agreement; photographs of people, sacred items or
ceremonies are used without permission; or an outside operator profits while the community receives little. Good
practice is simple: <strong>ask first, record who gave consent, credit recipes and stories to named families or
villages, share income, and respect a "no".</strong></p>

<h3>Sharing benefits fairly: the benefit audit</h3>
<p>Ask four questions of any activity: <strong>Who earns? Who decides? Who carries the burden? Who is
credited?</strong> Ways of sharing benefits include paying producers fair prices, setting up a village fund agreed by
the <em>fono</em>, paying cooks and helpers by the hour or day, giving young people paid training roles, and writing
down the split of income so that everyone knows it. The benefit audit checklist in the supplementary materials lets
you mark each item <em>yes</em>, <em>partly</em> or <em>no</em> and then write three actions to improve the weakest
items.</p>

<h3>Monitoring and learning</h3>
<p>After each event, ask hosts and visitors what worked, what felt uncomfortable and what could change. Keep simple
records of income, visitor numbers, local purchases, waste and any concerns, and review at least once a year with the
family and village. Any practice that causes cultural or environmental harm should be changed or removed.</p>

<h3>Capstone activity: design a food trail or farm experience</h3>
<p>Work alone or in a group of three to five. Choose a village, farm or community (real or imagined) and:</p>
<ol>
<li><strong>Choose the place and partners</strong> — which family, farm, village, cooperative or women's committee would host?</li>
<li><strong>Map consent</strong> — list the foods, stories and places you would like to share; place each in the open, adapted or private circle, and note who decides.</li>
<li><strong>Draft the storyboard</strong> — a two-hour or half-day programme: welcome, place and story, hands-on activity, shared meal, farewell.</li>
<li><strong>Plan the menu</strong> — local, seasonal, healthy dishes, noting allergies and dietary needs.</li>
<li><strong>Plan benefits</strong> — how income will be shared, who will be trained and who will be credited.</li>
<li><strong>Check sustainability and risks</strong> — environment, safety, and how to respond to storms or low demand.</li>
<li><strong>Audit and pitch</strong> — complete the benefit audit, then present your proposal in five to seven minutes.</li>
</ol>
<p><strong>Example storyboard</strong> (illustrative, showing the level of detail expected):</p>
<table>
<thead><tr><th>Step</th><th>What happens</th><th>Who hosts</th><th>Story told</th><th>Private or off-limits</th></tr></thead>
<tbody>
<tr><td>1 Welcome</td><td>Greetings, short blessing, briefing on protocol</td><td>Host family and village <em>matai</em></td><td>How the family came to farm this land</td><td>Family genealogy and title history</td></tr>
<tr><td>2 Place and story</td><td>Walk through the taro and banana plantation</td><td>Farm family</td><td>How crops are chosen and cared for</td><td>Areas reserved for family use</td></tr>
<tr><td>3 Hands-on activity</td><td>Harvest taro leaves, prepare <em>palusami</em></td><td>Women of the family</td><td>The recipe's history, credited to the family</td><td>Any ceremonial uses of the dish</td></tr>
<tr><td>4 Shared meal</td><td><em>Umu</em> meal eaten together, served by protocol</td><td>Host family</td><td>What each dish means and its nutrition</td><td>Ceremonial forms of the meal</td></tr>
<tr><td>5 Farewell and feedback</td><td>Thanks, local products for sale, feedback</td><td>Host family</td><td>How income helps the village</td><td>None</td></tr>
</tbody>
</table>

<h3>Key takeaways</h3>
<ul>
<li>Respect culture first: seek community consent and follow Samoan protocols.</li>
<li>Protect the environment by reducing waste and caring for land, water and marine resources.</li>
<li>Promote healthy local food using fresh, seasonal and nutritious ingredients.</li>
<li>Protect cultural knowledge by giving proper credit and keeping private information private.</li>
<li>Share benefits fairly so families, farmers, women, youth and communities benefit from tourism.</li>
<li>Improve experiences continuously by listening to hosts and visitors and making changes when needed.</li>
</ul>

<h3>Self-check and reflection</h3>
<ul>
<li>Can I name the three dimensions of sustainability and the four benefit questions?</li>
<li>What Samoan food tradition would I like to help protect, and why?</li>
<li>What information, stories or practices should remain private?</li>
<li>If I designed a Samoan food experience for visitors, what would I include, and how would the community benefit?</li>
</ul>`,
        aiSummaryPrompt:
          "Write a short proposal (100–150 words) for a two-hour Samoan food experience: where it takes place and " +
          "who hosts, the five stages from welcome to farewell, one healthy local dish, how consent is obtained and " +
          "how income and credit are shared fairly.",
        microQuizzes: [
          {
            id: "m5-l6-mq1",
            question: "Which four questions test whether the benefits of a food experience are shared fairly?",
            options: [
              "Who earns, who decides, who carries the burden, who is credited?",
              "How many visitors, how long, how far, how cheap?",
              "Who cooks, who serves, who cleans, who pays?",
              "Which dish, which village, which day, which price?",
            ],
            correctIndex: 0,
          },
        ],
      },
      {
        id: "m5-l7",
        title: "5.7 Module summary and proficiency test",
        content: `<h3>Module summary</h3>
<ul>
<li><strong>Samoan food culture</strong> — food is part of <em>fa'a Samoa</em>, reflecting family, community, respect, hospitality, identity and traditional knowledge; it is about relationships and cultural practice, not only nourishment.</li>
<li><strong>Traditional crops — taro and coconut</strong> — <em>talo</em> and <em>niu</em> support Samoa's food system, nutrition, culture, livelihoods and food security; protecting them and the knowledge around them matters for future generations.</li>
<li><strong>Samoan food and nutrition</strong> — traditional local foods support healthy diets, while the shift to imported and processed foods creates health and cultural challenges; fresh, local and nutritious choices support healthier communities.</li>
<li><strong>Entrepreneurship and food culture</strong> — traditional foods and local crops can become value-added products, food businesses and cultural experiences that create income and employment.</li>
<li><strong>Agritourism and farm-to-table</strong> — visitors experience where food is grown, prepared and shared; farm-to-table supports farmers, strengthens local value chains and promotes fresh, seasonal food.</li>
<li><strong>Safeguarding food heritage</strong> — cultural protocols, community consent, traditional knowledge, healthy food, environmental sustainability and fair benefit-sharing let communities remain the owners and storytellers of their heritage.</li>
</ul>
<p><em>"Our food is our heritage, our strength and our future."</em> — NUS, closing message of the module.</p>

<h3>Final group discussion</h3>
<p>How can Samoa preserve its traditional food culture while promoting healthy eating, sustainable agriculture,
entrepreneurship and responsible agritourism? Use examples from food culture, taro and coconut, nutrition,
entrepreneurship, farm-to-table practice and safeguarding food heritage.</p>

<h3>Proficiency test</h3>
<p>The test has 10 multiple-choice questions with one correct answer each, covering Samoan food culture, traditional
crops (taro and coconut), food and nutrition, entrepreneurship, agritourism and farm-to-table, and safeguarding food
heritage. Pass mark: 7 out of 10. Suggested time: about 30 minutes.</p>`,
        quiz: {
          questions: [
            {
              id: "m5-q1",
              question: "What is an important principle of Samoan food culture?",
              options: [
                "Eating alone",
                "Buying only imported foods",
                "Avoiding traditional foods",
                "Sharing food with family and community",
              ],
              correctIndex: 3,
            },
            {
              id: "m5-q2",
              question: "Which of the following is a traditional staple crop in Samoa?",
              options: ["Wheat", "Corned beef", "Taro", "Rice"],
              correctIndex: 2,
            },
            {
              id: "m5-q3",
              question: "Why is coconut important in Samoan food culture?",
              options: [
                "It is used only for decoration",
                "It provides food, drink, oil, and other useful products",
                "It cannot be used in traditional cooking",
                "It is mainly imported from other countries",
              ],
              correctIndex: 1,
            },
            {
              id: "m5-q4",
              question: "Which of the following is an example of a healthy Samoan meal?",
              options: [
                "Taro, fish, vegetables, and coconut-based foods in moderation",
                "Soft drinks and sweets only",
                "Fried foods at every meal",
                "Processed snacks and energy drinks",
              ],
              correctIndex: 0,
            },
            {
              id: "m5-q5",
              question: "How can traditional food culture support entrepreneurship?",
              options: [
                "By discouraging local food production",
                "By creating value-added products from local crops and traditional foods",
                "By depending only on imported products",
                "By avoiding traditional recipes",
              ],
              correctIndex: 1,
            },
            {
              id: "m5-q6",
              question: "What does \"farm to table\" generally mean?",
              options: [
                "Food is imported from overseas",
                "Food moves directly from local production to consumers or visitors",
                "Food is stored permanently on farms",
                "Farmers do not sell their produce",
              ],
              correctIndex: 1,
            },
            {
              id: "m5-q7",
              question: "How can agritourism promote Samoan food culture?",
              options: [
                "By allowing visitors to experience local farms, food, and traditional practices",
                "By replacing local foods with imported foods",
                "By preventing visitors from visiting plantations",
                "By promoting only fast food",
              ],
              correctIndex: 0,
            },
            {
              id: "m5-q8",
              question: "Which activity is an example of a farm-to-table experience in Samoa?",
              options: [
                "Visiting a plantation, harvesting local crops, and preparing a traditional meal",
                "Buying only imported canned food",
                "Eating food without knowing where it came from",
                "Avoiding local farmers",
              ],
              correctIndex: 0,
            },
            {
              id: "m5-q9",
              question: "Why is safeguarding food heritage important in Samoa?",
              options: [
                "To prevent young people from learning traditional food practices",
                "To preserve traditional knowledge, recipes, crops, and cultural practices for future generations",
                "To replace traditional foods with imported foods",
                "To reduce community participation in food preparation",
              ],
              correctIndex: 1,
            },
            {
              id: "m5-q10",
              question: "Which action best supports the sustainable future of Samoan food culture?",
              options: [
                "Protecting traditional knowledge while promoting healthy, sustainable, and locally produced foods",
                "Depending entirely on imported food",
                "Stopping the cultivation of traditional crops",
                "Avoiding traditional food preparation methods",
              ],
              correctIndex: 0,
            },
          ],
        },
      },
    ],
    supplementaryMaterials: [
      {
        id: "m5-mat1",
        type: "fact-sheet",
        title: "Glossary of Samoan food culture (with pronunciation)",
        note: "Real content — NUS D3.2 \"Samoan Food Culture\", Scripts & annexes, Glossary of terms",
        body:
          "<dl>" +
          MODULE5_GLOSSARY.map(({ term, definition }) => `<dt>${term}</dt><dd>${definition}</dd>`).join("") +
          "</dl>",
        glossaryGame: MODULE5_GLOSSARY,
      },
      {
        id: "m5-mat2",
        type: "fact-sheet",
        title: "Fact sheet: Samoan food groups at a glance",
        note: "Real content — NUS D3.2 \"Samoan Food Culture\", Learning content, Unit 2",
        body: `<table>
<thead><tr><th>Food group</th><th>Examples (Samoan names where used)</th><th>Main contribution</th><th>Cultural note</th></tr></thead>
<tbody>
<tr><td>Root crops and starchy fruits</td><td>Talo, ta'amu, ulu, fa'i, ufi</td><td>Carbohydrates, energy, fibre</td><td>Staples at daily meals and feasts</td></tr>
<tr><td>Leafy vegetables</td><td>Taro leaves (lu'au) and garden greens</td><td>Vitamins, minerals, fibre</td><td>Palusami is a signature dish</td></tr>
<tr><td>Fruits</td><td>Papaya, mango, pineapple, banana, citrus</td><td>Vitamins, fibre</td><td>Eaten fresh, in desserts and as snacks</td></tr>
<tr><td>Seafood</td><td>Fish, octopus, shellfish, seaweed, palolo</td><td>Protein, minerals such as iron</td><td>Seasonal and community-managed</td></tr>
<tr><td>Coconut products</td><td>Drinking nut, cream, oil</td><td>Energy, flavour</td><td>Used in many dishes; portion size matters</td></tr>
<tr><td>Animal foods</td><td>Pork, chicken</td><td>Protein, fat</td><td>Closely linked to ceremonies and festive meals</td></tr>
</tbody>
</table>`,
      },
      {
        id: "m5-mat3",
        type: "checklist",
        title: "Checklist: benefit audit for a Samoan food experience",
        note: "Real content — NUS D3.2 \"Samoan Food Culture\", Learning content, Unit 6 (mark each item yes, partly or no, then write three actions for the weakest items)",
        checklistItems: [
          "The community has agreed which foods, stories and places are shared",
          "A host from the community leads the storytelling",
          "Ingredients are local and seasonal wherever possible",
          "Visitors take part actively",
          "The experience states honestly what is staged",
          "Waste is reduced and single-use items are avoided",
          "Income is shared fairly and the split is written down",
          "Allergy, dietary and religious needs are asked in advance",
          "Group size respects the land and community",
          "Feedback from hosts and visitors is gathered after each event",
        ],
      },
      worksheetMaterialM5("m5-ws1", "Worksheet 1 – Introduction to Samoan food culture", [
        "Name of Traditional Samoan Food",
        "What is Food and Fa'a Samoa",
        "Describe any Traditional Food Preparation",
        "What are the Family and Community roles",
        "Identify any Cultural Protocols",
        "Identify Local and Seasonal Food Ingredients",
        "Explain Food Culture and Tourism",
        "Reflection — What did you learn about Samoan Food culture?",
        "Reflection — Why is food important to Fa'a Samoa?",
        "Reflection — What traditional Samoan food did you learn about?",
        "Reflection — How does Samoan food bring families and communities together?",
        "Reflection — What traditional food preparation method did you observe?",
        "Reflection — Which food in your community would a visitor misunderstand most easily, and why?",
        "Reflection — What could be lost if serving customs were shortened or staged only for visitors?",
      ]),
      worksheetMaterialM5("m5-ws2", "Worksheet 2 – Traditional crops (taro and coconut) and their role", [
        "Identification of Taro and Coconut",
        "Traditional Food uses",
        "Cultural Importance",
        "Traditional Farming Practices",
        "Nutritional Value",
        "Economic and Livelihood role",
        "Sustainability and Climate Resilience",
        "Reflection — What did you learn about taro and coconut?",
        "Reflection — Why are taro and coconut important in Samoan culture?",
        "Reflection — How are taro and coconut used in traditional Samoan foods?",
        "Reflection — What are the nutritional benefits of taro and coconut?",
        "Reflection — How do these crops support families and communities?",
        "Reflection — How can we protect and sustainably grow taro and coconut?",
        "Reflection — How can climate change affect taro and coconut production?",
        "Reflection — Which ingredient in your meal map depends most on a fragile environment, and what would protect it?",
        "Reflection — How would you explain the sense of place to a visitor in two sentences?",
      ]),
      worksheetMaterialM5("m5-ws3", "Worksheet 3 – Samoan food and nutrition", [
        "Traditional Samoan Foods",
        "Nutritional Value",
        "Balanced Diet",
        "Healthy Food Choices",
        "Traditional Food Preparation",
        "Food, Health and Well-being",
        "Sustainable and Local foods",
        "Reflection — What did you learn about Samoan food and nutrition?",
        "Reflection — What are some nutritious traditional Samoan foods?",
        "Reflection — Why is a balanced diet important?",
        "Reflection — How can traditional Samoan foods support good health?",
        "Reflection — What unhealthy food choices should we limit?",
        "Reflection — How can we make Samoan meals healthier?",
        "Reflection — Why is it important to eat more local and seasonal foods?",
        "Reflection — Which change in the local food environment would most help families eat more local foods?",
        "Reflection — How can a community protect traditional foods without ignoring the health risks of some feast foods?",
      ]),
      worksheetMaterialM5("m5-ws4", "Worksheet 4 – Entrepreneurship and food culture", [
        "Role of Entrepreneurship in Preserving Samoan Food Culture",
        "Local Food Business Opportunities",
        "Value-Added Products Using Samoan Crops and Traditional Food",
        "Application of Climate-Smart and Sustainable Practices",
        "Food Waste and Environmental Impacts",
        "Avenues for Local Farmers, Producers and Communities",
        "Integrating Entrepreneurship, Culture and Sustainability",
        "Reflection — What traditional Samoan food or food practice in my community should be preserved for future generations? Why?",
        "Reflection — What local food business could I start using resources available in my community?",
        "Reflection — Which Samoan crop could be developed into a value-added product, and who could benefit from it?",
        "Reflection — What climate-smart or sustainable practice could I introduce at home, on a farm or in a tourism business?",
        "Reflection — Where does most food waste occur in my household, school or community, and what could be done to reduce it?",
        "Reflection — How can farmers, families, villages and tourism businesses work together to create better agritourism opportunities?",
        "Reflection — How can I help promote Samoa's food culture while also protecting the environment?",
      ]),
      worksheetMaterialM5("m5-ws5", "Worksheet 5 – Agritourism and farm to table: from plantation to plate", [
        "What is Agritourism?",
        "What is the status of Agritourism in Samoa?",
        "Farm-to-Table and Farm-to-Fork Approach",
        "How can Agritourism promote healthy food?",
        "Give an example of a product from Plantation to plate",
        "How can hotels, restaurants and businesses support local farmers",
        "What are some challenges of Agritourism?",
        "What are some opportunities of Agritourism?",
        "Reflection — What is agritourism?",
        "Reflection — What is meant by the farm-to-table approach?",
        "Reflection — How can agritourism support local farmers in Samoa?",
        "Reflection — Name two examples of agritourism activities in Samoa.",
        "Reflection — How can agritourism promote healthy eating?",
        "Reflection — Why is it important to know where our food comes from?",
        "Reflection — Choose one Samoan food product. How does it move from the plantation to the plate?",
        "Reflection — How can hotels and restaurants support local farmers and producers?",
        "Reflection — What are two challenges facing agritourism in Samoa?",
        "Reflection — What is one important lesson you learned about agritourism?",
      ]),
      worksheetMaterialM5("m5-ws6", "Worksheet 6 – Safeguarding food heritage in Samoa", [
        "Share a good food experience",
        "How can you promote good food experience to others",
        "Design a visitor Food Tour Programme",
        "Design healthy food and menu",
        "Create a reel on social media on Samoan Food culture",
        "Share Benefits and Improving or Evaluation Feedback",
        "Comment on your Farm Tour Experience",
        "Reflection — What made your food experience enjoyable and meaningful?",
        "Reflection — How would you encourage others to try this food experience?",
        "Reflection — What activities would you include in your food tour?",
        "Reflection — What healthy Samoan foods would you include in your menu?",
        "Reflection — What important message about Samoan food culture would you share?",
        "Reflection — What feedback did you receive, and how can you improve the experience?",
        "Reflection — What did you learn from your farm tour experience?",
        "Reflection — Which part of your design would you most want the host community to review before it goes ahead?",
      ]),
      {
        id: "m5-mat-umu",
        type: "worksheet",
        title: "Group activity template: the umu — cooking, culture and community",
        note: "Real, fillable template — NUS D3.2 \"Samoan Food Culture\", Learning content, Group activity",
        worksheetFields: [
          "What is an umu?",
          "Step 1 – Prepare the fire and stones: describe what happens",
          "Step 2 – Prepare the food: list examples of foods prepared",
          "Step 3 – Clear and arrange the stones: describe what happens",
          "Step 4 – Load the umu: explain how the food is arranged",
          "Step 5 – Cover and cook: explain how the food is covered and cooked",
          "Step 6 – Open and serve: explain how the food is removed and shared",
          "Family and community roles: who may help and what they do",
          "Why is the umu a social event? Explain how it brings people together",
          "Food and cultural values demonstrated through preparing and sharing food",
          "Safety and hygiene: at least three important safety practices",
          "How could an umu be demonstrated safely for visitors as part of an agritourism experience?",
          "Group conclusion: why is the umu important to Samoan food culture?",
        ],
      },
      {
        id: "m5-mat11",
        type: "recommended-links",
        title: "Recommended reading and links",
        note: "Real content — NUS D3.2 \"Samoan Food Culture\", Annex B",
        body: `<ul>
<li><a href="https://www.samoa.travel/discover/our-food-and-cuisine/samoan-food/" target="_blank" rel="noopener">Samoa Tourism Authority — Samoan food</a></li>
<li><a href="https://home.nps.gov/npsa/learn/historyculture/samoan-food-and-culture.htm" target="_blank" rel="noopener">US National Park Service — Samoan food and culture</a></li>
<li><a href="https://psu.pb.unizin.org/internatag/chapter/food-in-samoa/" target="_blank" rel="noopener">Penn State and Unizin — Food in Samoa</a></li>
<li><a href="https://southpacificislands.travel/sustainable/gastronomy-tourism-project/" target="_blank" rel="noopener">Pacific Sustainable Tourism Portal — Gastronomy Tourism Project</a></li>
<li><a href="https://southpacificislands.travel/samoa-strengthens-culinary-tourism-through-regional-collaboration-and-capacity-building/" target="_blank" rel="noopener">SPTO — Samoa strengthens culinary tourism (December 2025)</a></li>
<li><a href="https://www.aciar.gov.au/media-search/blogs/growing-agritourism-pacific" target="_blank" rel="noopener">ACIAR — Growing agritourism in the Pacific</a></li>
<li><a href="https://extranet.who.int/ncdsmicrodata/index.php/catalog/study/WSM_2013_STEPS_v01" target="_blank" rel="noopener">WHO — Samoa STEPS survey 2013</a></li>
<li><a href="https://www.agri-tour.eu/" target="_blank" rel="noopener">AGRI-TOUR project website</a> and <a href="https://www.youtube.com/@AgriTourProject" target="_blank" rel="noopener">YouTube channel</a></li>
</ul>`,
      },
      {
        id: "m5-mat12",
        type: "case-study",
        title: "Ifieleele plantation — farm-to-table in Samoa (video)",
        url: "https://www.youtube.com/watch?v=W5eh77T9hA0",
        note: "Real video",
      },
      {
        id: "m5-mat13",
        type: "case-study",
        title: "Sunshine Farm in Samoa (video)",
        url: "https://www.youtube.com/watch?v=Qekfu7mShEY",
        note: "Real video",
      },
      {
        id: "m5-mat14",
        type: "case-study",
        title: "Manusina beach fale, Samoa (video)",
        url: "https://www.youtube.com/watch?v=kgGya2P9e9s",
        note: "Real video",
      },
    ],
    references: [
      "National University of Samoa (NUS), Samoan Food Culture: AGRI-TOUR D3.2 scripts & annexes, practical worksheets, proficiency test and learning content (2026)",
      "NUS presentation, Samoan Food Culture: Promoting Healthy Food through Agritourism",
      "ACIAR, Growing agritourism in the Pacific: https://www.aciar.gov.au/media-search/blogs/growing-agritourism-pacific",
      "ACIAR, Vanuatu's regenerative agritourism: https://www.aciar.gov.au/media-search/blogs/vanuatus-regenerative-agritourism",
      "AGRI-TOUR project website: https://www.agri-tour.eu/",
      "CoCoNet, Localising agri-tourism: https://www.thecoconet.tv/coco-talanoa/coco-news/localising-agri-tourism-bringing-home-tourism/",
      "Gastronomy Tourism Project, Pacific Sustainable Tourism Portal: https://southpacificislands.travel/sustainable/gastronomy-tourism-project/",
      "South Pacific Tourism Organisation, Samoa strengthens culinary tourism through regional collaboration and capacity building (19 December 2025): https://southpacificislands.travel/samoa-strengthens-culinary-tourism-through-regional-collaboration-and-capacity-building/",
      "University of the South Pacific, Project advances sustainable agritourism in the Pacific: https://www.usp.ac.fj/news/project-advances-sustainable-agritourism-in-the-pacific/",
      "UN Tourism and FAO Mountain Partnership, sustainable gastronomy tourism in Pacific SIDS: https://www.fao.org/mountain-partnership/news/newsroom/news-detail/un-tourism-and-fao-mountain-partnership-launch-sustainable-gastronomy-tourism-project-in-pacific-sids/en",
      "NPR, Samoans await the return of the tasty turkey tail (2013): https://www.npr.org/sections/thesalt/2013/05/14/182568333/samoans-await-the-return-of-the-tasty-turkey-tail",
      "Penn State and Unizin, Food in Samoa: https://psu.pb.unizin.org/internatag/chapter/food-in-samoa/",
      "Samoa Tourism Authority, Samoan food: https://www.samoa.travel/discover/our-food-and-cuisine/samoan-food/",
      "Things to Do in Samoa, Food culture: https://thingstodoinsamoa.com/food-culture/",
      "US National Park Service, Samoan food and culture: https://home.nps.gov/npsa/learn/historyculture/samoan-food-and-culture.htm",
      "World Health Organization, Samoa STEPS surveys (2002 and 2013): https://extranet.who.int/ncdsmicrodata/index.php/catalog/study/WSM_2013_STEPS_v01",
      "Counihan, C., Van Esterik, P. and Julier, A. (eds), Food and Culture: A Reader (Routledge)",
      "Douglas, M. (1966), Purity and Danger (Routledge)",
      "Hall, C.M. and Sharples, L. (eds) (2003), Food Tourism Around the World (Butterworth-Heinemann)",
      "Long, L. (ed.) (2004), Culinary Tourism (University Press of Kentucky)",
      "MacCannell, D. (1976), The Tourist: A New Theory of the Leisure Class (Schocken)",
      "Pine, B.J. and Gilmore, J.H. (1998), Welcome to the experience economy, Harvard Business Review",
      "Sutton, D. (2001), Remembrance of Repasts: An Anthropology of Food and Memory (Berg)",
      "UNESCO (2003), Convention for the Safeguarding of the Intangible Cultural Heritage",
    ],
  },
  {
    id: "m6",
    title: "Module 6: Women's Empowerment and Leadership in Fiji (FNU)",
    owner: "FNU",
    intro:
      "Women's empowerment means having the resources, confidence and ability to make decisions, exercise control " +
      "over one's life and take part in family, community and economic activities. For women in Fiji and the South " +
      "Pacific it includes access to land, finance, training, markets, digital technologies and networks, and " +
      "recognition of their often unpaid contributions to agriculture, fisheries, food production, handicrafts, " +
      "tourism, cultural preservation and environmental management. This module connects women's empowerment with " +
      "agriculture, tourism and agritourism in Fiji's rural, remote and maritime communities: women's roles across " +
      "the farm-to-fork value chain, leadership, entrepreneurship, the barriers women face and how to remove them, " +
      "women-led enterprises from Fiji, and the design of inclusive, community-led agritourism.",
    lessons: [
      {
        id: "m6-l1",
        title: "6.1 Women in Agriculture & Tourism",
        content: `<h3>Learning objectives</h3>
<p>By the end of this unit, you will be able to:</p>
<ul>
<li>define women in agriculture and tourism in the context of Fiji's (and the South Pacific's) remote islands;</li>
<li>explain women's roles, contributions and participation in the agriculture and tourism sectors and the <em>vanua</em>;</li>
<li>describe how agriculture and tourism are connected through a farm-to-fork approach;</li>
<li>identify women's contributions throughout the food value chain.</li>
</ul>

<h3>Why this topic matters</h3>
<p>Women play essential roles in Fiji's agriculture, fisheries, forestry, food production and tourism, particularly in
rural, remote and maritime communities. Their contributions go beyond household responsibilities to food production,
processing, marketing, entrepreneurship, environmental management and the preservation of cultural knowledge. Yet
women's work is often unpaid or undervalued, and women face barriers to productive resources, finance, technology,
training, markets and leadership — on top of climate change impacts. Climate change, El Niño, rising living costs and
changing consumer preferences put pressure on food security and women's livelihoods, but also open opportunities for
local food production, value-adding, Indigenous food enterprises and sustainable agritourism.</p>
<p>At its core, women's empowerment means strengthening women's <strong>agency</strong> — their ability to make
decisions, access resources, exercise their rights and take part in economic and community life. It promotes gender
<strong>equality</strong> and <strong>equity</strong>, recognising that women may need different forms of support to
overcome existing barriers. In Fiji this also means understanding women's roles within families, churches, villages,
communities and the <em>vanua</em>.</p>

<h3>Women in agriculture: beyond food production</h3>
<p>In Fiji, "women in agriculture" covers all women in the wider primary sector — crop and livestock farming,
fisheries, forestry, agro-processing and rural value chains. Their work spans subsistence farming, home gardening, crop
cultivation, livestock and poultry, fisheries and aquaculture, agroforestry, harvesting, processing, preservation,
storage, transport and marketing, and it underpins household food and nutrition security.</p>
<p>Women are also custodians of Indigenous agricultural knowledge — traditional farming methods, seed preservation, soil
management, medicinal plants, seasonal cycles, food preparation and biodiversity conservation within the
<em>vanua</em>. Recognising women as farmers, fishers, food producers, processors, entrepreneurs, environmental stewards
and community leaders, and giving them equitable access to resources, training, finance, markets and decision-making,
strengthens their economic independence, climate resilience and leadership.</p>

<div class="micro-quiz-slot" data-micro-quiz-id="m6-l1-mq1"></div>

<h3>Women in tourism: from participation to empowerment</h3>
<p>"Women in tourism" refers to women's participation, leadership and entrepreneurship in the formal hospitality
industry and in informal, community-based tourism, including advocacy for gender equity, fair income and decision-making
power for Fijian and iTaukei women. Tourism lets women diversify livelihoods through accommodation, catering,
handicrafts, cultural activities, guiding, food processing and small businesses, and showcase traditional food
practices, Indigenous knowledge and cultural heritage through farm visits, cooking demonstrations and local food
experiences.</p>
<p>Participation alone, however, does not guarantee empowerment. Women also need control over income, enterprise
ownership, business decision-making and leadership opportunities, supported by training in food safety, product
development, pricing, financial management, marketing and business governance.</p>
<figure>
<img src="m6-fig1-empowerment-pathway.webp" alt="Pathway: 1 Participation (engage in tourism: cooking, crafts, guiding) → 2 Income (earn revenue) → 3 Decision-making (control income, influence business decisions) → 4 Leadership (manage enterprises, lead community initiatives) → 5 Empowerment (economic independence, confidence, agency, influence)" loading="lazy" />
<figcaption>Figure 1 — A progressive pathway to women's economic empowerment through participation in tourism (FNU).</figcaption>
</figure>

<h3>Connecting agriculture and tourism: creating value</h3>
<p>A <strong>farm-to-fork</strong> approach turns locally produced food, traditional practices and Indigenous
knowledge into authentic tourism experiences. Selected practices in Fiji's rural and remote communities, including
villages near tourism resorts:</p>
<table>
<thead><tr><th>Agriculture &amp; tourism activity</th><th>Experience and value created</th></tr></thead>
<tbody>
<tr><td>Farm and garden tours</td><td>Showcasing traditional farming and food production</td></tr>
<tr><td>Traditional food experiences</td><td>Demonstrating Indigenous cooking and food preservation</td></tr>
<tr><td>Food and beverage tasting</td><td>Promoting locally grown produce and traditional foods</td></tr>
<tr><td>Cultural and handicraft village visits</td><td>Sharing weaving, handicrafts and traditional skills</td></tr>
<tr><td>Coconut and medicinal plant products</td><td>Showcasing traditional uses and value-added products</td></tr>
<tr><td>Farm-to-table dining</td><td>Preparing meals using locally sourced produce</td></tr>
<tr><td>Cultural storytelling</td><td>Sharing Indigenous knowledge and connections to the <em>vanua</em></td></tr>
<tr><td>Community markets on village greens</td><td>Selling local crafts and processed products</td></tr>
<tr><td>Nature and agroforestry tours</td><td>Promoting biodiversity and sustainable farming</td></tr>
</tbody>
</table>
<p>These activities create income, strengthen local markets, preserve cultural heritage and open opportunities for
women and young people beyond primary production. Community participation, cultural respect, environmental
sustainability and equitable benefit-sharing make sure the benefits reach the people whose knowledge, skills and
resources make these experiences possible.</p>

<h3>Digital storytelling and women's enterprise development</h3>
<p>Digital storytelling by and for Fijian women in rural, remote and maritime areas is growing. Women use Facebook,
WhatsApp, Viber and Messenger to share photographs, videos and business updates, and initiatives such as the Duavata
Sustainable Tourism Collective and platforms such as EXPLORE Fiji improve the visibility of local enterprises. Digital
skills help women promote products and experiences, reach customers and visitors, showcase Indigenous knowledge and
cultural heritage, build a brand and access training, funding and new markets. Limited connectivity, digital literacy,
infrastructure and access to appropriate technology remain significant barriers in remote communities.</p>

<h3>Applied learning activity: identifying opportunities</h3>
<p>Choose one rural, remote or maritime community in Fiji (real or hypothetical). Identify an existing or potential
women-led agricultural or tourism activity and explain how it could create additional economic value:</p>
<ol>
<li>What agricultural products, traditional skills or Indigenous knowledge could women contribute?</li>
<li>How could these resources become a tourism experience or a marketable product?</li>
<li>What business, financial, infrastructure or digital skills would women need?</li>
<li>How could digital platforms help promote the enterprise?</li>
<li>How would women keep ownership, control over income and real decision-making power?</li>
</ol>

<h3>Key takeaways</h3>
<ul>
<li>Women contribute across Fiji's agricultural value chain, from production to processing, marketing and household nutrition.</li>
<li>Women's Indigenous knowledge supports food security, cultural preservation and environmental sustainability.</li>
<li>Tourism turns agricultural products, traditional skills and cultural knowledge into income-generating enterprises.</li>
<li>Meaningful empowerment needs enterprise ownership, financial independence and decision-making power, not only participation.</li>
<li>Digital storytelling improves business visibility, market access and entrepreneurial opportunities.</li>
</ul>

<h3>Self-check and reflection</h3>
<ul>
<li>Can I identify at least three ways women take part in the agricultural value chain?</li>
<li>Can I explain the difference between women's participation and meaningful economic empowerment?</li>
<li>What are the most significant contributions rural women make to agriculture and tourism in my community?</li>
<li>What practical measures would ensure that women have ownership, control over income and leadership in community-based enterprises?</li>
</ul>`,
        video: { youtubeId: "ahj8K9hdQ-k" },
        aiSummaryPrompt:
          "Write a short response (150–200 words): describe how one women-led agricultural or tourism initiative in " +
          "a Fijian community could generate income, preserve cultural knowledge and strengthen women's economic " +
          "empowerment — not only their participation.",
        microQuizzes: [
          {
            id: "m6-l1-mq1",
            question: "Which statement best describes women's role in Fiji's agriculture according to this unit?",
            options: [
              "Women contribute across the whole food value chain and are custodians of Indigenous agricultural knowledge",
              "Women only prepare food at home and do not take part in farming",
              "Women work mainly in large export plantations owned by companies",
              "Women's contribution is limited to selling produce at markets",
            ],
            correctIndex: 0,
          },
        ],
      },
      {
        id: "m6-l2",
        title: "6.2 Leadership",
        content: `<h3>Learning objectives</h3>
<p>By the end of this unit, you will be able to:</p>
<ul>
<li>explain women's leadership, agency and decision-making in agriculture, food systems and tourism;</li>
<li>identify essential leadership skills for women in Fiji's rural, remote and maritime communities;</li>
<li>recognise the importance of individual and collective leadership in strengthening women's economic participation;</li>
<li>identify practical ways to improve women's representation, advocacy and participation in community and business decision-making.</li>
</ul>

<h3>What is women's leadership?</h3>
<p>Women's leadership in agriculture and tourism is the active participation, decision-making authority and economic
ownership of women across value chains — as entrepreneurs, resource managers and community innovators. It goes beyond
formal positions such as chairperson, manager or director: it is the ability to influence decisions, manage resources,
mobilise communities, advocate for opportunities and drive positive change. Within Fiji's diverse cultural settings —
iTaukei, Indo-Fijian, Rotuman, Banaban and other communities — women's leadership is closely connected to family, the
<em>vanua</em>, cultural identity, community relationships and collective responsibilities.</p>
<p>Women's leadership in agriculture and tourism includes:</p>
<ul>
<li>establishing and managing farms, tourism businesses and community enterprises;</li>
<li>influencing decisions on food production, processing, marketing, finances and resource allocation;</li>
<li>leading food value-adding, product development and agritourism initiatives;</li>
<li>negotiating with buyers, suppliers, tourism operators and development partners;</li>
<li>mobilising women's groups, cooperatives and community initiatives;</li>
<li>advocating for equitable access to land, resources, finance, training, technology and markets;</li>
<li>representing women and communities in agricultural, food systems and tourism planning;</li>
<li>mentoring younger women and passing on cultural knowledge, skills and entrepreneurial experience;</li>
<li>promoting cultural preservation, environmental sustainability and climate resilience.</li>
</ul>
<p>Leadership can be <strong>formal or informal, individual or collective</strong>.</p>

<div class="micro-quiz-slot" data-micro-quiz-id="m6-l2-mq1"></div>

<h3>Leadership skills in Fiji's communities</h3>
<p>Effective leadership requires confidence, communication, business knowledge, cultural awareness and the ability to
work collectively — especially with family members and other women in their networks. Key leadership skills, exercised
with the etiquette expected within patriarchal community structures:</p>
<table>
<thead><tr><th>Skill</th><th>What it means in practice</th></tr></thead>
<tbody>
<tr><td>Visioning</td><td>Setting clear goals and identifying opportunities for personal, business and community development</td></tr>
<tr><td>Confidence and assertiveness</td><td>Expressing ideas, needs and opinions confidently and respectfully, and advocating for women's interests</td></tr>
<tr><td>Decision-making</td><td>Weighing opportunities, risks and resources in production, marketing, finances and enterprise development</td></tr>
<tr><td>Communication and negotiation</td><td>Engaging families, communities, customers, buyers, suppliers and development partners</td></tr>
<tr><td>Advocacy</td><td>Promoting women's rights and equitable access to customary land-use arrangements, finance, technology, training and markets</td></tr>
<tr><td>Conflict management</td><td>Resolving disagreements through active listening, dialogue and collaborative problem-solving</td></tr>
<tr><td>Team building and collective leadership</td><td>Strengthening women's groups, cooperatives and networks through shared responsibilities and mutual support</td></tr>
<tr><td>Financial leadership</td><td>Managing income, expenditure, pricing, savings and reinvestment</td></tr>
<tr><td>Cultural leadership</td><td>Preserving cultural values, traditions and Indigenous knowledge while promoting respectful, community-owned tourism</td></tr>
<tr><td>Digital leadership</td><td>Using technology to promote products, reach markets, access information and run the business</td></tr>
</tbody>
</table>

<h3>Strengthening women's leadership across agriculture, food systems and tourism</h3>
<p>Women's leadership is strengthened through representation in village meetings, cooperatives, agricultural
associations and community enterprises, together with mentorship, skills development and participation in community
planning and governance, often supported by government and non-government organisations. A farm-to-fork approach lets
women lead across the food value chain — from planting and harvesting to processing, packaging, marketing and
agritourism. Leadership initiatives should recognise the diverse cultural identities, traditional knowledge, customary
responsibilities and lived experiences of iTaukei, Indo-Fijian, Rotuman, Banaban and other women, so that participation
is inclusive, culturally responsive and community-led.</p>

<h3>Applied learning activity: women's leadership and community empowerment</h3>
<p>Choose one rural, remote or maritime community in Fiji (real or hypothetical) and a leadership challenge affecting
women in agriculture, food systems or tourism:</p>
<ol>
<li><strong>Identify the challenge</strong> — what prevents women from taking part in leadership or decision-making?</li>
<li><strong>Identify the opportunity</strong> — what skills, knowledge, networks or resources can women build on?</li>
<li><strong>Select leadership skills</strong> — which capabilities would help address the challenge?</li>
<li><strong>Develop an action</strong> — propose one initiative, such as a women's cooperative, mentoring programme, community enterprise or leadership network.</li>
<li><strong>Identify expected outcomes</strong> — how would it improve women's confidence, decision-making, economic participation and influence?</li>
</ol>

<h3>Key takeaways</h3>
<ul>
<li>Women's leadership extends beyond formal positions to influence, ownership, advocacy and decision-making.</li>
<li>Leadership can be individual or collective, formal or informal.</li>
<li>Cultural awareness, confidence, communication, negotiation and financial management are essential leadership skills.</li>
<li>Representation in agricultural groups, cooperatives and tourism enterprises strengthens inclusive decision-making.</li>
<li>Mentorship, training and collective action improve women's economic independence and leadership opportunities.</li>
</ul>

<h3>Self-check and reflection</h3>
<ul>
<li>Can I explain what women's leadership means in agriculture and tourism, including informal and unpaid roles?</li>
<li>What cultural, social or economic barriers may limit women's participation in community and business decision-making?</li>
<li>Which leadership skills matter most for women running agricultural or tourism enterprises in remote communities?</li>
<li>How can women's groups, cooperatives and mentorship networks strengthen collective leadership?</li>
</ul>`,
        aiSummaryPrompt:
          "Write a short response (150–200 words) proposing one practical initiative to strengthen women's " +
          "leadership in a Fijian rural or maritime community. Explain how it would improve women's confidence, " +
          "decision-making, economic participation and influence in community development.",
        microQuizzes: [
          {
            id: "m6-l2-mq1",
            question: "Which statement about women's leadership in Fiji is correct?",
            options: [
              "Leadership can be formal or informal, individual or collective",
              "Only women holding a formal title can be leaders",
              "Leadership means working alone without the community",
              "Leadership is limited to running a large company",
            ],
            correctIndex: 0,
          },
        ],
      },
      {
        id: "m6-l3",
        title: "6.3 Entrepreneurship",
        content: `<h3>Learning objectives</h3>
<p>By the end of this unit, you will be able to:</p>
<ul>
<li>explain how women translate their leadership, knowledge and capabilities into viable enterprises and sustainable livelihoods;</li>
<li>identify entrepreneurial opportunities in agriculture and tourism, including value-added food products, catering, farm-to-table businesses and community-based tourism;</li>
<li>understand the entrepreneurial ecosystem and the resources, networks and support systems available to women entrepreneurs;</li>
<li>recognise how entrepreneurship strengthens women's empowerment, leadership and decision-making in Fiji's rural, remote and maritime communities.</li>
</ul>

<h3>Understanding entrepreneurship in agriculture and tourism</h3>
<p><strong>Entrepreneurship</strong> is the process of identifying and validating a market opportunity, mobilising
capital and human resources, and managing calculated risk to build a venture that creates sustainable economic or
social value. In Fiji's remote rural, maritime and island communities it means turning local agricultural products,
marine resources, cultural knowledge and tourism experiences into income — through farming, fisheries, food
processing, handicrafts, catering, hospitality and community-based tourism. The farm-to-fork approach lets women take
part across the whole food value chain, from growing and harvesting to processing, packaging, marketing, catering and
supplying hotels, resorts and restaurants. Women entrepreneurs in remote communities often face geographical
isolation, limited infrastructure, restricted access to finance and markets, poor digital connectivity and climate
risks; understanding the entrepreneurial ecosystem helps them find opportunities and support.</p>

<h3>The entrepreneurial ecosystem: nine enablers</h3>
<ol>
<li><strong>Policy and government support</strong> — business registration, taxation, agricultural production, tourism licensing, biosecurity and enterprise development programmes.</li>
<li><strong>Finance and access to capital</strong> — government grants, development finance, microfinance, cooperative savings and community-based funding that overcome limited collateral and irregular income.</li>
<li><strong>Human capital and skills</strong> — business management, financial literacy, food processing, catering, hospitality, marketing and digital skills, with training and mentoring.</li>
<li><strong>Markets and market connectivity</strong> — supplying hotels and resorts, value-added products, local markets, digital platforms and farm-to-resort partnerships.</li>
<li><strong>Business support systems and networks</strong> — government agencies, NGOs, cooperatives, industry associations and community organisations; women's groups enable resource-sharing and collective bargaining.</li>
<li><strong>Infrastructure and digital connectivity</strong> — roads, shipping, electricity, water, cold storage and telecommunications, which shape costs, online marketing and electronic payments.</li>
<li><strong>Innovation, research and climate resilience</strong> — climate-smart agriculture, agroforestry, food processing, sustainable aquaculture and nature-based tourism.</li>
<li><strong>Networks, partnerships and leadership</strong> — partnerships between women's groups, cooperatives, communities and private businesses, with women leading management, negotiations and decisions about income.</li>
<li><strong>Culture, Indigenous knowledge and community values</strong> — the <em>vanua</em>, <em>solesolevaki</em> (collective effort) and <em>kerekere</em> (customary requests for assistance) shape cooperation and resource management; enterprises must respect cultural obligations while staying financially viable.</li>
</ol>

<div class="micro-quiz-slot" data-micro-quiz-id="m6-l3-mq1"></div>

<h3>Enterprise models used by women in rural and remote Fiji</h3>
<p>Whether a woman runs an informal activity, a sole-trader business, a village cooperative or community-owned
ecotourism depends mainly on land tenure, access to finance, unpaid care burdens and geographic connectivity.</p>
<table>
<thead><tr><th>Model</th><th>Description and application</th></tr></thead>
<tbody>
<tr><td>Community-based tourism (CBT)</td><td>Locally owned or managed tourism businesses that generate community benefits while respecting cultural and environmental heritage</td></tr>
<tr><td>Blue-green entrepreneurship</td><td>Sustainable businesses using marine, coastal and terrestrial resources, including aquaculture, agroforestry and ecotourism</td></tr>
<tr><td>Value-chain integration</td><td>Connecting farmers, fishers and food processors with hotels, restaurants and tourism operators</td></tr>
<tr><td>Cooperative enterprise</td><td>Jointly owned businesses that pool resources, share costs and strengthen bargaining power</td></tr>
<tr><td>Agritourism</td><td>Farm tours, traditional cooking, food demonstrations and tasting activities</td></tr>
<tr><td>Food value-adding</td><td>Processing, packaging, preservation and branding of agricultural and marine products</td></tr>
<tr><td>Farm-to-table enterprise</td><td>Supplying fresh, locally sourced food directly to restaurants, hotels, resorts and consumers</td></tr>
</tbody>
</table>

<h3>Entrepreneurship, empowerment and leadership</h3>
<p>Owning and managing an enterprise strengthens women's control over income, resources and business decisions and
their influence in households and communities. Key empowerment outcomes are:</p>
<ul>
<li><strong>economic</strong> — income, savings, assets and control over financial resources;</li>
<li><strong>social</strong> — business networks, cooperatives, partnerships and collective initiatives;</li>
<li><strong>decision-making</strong> — more influence over household finances, enterprise management and community development;</li>
<li><strong>cultural and environmental stewardship</strong> — Indigenous knowledge, traditional food practices, heritage and natural resources preserved;</li>
<li><strong>leadership and agency</strong> — confidence, autonomy and employment for other women;</li>
<li><strong>intergenerational empowerment</strong> — entrepreneurial, agricultural and cultural knowledge passed to younger generations.</li>
</ul>
<p>Digital literacy, connectivity and access to appropriate technologies further improve market access, visibility,
financial inclusion and innovation.</p>

<h3>Applied learning activity: women's enterprise development</h3>
<p>Choose one real or hypothetical women-led agricultural or tourism enterprise in rural, remote or maritime Fiji and
develop a simple concept: the opportunity (products, marine resources, cultural knowledge or experiences); the market
(local communities, hotels, resorts, restaurants, visitors); the enterprise model; the resources and support needed
(finance, skills, equipment, infrastructure, partnerships, government support); the challenges (financial,
geographical, cultural, environmental, market); and the empowerment outcomes for women's income, ownership, leadership
and decision-making.</p>

<h3>Key takeaways</h3>
<ul>
<li>Entrepreneurship transforms women's knowledge, skills and leadership into viable economic opportunities.</li>
<li>The farm-to-fork approach lets women create value across agricultural and tourism value chains.</li>
<li>An enabling ecosystem needs finance, skills, infrastructure, markets, networks and institutional support.</li>
<li>Cooperatives, agritourism, food value-adding and farm-to-table businesses offer opportunities for women in Fiji.</li>
<li>Cultural knowledge, community values and environmental sustainability can make enterprises distinctive.</li>
</ul>

<h3>Self-check and reflection</h3>
<ul>
<li>Can I name at least five components of an entrepreneurial ecosystem?</li>
<li>Which enterprise model would suit women in my community best, and why?</li>
<li>How could partnerships between women's groups, cooperatives, government agencies and tourism operators strengthen market opportunities?</li>
<li>How can women respect cultural knowledge, community values and the environment while building profitable enterprises?</li>
</ul>`,
        aiSummaryPrompt:
          "Write a short response (150–200 words) proposing a women-led agricultural or tourism enterprise in a " +
          "Fijian rural or maritime community: the opportunity, the customers, the resources required and how the " +
          "enterprise would strengthen women's economic independence, leadership and sustainable livelihoods.",
        microQuizzes: [
          {
            id: "m6-l3-mq1",
            question: "What does the iTaukei concept of solesolevaki describe?",
            options: [
              "Communal contribution of resources and labour towards one shared effort, rooted in kinship and reciprocity",
              "A bank loan for women's businesses",
              "A government tourism licence",
              "Selling produce only to resorts",
            ],
            correctIndex: 0,
          },
        ],
      },
      {
        id: "m6-l4",
        title: "6.4 Barriers & Inclusion",
        content: `<h3>Learning objectives</h3>
<p>By the end of this unit, you will be able to:</p>
<ul>
<li>identify barriers affecting women's participation in agriculture, tourism, entrepreneurship and community leadership;</li>
<li>understand inequalities in women's access to land, finance, technology, transport, agricultural resources and food markets;</li>
<li>examine how these barriers affect women's economic participation and empowerment;</li>
<li>identify practical, inclusive and culturally responsive solutions.</li>
</ul>

<h3>Barriers facing women in remote islands</h3>
<p>Women in Fiji's rural, remote and maritime communities contribute significantly to agriculture, fisheries, food
systems, tourism and community development, but interconnected social, cultural, economic, geographical and
institutional barriers limit their access to resources, enterprises, decision-making and the benefits of development.
In this context, barriers are systemic, economic, legal and socio-cultural obstacles — not day-to-day operational
hiccups — that restrict women's access to capital, land, markets and decision-making. Key barriers are:</p>
<ol>
<li><strong>Economic and resource barriers</strong> — limited access to finance, credit, land ownership or customary land-use arrangements, agricultural inputs, equipment and business resources.</li>
<li><strong>Geographical and infrastructure barriers</strong> — isolation, poor roads, expensive inter-island transport, limited shipping and infrastructure that raise costs and cut access to markets, training and services.</li>
<li><strong>Digital barriers</strong> — limited internet connectivity, devices and digital literacy.</li>
<li><strong>Social and cultural barriers</strong> — gender stereotypes, unequal household and caregiving responsibilities, customary expectations, discrimination and limited recognition of women's economic contributions.</li>
<li><strong>Educational and capacity barriers</strong> — limited access to education, agricultural extension, entrepreneurship training, leadership development and professional networks.</li>
<li><strong>Institutional and decision-making barriers</strong> — under-representation in community governance, agricultural organisations, tourism enterprises, cooperatives and natural resource management.</li>
<li><strong>Safety and accessibility barriers</strong> — gender-based violence, harassment, unsafe working environments and inaccessible facilities, especially for women with disabilities.</li>
<li><strong>Intersectional barriers</strong> — overlapping disadvantages linked to age, disability, ethnicity, language, education, socioeconomic circumstances and location.</li>
</ol>

<div class="micro-quiz-slot" data-micro-quiz-id="m6-l4-mq1"></div>

<h3>Intersectionality and inclusion in Fiji</h3>
<p>Women in Fiji — including iTaukei, Indo-Fijian, Rotuman, Banaban and other communities — have diverse identities,
experiences, responsibilities and aspirations. An intersectional approach recognises that there is no single
approach to empowerment that meets everyone's needs; inclusion means respecting cultural identities and Indigenous
knowledge while ensuring equitable access to resources, opportunities and decision-making.</p>

<h3>Practical inclusion measures</h3>
<table>
<thead><tr><th>Barrier</th><th>Practical inclusion measures</th></tr></thead>
<tbody>
<tr><td>Economic and resource</td><td>Women-led savings groups, cooperatives, microfinance such as South Pacific Business Development (SPBD), grants, better access to customary land-use arrangements, agricultural inputs and climate finance</td></tr>
<tr><td>Geographical and infrastructure</td><td>Better rural roads, inter-island transport, shipping, market facilities, storage and cold-chain infrastructure</td></tr>
<tr><td>Digital</td><td>Affordable connectivity, access to devices, digital literacy training, online marketing and electronic payments</td></tr>
<tr><td>Social and cultural</td><td>Community awareness, gender-responsive engagement, shared household responsibilities, recognition of women's contributions and leadership</td></tr>
<tr><td>Educational and capacity</td><td>Village-based training, mobile agricultural extension, entrepreneurship programmes, mentorship and leadership development</td></tr>
<tr><td>Institutional and decision-making</td><td>More women in cooperatives, agricultural groups, tourism organisations, community governance and resource management</td></tr>
<tr><td>Safety and accessibility</td><td>Safe workplaces, protection from harassment and violence, disability-inclusive facilities and support services</td></tr>
<tr><td>Intersectional</td><td>Multilingual learning materials, flexible training schedules, childcare support and culturally appropriate programmes</td></tr>
</tbody>
</table>
<p>These measures should be designed <strong>with</strong> women and communities, not imposed as one-size-fits-all
solutions: women must take part in identifying challenges, setting priorities and designing solutions. Empowerment
requires more than creating opportunities; it requires removing the barriers that stop women from reaching and
benefiting from them.</p>

<h3>Applied learning activity: barriers and inclusion assessment</h3>
<p><em>Case:</em> a women's group on a remote Fijian island produces traditional food products and handicrafts for
local markets and visiting tourists, but struggles to access finance, transport products to markets, obtain suitable
packaging, use digital marketing and take part in community business decisions.</p>
<ol>
<li>Identify at least four barriers affecting the group.</li>
<li>Explain how they influence the group's business development and economic opportunities.</li>
<li>Recommend practical inclusion measures.</li>
<li>Identify stakeholders who could support the solutions.</li>
<li>Explain how women's participation in planning and decision-making could make the enterprise more sustainable.</li>
</ol>

<h3>Key takeaways</h3>
<ul>
<li>Women in Fiji face interconnected economic, social, cultural, geographical and institutional barriers.</li>
<li>Access to land, finance, technology, transport, training and markets is essential for women's economic empowerment.</li>
<li>Women's experiences differ with their circumstances, identities and locations.</li>
<li>Inclusive solutions must be culturally appropriate, accessible and developed with women and communities.</li>
</ul>

<h3>Self-check and reflection</h3>
<ul>
<li>Can I name at least five barriers affecting women's participation in agriculture and tourism?</li>
<li>How do isolation, transport and limited market access affect women running small businesses in Fiji?</li>
<li>What support could government agencies, NGOs, financial institutions and community organisations provide?</li>
<li>How can customary practices and community structures support, rather than restrict, women's economic participation?</li>
</ul>`,
        aiSummaryPrompt:
          "Write a short response (150–200 words) identifying three major barriers affecting women entrepreneurs in " +
          "a rural or remote community in Fiji. Recommend practical inclusion measures and explain how they could " +
          "improve women's economic empowerment and participation in agriculture or tourism.",
        microQuizzes: [
          {
            id: "m6-l4-mq1",
            question: "Which of these is an intersectional barrier?",
            options: [
              "Overlapping disadvantages linked to age, disability, ethnicity, language and location",
              "A single late delivery of packaging material",
              "A rainy day that stops a farm tour",
              "A customer who cancels one booking",
            ],
            correctIndex: 0,
          },
        ],
      },
      {
        id: "m6-l5",
        title: "6.5 Women-Led Cases",
        content: `<h3>Learning objectives</h3>
<p>By the end of this unit, you will be able to:</p>
<ul>
<li>explore real-world examples, community initiatives and successful practices across Fiji's diverse cultures;</li>
<li>examine women-led farming, food processing, catering, fisheries and tourism enterprises;</li>
<li>identify how traditional, Indigenous and experiential knowledge can create economic opportunities;</li>
<li>recognise lessons and good practices that can be adapted to your own community.</li>
</ul>

<h3>Learning from women</h3>
<p>Women across Fiji's rural, remote and maritime communities show how traditional knowledge, local resources and
entrepreneurial skills can create income while strengthening women's leadership, innovation and community
participation. The FNU presentation in the video introduces <strong>FRIEND Fiji</strong> (Foundation for Rural
Integrated Enterprises and Development), which engages local farmers — particularly in Fiji's western division — in
sustainable value chains, including links with hotels and resorts.</p>

<h3>Women-led cases from Fiji</h3>
<table>
<thead><tr><th>Focus</th><th>Example</th><th>Enterprise</th><th>Key learning</th></tr></thead>
<tbody>
<tr><td>Women-led farming</td><td>Seruwaia Kabukabu and Naitasiri Women in Dairy — dairy farming, Naitasiri</td><td>Women dairy farmers working individually or through <em>solesolevaki</em> to share labour, tools and knowledge</td><td>Leadership, production and sustainable resource management</td></tr>
<tr><td>Food processing and value-adding</td><td>Marama Niu and Rabi Island coconut nectar producers</td><td>A women-led enterprise supplied by Banaban coconut farmers on Rabi Island; coconut nectar becomes products such as vegan ice cream</td><td>Product development, food safety, packaging and market access</td></tr>
<tr><td>Catering and farm-to-table</td><td>FRIEND Fiji — Tuvu</td><td>A farm-to-table restaurant serving local, organically grown and community-sourced food to locals and tourists</td><td>Linking agriculture, communities, food culture and tourism; less reliance on imported processed food</td></tr>
<tr><td>Community-based tourism</td><td>Talanoa Treks — rural communities</td><td>Hiking experiences where women's groups host visitors and provide meals, accommodation and guiding</td><td>Community ownership, cultural preservation, biodiversity conservation and income</td></tr>
<tr><td>Marine and coastal enterprises</td><td>Sera Baleisasa — Namuaimada, Ra</td><td>Women's sea-grape (<em>nama</em>) harvesting and other sustainable marine activities</td><td>Blue-green entrepreneurship and livelihood diversification</td></tr>
<tr><td>Cooperatives and collective enterprises</td><td>Rise Beyond the Reef</td><td>Rural and maritime women turning local natural materials into handicrafts for wider markets</td><td>Collective leadership, traditional skills, market partnerships and shared resources</td></tr>
<tr><td>Digital entrepreneurship</td><td>Talamoana Designs</td><td>Using social media and digital platforms to promote products, services and tourism experiences</td><td>Digital skills, market visibility and business growth</td></tr>
</tbody>
</table>

<div class="micro-quiz-slot" data-micro-quiz-id="m6-l5-mq1"></div>

<h3>From participation to women's empowerment</h3>
<p>These cases show women creating value across the farm-to-fork value chain — production, harvesting, processing,
packaging, marketing and catering — while diversifying household incomes, preserving cultural knowledge and
strengthening local food systems. Sustainable empowerment, however, requires moving beyond labour: women need
ownership, leadership and decision-making in planning, management, resource and financial management, partnerships
and market engagement.</p>
<figure>
<img src="m6-fig2-women-led-model.webp" alt="Women-led community empowerment model: planning, management, ownership by women and communities, inclusive and participatory decision-making and income generation from agriculture, food value-adding and tourism all lead to sustainable livelihoods – economic benefits and wellbeing for women, families and communities" loading="lazy" />
<figcaption>Figure 2 — Women-led empowerment model for sustainable enterprise growth in rural and remote areas (FNU).</figcaption>
</figure>

<h3>Applied learning activity: learning from women-led enterprises</h3>
<p>Select one case from this unit or a women-led enterprise in your own community. Describe the enterprise, its
location and products or services; the traditional knowledge, skills and local resources behind its success; how it
generates income and benefits women, households and the community; the challenges to its sustainability, growth and
market access; and practical ways to strengthen women's leadership, ownership and decision-making across the value
chain.</p>

<h3>Key takeaways</h3>
<ul>
<li>Women across Fiji already lead and contribute to agriculture, food processing, fisheries, handicrafts and tourism enterprises.</li>
<li>Traditional and Indigenous knowledge can become viable products, services and economic opportunities.</li>
<li>Collaboration, cooperatives, market partnerships and digital platforms strengthen women-led enterprises.</li>
<li>Empowerment must extend beyond labour to ownership, leadership, financial control and decision-making.</li>
</ul>

<h3>Self-check and reflection</h3>
<ul>
<li>Can I name at least three women-led enterprises in Fiji and what each teaches?</li>
<li>Which case is most relevant to my community, and why?</li>
<li>What support would women need to move from being workers to becoming enterprise owners and decision-makers?</li>
</ul>`,
        video: {
          youtubeId: "pcUb2NwoyKM",
          checkpoints: [
            {
              id: "m6-l1-cp1",
              atSeconds: 308,
              question: {
                id: "m6-l1-cp1-q",
                question: "What does the acronym FRIEND (Friends Fiji), mentioned in the FNU presentation, stand for?",
                options: [
                  "Foundation for Rural Integrated Enterprises and Development",
                  "Federation of Rural Indigenous Entrepreneurs and NGOs",
                  "Fiji Rural Investment and Employment Network for Development",
                  "Fiji Regional Institute for Environmental and Natural Diversity",
                ],
                correctIndex: 0,
              },
            },
            {
              id: "m6-l1-cp2",
              atSeconds: 490,
              question: {
                id: "m6-l1-cp2-q",
                question: "According to the presentation, who does FRIEND Fiji engage on a larger scale, particularly in the western division?",
                options: [
                  "Many local farmers",
                  "Only foreign investors",
                  "Exclusively government institutions",
                  "Only university researchers",
                ],
                correctIndex: 0,
              },
            },
          ],
        },
        aiSummaryPrompt:
          "Write a short response (150–200 words) examining one women-led enterprise in Fiji or your own community: " +
          "its activities, the knowledge and resources behind its success, and practical ways to strengthen women's " +
          "leadership, ownership and economic opportunities across the value chain.",
        microQuizzes: [
          {
            id: "m6-l5-mq1",
            question: "What does the FRIEND Fiji – Tuvu case mainly illustrate?",
            options: [
              "A farm-to-table enterprise linking local, community-sourced food with locals and tourists",
              "Deep-sea fishing for export",
              "A hotel chain importing all its food",
              "A government ministry training programme",
            ],
            correctIndex: 0,
          },
        ],
      },
      {
        id: "m6-l6",
        title: "6.6 Inclusive Agritourism",
        content: `<h3>Learning objectives</h3>
<p>By the end of this unit, you will be able to:</p>
<ul>
<li>explain the concept and importance of inclusive agritourism in Fiji;</li>
<li>identify opportunities to connect women's agricultural activities, traditional knowledge, food production and tourism;</li>
<li>design inclusive farm-to-fork tourism experiences that promote women's entrepreneurship, leadership and economic empowerment;</li>
<li>integrate cultural inclusion, community participation, environmental sustainability and equitable benefit-sharing into agritourism models.</li>
</ul>

<h3>What is inclusive agritourism?</h3>
<p><strong>Agritourism</strong> combines agricultural production with visitor experiences such as farm tours,
traditional cooking, food demonstrations and tastings. <strong>Inclusive agritourism</strong> integrates agriculture,
food systems, culture and tourism so that women, local producers and marginalised groups take part meaningfully and
benefit equitably. For women it opens the whole farm-to-fork value chain — but empowerment means the chance to lead,
own and manage enterprises, influence decisions and control income. In Fiji it must also respect the
<em>vanua</em>, Indigenous knowledge, cultural heritage, Free, Prior and Informed Consent (FPIC) and customary
practices, while promoting climate resilience, biodiversity and inclusive visitor experiences.</p>
<table>
<thead><tr><th>Activity</th><th>Visitor experience and value created</th></tr></thead>
<tbody>
<tr><td>Farm and garden visits</td><td>Guided tours of traditional farming, home gardens and food production</td></tr>
<tr><td>Traditional food experiences</td><td>Indigenous cooking, food preparation and preservation</td></tr>
<tr><td>Farm-to-table dining</td><td>Meals prepared with locally grown and sourced produce</td></tr>
<tr><td>Handicrafts and weaving</td><td>Traditional weaving, mat-making and handicraft production</td></tr>
<tr><td>Medicinal plants and coconut products</td><td>Traditional plant knowledge and locally developed value-added products</td></tr>
<tr><td>Village, cultural, nature and agroforestry tours</td><td>Storytelling, connections to the <em>vanua</em>, biodiversity and traditional land management</td></tr>
<tr><td>Community markets</td><td>Local produce, handicrafts and processed food products</td></tr>
</tbody>
</table>

<h3>Women's participation and leadership</h3>
<p>Women's roles can include production, food processing, hospitality and catering, cultural enterprises (weaving,
demonstrations, storytelling), tourism management (guiding, bookings, visitor services) and business leadership
(finances, partnerships, marketing, enterprise decisions). Their leadership should extend to community planning,
resource management and decisions about how tourism income is distributed.</p>

<h3>Indigenous knowledge, the vanua and FPIC</h3>
<p>Cultural knowledge and natural resources are not simply tourism products; they are part of community identity,
heritage and collective wellbeing. Responsible development requires community consultation, recognition of customary
rights, protection of Indigenous knowledge and cultural expressions, respect for sacred sites and protocols, and fair
recognition and compensation for knowledge holders. <strong>Free, Prior and Informed Consent</strong> is the key
safeguard:</p>
<ul>
<li><strong>Free</strong> — no coercion, pressure or manipulation;</li>
<li><strong>Prior</strong> — consultation and consent before activities begin;</li>
<li><strong>Informed</strong> — understandable information about activities, risks, benefits and impacts;</li>
<li><strong>Consent</strong> — the community can agree, disagree or set conditions.</li>
</ul>
<p>In iTaukei communities, engagement respects customary governance and the authority of landowning groups and
knowledge holders, while women, young people and other community members also have a real voice. Communities decide
what knowledge is shared publicly, what stays restricted and how it is acknowledged.</p>

<div class="micro-quiz-slot" data-micro-quiz-id="m6-l6-mq1"></div>

<h3>Inclusive business models and equitable benefit-sharing</h3>
<table>
<thead><tr><th>Business model</th><th>Application in agritourism</th></tr></thead>
<tbody>
<tr><td>Women-owned enterprises</td><td>Individual women run catering, food processing, handicraft or guiding businesses</td></tr>
<tr><td>Women's cooperatives</td><td>Women pool resources, skills and products to reach larger markets</td></tr>
<tr><td>Community-owned tourism</td><td>The village manages tourism activities and distributes agreed benefits</td></tr>
<tr><td>Farm-to-resort partnerships</td><td>Women producers supply fresh produce, traditional foods and value-added products to tourism operators</td></tr>
<tr><td>Family-based enterprises</td><td>Families provide accommodation, meals, farm visits and cultural experiences with clearly defined roles and benefits</td></tr>
<tr><td>Public-private partnerships</td><td>Communities work with operators, government and development partners while keeping agreed rights and benefits</td></tr>
</tbody>
</table>
<p>Participation does not automatically mean empowerment. Equitable benefit-sharing includes fair payment for women's
labour, products and cultural contributions; women in enterprise management and financial decisions; transparent
income distribution; opportunities to own assets and build savings; investment in community priorities; and
opportunities for young people.</p>

<h3>Climate resilience, accessibility and inclusive visitor experiences</h3>
<p>Sustainable agritourism supports climate-smart agriculture, biodiversity conservation, responsible use of land,
freshwater and marine resources, traditional food systems and seed preservation, less single-use plastic and more
composting, and diversified, climate-resilient enterprises. Inclusion also means practical measures: women in
planning and financial decisions; accessible pathways and facilities for people with disabilities; roles for young
people in guiding and digital marketing; affordable participation for small producers; training in hospitality, food
safety, digital and financial literacy; respect for different cultures and languages; visitor safety; and flexible
work that recognises childcare and caregiving.</p>

<h3>Developing a sustainable agritourism enterprise: nine steps</h3>
<ol>
<li>Identify community resources — farms, gardens, traditional foods, handicrafts, cultural knowledge, natural attractions.</li>
<li>Engage the community — women, landowners, traditional leaders, young people and other stakeholders.</li>
<li>Identify market opportunities — visitor interests, demand, customers and partners.</li>
<li>Develop the business model — ownership, responsibilities, costs, pricing and income distribution.</li>
<li>Strengthen women's capacity — entrepreneurship, hospitality, food safety, marketing and financial management.</li>
<li>Address barriers — finance, transport, infrastructure, accessibility and connectivity.</li>
<li>Protect culture and the environment — community-approved protocols for knowledge and resource use.</li>
<li>Promote the experience — branding, storytelling, photographs, social media and partnerships.</li>
<li>Monitor community benefits — women's leadership, income, ownership, employment, cultural and environmental outcomes.</li>
</ol>

<h3>Capstone group activity: design a women-led agritourism experience</h3>
<p>Work individually or in groups to design a women-led agritourism experience for a Fijian village, farm, island or
rural community. Address ten elements: location; what the community already has (farm, garden, food, handicraft,
weaving, forest, marine environment, traditional knowledge, stories); what women will lead or manage; what visitors
will actually do; how the initiative earns income; barriers and the inclusion strategy; a digital story (photo, video,
QR code or social media post); sustainability, including how to involve young people; who makes decisions; and where
the income and other benefits go. Present a <strong>3-minute pitch</strong>: who are we and what do we offer, why
should visitors care, how are women involved, and how does the community benefit? The concept should show that women
are not simply providing labour or services but lead, own, decide and control the benefits. Use the group activity
template in the supplementary materials.</p>

<h3>Key takeaways</h3>
<ul>
<li>Inclusive agritourism connects agriculture, tourism, entrepreneurship and cultural knowledge to create sustainable livelihoods.</li>
<li>Women can take part across the farm-to-fork chain, from production and processing to marketing and tourism services.</li>
<li>Economic empowerment requires women's ownership, leadership, financial control and decision-making.</li>
<li>Cultural heritage, Indigenous knowledge, customary rights and FPIC must be respected in tourism development.</li>
</ul>

<h3>Self-check and reflection</h3>
<ul>
<li>Can I explain the four elements of Free, Prior and Informed Consent?</li>
<li>Which business model would suit a women's group in my community, and how would income be shared?</li>
<li>How can an agritourism experience respect customs and the environment while staying commercially viable?</li>
</ul>`,
        aiSummaryPrompt:
          "Write a short pitch (150–200 words) for an inclusive, women-led farm-to-fork agritourism experience in a " +
          "Fijian community: what visitors do, what women lead and own, how consent (FPIC) is obtained, and how " +
          "income and other benefits are shared.",
        microQuizzes: [
          {
            id: "m6-l6-mq1",
            question: "What does the \"Prior\" in Free, Prior and Informed Consent mean?",
            options: [
              "Consultation and consent take place before activities begin",
              "Visitors are informed after the tour",
              "Leaders decide alone, before the community is told",
              "Consent is only needed for large projects",
            ],
            correctIndex: 0,
          },
        ],
      },
      {
        id: "m6-l7",
        title: "6.7 Module summary and proficiency test",
        content: `<h3>Module summary</h3>
<ul>
<li><strong>Empowerment goes beyond participation</strong> — it means women's agency, economic independence, ownership, confidence and decision-making power in households, businesses and communities.</li>
<li><strong>Women are central to agriculture and food systems</strong> — from farming and fisheries to processing, preservation, marketing, household nutrition and environmental management.</li>
<li><strong>Leadership takes many forms</strong> — formal and informal, individual and collective: farmers, entrepreneurs, knowledge holders, organisers and stewards.</li>
<li><strong>Agriculture and tourism create opportunities</strong> — farm-to-fork initiatives, agritourism, catering, handicrafts, food processing and community-based tourism.</li>
<li><strong>Entrepreneurship needs an enabling ecosystem</strong> — finance, land, training, infrastructure, technology, markets, partnerships and business support.</li>
<li><strong>Cultural knowledge and community values are assets</strong> — <em>vanua</em>, <em>solesolevaki</em> and <em>kerekere</em> support collective enterprise and sustainable livelihoods.</li>
<li><strong>Women face interconnected barriers</strong> — and inclusion requires practical, community-led solutions designed with women.</li>
<li><strong>Inclusive agritourism connects empowerment with sustainability</strong> — women as owners, decision-makers and beneficiaries, with culture, customary rights, biodiversity and the environment protected.</li>
</ul>
<p><em>Final message (FNU):</em> women's empowerment is not about creating a new role for women — they already produce
food, manage households, protect natural resources, make handicrafts, share cultural knowledge and support community
life. It is about recognising, valuing and strengthening those contributions, so that women and communities shape
their own development and share in its benefits.</p>

<h3>Proficiency test</h3>
<p>The test has 10 multiple-choice questions with one correct answer each, covering the six units of the module.
Pass mark: 7 out of 10. Suggested time: about 30 minutes.</p>`,
        quiz: {
          questions: [
            {
              id: "m6-q1",
              question: "Which statement best describes women empowerment in this module?",
              options: [
                "Strengthening women's agency, capabilities, economic independence and decision-making participation",
                "Intergenerational knowledge through women's interactions with natural and social environments",
                "Women's responsible management of natural resources",
                "None of the above",
              ],
              correctIndex: 0,
            },
            {
              id: "m6-q2",
              question: "For women to be successful in agriculture and tourism in Fiji, which of these should hold true?",
              options: [
                "Participation → Decision-making → Leadership → Empowerment",
                "Participation → Income → Decision-making → Leadership",
                "Participation → Income → Leadership → Empowerment",
                "Participation → Income → Decision-making → Leadership → Empowerment",
              ],
              correctIndex: 3,
            },
            {
              id: "m6-q3",
              question: "Which option best describes an agritourism value chain?",
              options: [
                "Combination of financial awareness and practical skills",
                "A series of steps right from production to consumption by customers",
                "Cultural leadership in agriculture and tourism",
                "Digital awareness and practice in agritourism",
              ],
              correctIndex: 1,
            },
            {
              id: "m6-q4",
              question: "Entrepreneurship is:",
              options: [
                "Using the family boat for traditional functions",
                "Allowing relatives to borrow and pay much later",
                "Identifying market opportunities and mobilising and developing viable businesses",
                "Using natural resources for family and community",
              ],
              correctIndex: 2,
            },
            {
              id: "m6-q5",
              question: "Which of these is not a barrier for Indigenous women in remote areas of Fiji?",
              options: [
                "Access to land and sea",
                "Lack of cold storage",
                "Climate risks",
                "Poor telecommunication",
              ],
              correctIndex: 0,
            },
            {
              id: "m6-q6",
              question: "Which best describes \"inclusive agritourism\"?",
              options: [
                "One that does not provide opportunities to physically challenged members of the community",
                "One that does not have ease of access for visitors",
                "One that considers people, place, agriculture, culture, environment, enterprise and visitors",
                "One that does not accommodate a range of food preferences",
              ],
              correctIndex: 2,
            },
            {
              id: "m6-q7",
              question: "Which of these best describes a woman leading in a remote setting in Fiji?",
              options: [
                "Flexibility to shift according to changes in the environment",
                "Inability to adapt to market demands",
                "Thinking that one is too old for digital skills",
                "Deeply rooted traditional thinking that is not open to innovative ideas",
              ],
              correctIndex: 0,
            },
            {
              id: "m6-q8",
              question: "A current issue for women in entrepreneurial ventures in remote areas of Fiji is financial literacy. Which of these will not help reduce this barrier?",
              options: [
                "Access to training",
                "Availability of relevant digital platforms",
                "Having a community of practice",
                "Being illiterate – unable to read and write",
              ],
              correctIndex: 3,
            },
            {
              id: "m6-q9",
              question: "Which of these is ethically correct in agritourism?",
              options: [
                "Tourism that exploits community culture",
                "An agritourism business that is mindful of the environment, society and the economy",
                "A venture that drastically disturbs the environment",
                "A business that does not employ physically impaired community members",
              ],
              correctIndex: 1,
            },
            {
              id: "m6-q10",
              question: "When it comes to the sustainable use of resources in Fiji, which of these is crucial?",
              options: [
                "Men and women's ability to hear each other for a consensus and being futuristic",
                "Women not including men in the discussions for various reasons",
                "Not being alert in quickly identifying cues that have the potential to become barriers",
                "Headstrong women that disregard cultural protocols",
              ],
              correctIndex: 0,
            },
          ],
        },
      },
    ],
    supplementaryMaterials: [
      {
        id: "m6-mat1",
        type: "fact-sheet",
        title: "Glossary: women's empowerment, agriculture and tourism in Fiji",
        note: "Real content — FNU D3.2 Module 6, Scripts & annexes, Glossary of terms",
        body:
          "<dl>" +
          MODULE6_GLOSSARY.map(({ term, definition }) => `<dt>${term}</dt><dd>${definition}</dd>`).join("") +
          "</dl>",
        glossaryGame: MODULE6_GLOSSARY,
      },
      {
        id: "m6-mat2",
        type: "case-study",
        title: "Video: Women's Empowerment and Leadership in Remote Islands, Agriculture and Tourism in Fiji Cultures (FNU documentary)",
        url: "https://www.youtube.com/watch?v=ahj8K9hdQ-k",
        note: "Real video — FNU, 18 minutes; producer Elenoa Cagi, additional footage FRIEND Fiji",
      },
      {
        id: "m6-mat3",
        type: "checklist",
        title: "Fact sheet: barriers and practical inclusion measures",
        note: "Real content — FNU D3.2 Module 6, Learning content, Table 3",
        checklistItems: [
          "Economic and resource barriers → savings groups, cooperatives, microfinance (e.g. SPBD), grants, customary land-use arrangements, inputs and climate finance",
          "Geographical and infrastructure barriers → rural roads, inter-island transport, shipping, market facilities, storage and cold chain",
          "Digital barriers → affordable connectivity, devices, digital literacy, online marketing and electronic payments",
          "Social and cultural barriers → community awareness, gender-responsive engagement, shared household responsibilities, recognition of women's leadership",
          "Educational and capacity barriers → village-based training, mobile extension, entrepreneurship programmes, mentorship",
          "Institutional barriers → more women in cooperatives, agricultural groups, tourism organisations and governance",
          "Safety and accessibility barriers → safe workplaces, protection from harassment and violence, disability-inclusive facilities",
          "Intersectional barriers → multilingual materials, flexible training schedules, childcare support, culturally appropriate programmes",
        ],
      },
      {
        id: "m6-ws1",
        type: "worksheet",
        title: "Worksheet 1 – Women in agriculture & tourism",
        note: "Real, fillable worksheet — FNU D3.2 Module 6, Practical worksheets",
        body: `<p><strong>Scenario.</strong></p><p>A 53-year-old female organic farmer lives in a remote area of Vanua Levu, where she was born and raised. She is married to a 55-year-old fisherman, and together they have three secondary school-aged children. She also carries the primary responsibility of caring for her 78-year-old bedridden mother-in-law.</p><p>Her day begins before dawn, preparing breakfast and school lunches after milking the cows and collecting eggs. By sunrise, she is already tending to her vegetable garden, using water from a nearby creek to irrigate crops such as eggplants, cabbages, okra, long beans and chillies. While watering, she simultaneously weeds, manages pests and monitors crops for signs of disease. Nothing goes to waste: rejected vegetables feed the chickens, while removed grass supplements cattle feed while chicken manure is used as fertiliser and cattle manure as a fuel source. Her farm demonstrates sustainable and integrated farming practices, with Moringa oleifera and other leguminous trees interspersed among the vegetables to improve soil fertility through nitrogen fixation and provide wind protection. About a kilometre upstream is a spectacular waterfall, which she promotes through Facebook and TikTok, attracting locals and tourists interested in both the farm and its natural surroundings. Beyond feeding her family, she supplies cucumbers, cabbages, chillies and long beans fortnightly to the Ramada Hotel in Labasa; sells surplus produce by the roadside, and processes locally grown vegetables and tamarind into pickles and chutneys. She is also part of a women's cooperative in her area that supplies produce to hotels while providing a community of practice for sharing farming knowledge, advice and opportunities.</p><p>However, the current El Niño conditions in Fiji present an additional challenge, particularly for maintaining water availability, crop production and the sustainability of her farming activities.</p>`,
        worksheetFields: [
          "Type of farm",
          "Core stages of agriculture and tourism",
          "Tasks of women in this scenario",
          "Traditional knowledge used",
          "Potential problems anticipated",
          "Reflection — Define the difficulties faced by this farmer, especially as a woman. Are these similar to what women face in your country?",
          "Reflection — What do you see as the strengths of her enterprise?",
          "Reflection — What possible risks do you foresee?",
          "Reflection — Identify some mechanisms she uses to enhance circular economy and reduce pollution in her farm?",
        ],
      },
      {
        id: "m6-ws2",
        type: "worksheet",
        title: "Worksheet 2 – Leadership",
        note: "Real, fillable worksheet — FNU D3.2 Module 6, Practical worksheets",
        body: `<p><strong>Scenario.</strong></p><p>In traditional Fijian village structures, the chief holds authority over clan leaders, who are generally men and collectively make decisions on village matters, including the appointment of the Turaga-ni-koro (village headman). The Turaga-ni-koro oversees the day-to-day implementation of these decisions.</p><p>In a remote village on Taveuni, ‘yaqona' (Piper methysticum) is an important source of income for both individual families and the wider community. A 55-year-old widow lives with her two adult sons, aged 22 and 20, who work as yaqona farmers. The family participates in a mandatory communal yaqona farm, contributing to its cultivation, maintenance, harvesting and preparation for local markets. They also maintain their own yaqona farms to meet household needs, generate income and fulfil cultural and religious obligations. In addition, the sons grow dalo (Colocasia esculenta), yams (Dioscorea spp.), chillies (Capsicum spp.) and bele (Abelmoschus manihot); and fish for household consumption and sale. The family also cultivates aromatic trees and shrubs which are used to infuse coconut oil with natural fragrances. While her sons manage the farming and fishing activities, their mother produces scented coconut oil, ‘sasa’ coconut-leaf brooms, woven mats and other handicrafts made from masi (Broussonetia papyrifera), coconut shells and pandanus (Pandanus caricosus), which she supplies to hotels in Savusavu.</p><p>As the family matriarch, this widow understands the importance and dynamics of village relationships and collective responsibilities. However, she sometimes experiences tensions when village leaders call for additional yaqona-related contributions, placing pressure on her household budget and disrupting the family’s short- and long-term plans. These include saving for her sons’ weddings, repairing and extending their home, and purchasing a horse to assist with farming and household tasks. After discussing the matter with her sons and getting their agreement, she approaches their clan leader to present the family’s financial circumstances and her recommendations. She outlines their household budget, planned expenses and the growing burden of village obligations. While acknowledging the family’s responsibility to contribute to village activities, she advocates for traditional leadership that also recognises and supports the sustainable livelihoods of individual households. The clan leader agrees with her concerns and takes her proposal to the village leaders for consideration.</p>`,
        worksheetFields: [
          "Type of farm",
          "Role of a female leader",
          "Tasks of this woman in agritourism",
          "Traditional knowledge used",
          "Conflict in this setting",
          "Leadership traits seen in this woman",
          "Possible resolutions that you see",
          "Reflection — What is the definition of leadership in this case?",
          "Reflection — How would this lady maintain the balance between her home and village demands?",
          "Reflection — Explain the importance of conflict resolution that she needs to possess for her family’s livelihood and the maintenance of good relationships in the village. She has to be firm:",
          "Reflection — What are your thoughts on the traditional knowledge that she has?",
          "Reflection — What are the possible risks if her proposal(s) are not accepted by the village chief and leaders?",
          "Reflection — What are some ways and means that are available to her if her proposal(s) are not accepted by the village leaders?",
        ],
      },
      {
        id: "m6-ws3",
        type: "worksheet",
        title: "Worksheet 3 – Entrepreneurship",
        note: "Real, fillable worksheet — FNU D3.2 Module 6, Practical worksheets",
        body: `<p><strong>Scenario.</strong></p><p>Along the Natewa Bay is a small village that has been drastically affected by climate change resulting in the village being relocated a number of times. The village mostly experiences fine weather with average temperatures of up to 26-32˚C. Houses at the new site were constructed using pine trees which their forefathers had planted some decades ago. Some of the logged pines were sold for the procurement of other building materials such as roofing irons, nails, water sinks, plumbing materials, concrete blocks, cement, etc.</p><p>As part of the government’s assistance at the new village site, six fish ponds were setup for their livelihoods. Since Fiji is a patriarchal society, the government training from the Ministry of Fisheries and final handover was primarily done to the village leaders – all men. Now, when there is a village function, the village headman as per elders’ approval usually instruct the youths to fish from the ponds as part of the village’s catering. This went on for a few months until there was no more fish and the ponds were left neglected. A few years later, “kuta” (Eleocharis dulcis) brought in and planted by the village women, was seen growing in the same ponds. Women are now using kuta to weave various traditional artifacts such as mats, “salusalu” (garland) and traditional wear apart from contemporary artifacts such as photo frames, cup holders, placemats, wall hangings, gift baskets, etc. that they supply to hotels in Savusavu. The women’s group, under the South Pacific Business Development (SPBD) also send their products to hotels on Viti Levu as kuta does not grow there and kuta is also a known traditional product with cultural significance. Although the demand from the hotels for the artifacts is always high, the group advertises their products via Facebook and Instagram, sometimes getting twice as much from overseas orders.</p><p>These village women also have large-scale pineapple farms apart from fruit trees such as breadfruits, plantains, bananas and vegetables such as bele, rourou, etc. for their everyday consumption. At the village entrance is a gushing fresh water source that runs unceasingly, separate from piped water supply to their individual homes.</p>`,
        worksheetFields: [
          "Women’s entrepreneurial mindset",
          "Opportunities identified",
          "Sources of income available to women in this village",
          "Possible value adding commodities",
          "Innovation identified",
          "Reflection — What aspect(s) of climate resilience do you identify in this entrepreneurial setting? Is it the same in your area?",
          "Reflection — Would you choose to revive the fish ponds? Why?",
          "Reflection — How would you incorporate inclusivity and traditional knowledge for sustainability in this scenario?",
          "Reflection — As the current village headman how would you ensure that the whole village appreciates and collaborate with the women regarding this entrepreneurship?",
          "Reflection — As a tourist, what current products would you be interested in? What would you recommend to the women in this village to further their businesses?",
        ],
      },
      {
        id: "m6-ws4",
        type: "worksheet",
        title: "Worksheet 4 – Barriers and inclusion",
        note: "Real, fillable worksheet — FNU D3.2 Module 6, Practical worksheets",
        body: `<p><strong>Scenario.</strong></p><p>On Kadavu, in southern Fiji, a local woman and member of the traditional landowning clan has established a bure-style accommodation business on five acres of leased customary land. The property features four thatched, solar-powered beachfront bures, gentle rolling hills, a waterfall and a creek flowing to the sea; and she markets her venture through Facebook. It also operates an organic vegetable garden and poultry facilities supplying produce and eggs for guests, promoting a circular economy.</p><p>Visitors can enjoy hiking, waterfall swimming, snorkelling, diving, fishing, lovo preparation and cultural experiences with nearby villagers. The business employs five people from her village and supports a cooperative of women and youth from surrounding communities, including persons with disabilities; who produce jewellery and handicrafts using coconut husk and shell, sea shells, coral, seeds and driftwood.</p><p>Despite its natural appeal and community benefits, the business faces several challenges, including limited financial management training following a FJD5,000 Fiji Development Bank (FDB) grant, unreliable internet connectivity for digital marketing (limits her access to e-commerce) apart from geographical isolation, affecting tourist access and the supply of essential goods. Access requires approximately eight hours by boat from Suva to Vunisea, followed by another three hours to the property. Additionally, Kadavu's exposure to cyclones during the November–April season continually tests the owner's disaster preparedness, risk management and business resilience.</p>`,
        worksheetFields: [
          "Gender-based barriers anticipated",
          "Inclusivity identified",
          "Barriers identified",
          "Trainings required for the owner and villagers",
          "Mechanisms to progressively reduce barriers",
          "Reflection — What would be her cultural and social responsibilities to nearby villages?",
          "Reflection — What pathways for various aspects of her business can be identified for possible collaboration with FNU’s Technical Vocational Education and Training (TVET) programmes that targets Year 10 or Year 11 dropouts?",
          "Reflection — How can she improve her internet connectivity?",
          "Reflection — How can she increase her bookings?",
        ],
      },
      {
        id: "m6-ws5",
        type: "worksheet",
        title: "Worksheet 5 – Women-led cases",
        note: "Real, fillable worksheet — FNU D3.2 Module 6, Practical worksheets",
        body: `<p><strong>Scenario.</strong></p><p>Rise Beyond the Reef is a non-government organisation (NGO) working with rural indigenous women in Fiji through income-generating activities, Indigenous knowledge, organic farming, value-adding and export, handmade products and climate-smart approaches. It illustrates how economic activity can be linked to Indigenous knowledge, environmental responsibility, cultural identity, community resilience, women’s income and market access.</p><p class="material-note">Sources: <a href="https://risebeyondthereef.org/pages/about-our-programs" target="_blank" rel="noopener">https://risebeyondthereef.org/pages/about-our-programs</a>, <a href="https://immago.com/rise-beyond-the-reef/" target="_blank" rel="noopener">https://immago.com/rise-beyond-the-reef/</a></p>`,
        worksheetFields: [
          "Resources supporting the enterprise",
          "Leadership practices for women empowerment",
          "Barriers and challenges identified",
          "Innovative approaches",
          "Reflection — What practices involving women empowerment encourage participation?",
          "Reflection — How are traditional skills and Indigenous knowledge combined with new products or marketing approaches?",
          "Reflection — What are the economic, social, cultural and environmental benefits of the enterprise?",
          "Reflection — Who benefits from the outcomes of the enterprise?",
        ],
      },
      {
        id: "m6-ws6",
        type: "worksheet",
        title: "Worksheet 6 – Inclusive agritourism",
        note: "Real, fillable worksheet — FNU D3.2 Module 6, Practical worksheets",
        body: `<p><strong>Scenario.</strong></p><p>Nestled in the highlands of Naitasiri, this remote community-based ecotourism venture is accessible by road, followed by a river crossing aboard a bilibili (traditional bamboo raft). This initiative relies heavily on digital platform including Facebook for marketing purposes. The accommodation comprises six traditional solar powered bure, constructed using locally sourced Indigenous materials such as native timber, thatching leaves, fern trees, hibiscus bark, vines and bamboo. The facilities incorporate traditional building techniques and natural materials, including woven bamboo walls, scented vines, Indigenous flowering plants and river pebbles, reflecting a strong commitment to environmentally sustainable practices.</p><p>The venture showcases agritourism through traditional iTaukei food systems, locally grown produce and Indigenous knowledge. Visitors experience traditional cuisine, including rourou and prawns stuffed in bamboo and grilled over firewood, freshwater fish and eels, edible ferns with miti, and locally cultivated root crops and fruits grown. Cultural and educational activities include guided treks to the old village site, river swimming, yaqona ceremonies, meke performances, traditional gardening, fishing and food preservation in the nearby village. These experiences also introduce visitors to Indigenous knowledge of seasonal calendars, environmental indicators and traditional approaches to understanding natural disasters.</p><p>A key feature is the women's cooperative, which provides opportunities for women to generate income through handicraft production, traditional weaving and locally made products using voivoi (pandanus leaves), coconut shells, seeds, shells and river pebbles. Physically challenged youth and young women are trained to be part of this production. The cooperative also facilitates authentic women-led cultural experiences, including traditional fishing, freshwater mussel collection and prawn catching. Overall, the venture integrates agriculture and tourism with traditional skills, Indigenous knowledge and community-based entrepreneurship, promoting environmental, social and economic sustainability while highlighting women's leadership in the operation and management of the enterprise.</p>`,
        worksheetFields: [
          "Inclusive agritourism",
          "Women and local food systems",
          "Hosts and decision-makers",
          "Monitoring environmental, social and economic impacts",
          "Reflection — What traditional agricultural products or cultural experiences could be developed into tourism attraction? How is this similar or different to experiences in your country?",
          "Reflection — How could women elsewhere be supported to establish and manage similar enterprises?",
          "Reflection — How can policies and infrastructure assist in the establishment and sustainability of such a venture?",
          "Reflection — What similarities exist between the Naitasiri venture and rural tourism initiatives in your country?",
        ],
      },
      {
        id: "m6-mat-group",
        type: "worksheet",
        title: "Group activity template: a women-led agritourism experience (3-minute pitch)",
        note: "Real, fillable template — FNU D3.2 Module 6, Learning content, Group activity",
        worksheetFields: [
          "Community / location",
          "Product or service",
          "Women's role",
          "Visitor experience",
          "Income source",
          "Main barrier",
          "Inclusion strategy",
          "Digital strategy",
          "Digital promotion",
          "Sustainability",
          "Leadership structure",
          "Community benefit",
          "Pitch — Who are we and what do we offer?",
          "Pitch — Why should visitors care?",
          "Pitch — How are women involved?",
          "Pitch — How does the community benefit?",
        ],
      },
      {
        id: "m6-mat4",
        type: "case-study",
        title: "Fiji field video (AGRI-TOUR capacity building)",
        url: "https://www.youtube.com/watch?v=fAbDTA9P7ik",
        note: "Real video",
      },
      {
        id: "m6-mat5",
        type: "recommended-links",
        title: "Recommended links",
        note: "Real content — FNU D3.2 Module 6 worksheets and Annex B",
        body: `<ul>
<li><a href="https://risebeyondthereef.org/pages/about-our-programs" target="_blank" rel="noopener">Rise Beyond the Reef — programmes</a></li>
<li><a href="https://immago.com/rise-beyond-the-reef/" target="_blank" rel="noopener">Rise Beyond the Reef (Immago)</a></li>
<li><a href="https://www.youtube.com/watch?v=pcUb2NwoyKM" target="_blank" rel="noopener">FNU presentation (AGRI-TOUR capacity building)</a></li>
<li><a href="https://www.agri-tour.eu/" target="_blank" rel="noopener">AGRI-TOUR project website</a> and <a href="https://www.youtube.com/@AgriTourProject" target="_blank" rel="noopener">YouTube channel</a></li>
</ul>`,
      },
    ],
    references: [
      "Fiji National University (FNU), Women's Empowerment and Leadership in Remote Islands, Agriculture and Tourism in Fiji Cultures: AGRI-TOUR D3.2 scripts & annexes, learning content, practical worksheets and proficiency test (2026)",
      "AGRI-TOUR FNU presentation: Women's Empowerment and Leadership in Remote Islands, Agriculture and Tourism in Fiji Cultures",
      "AGRI-TOUR related video/material: FRIEND Fiji (Foundation for Rural Integrated Enterprises & Development)",
      "FNU documentary: Women's Empowerment and Leadership in Remote Islands, Agriculture, and Tourism in Fiji Cultures (producer Elenoa Cagi; project leadership Prof. Jimaima Lako): https://www.youtube.com/watch?v=ahj8K9hdQ-k",
      "Rise Beyond the Reef: https://risebeyondthereef.org/pages/about-our-programs",
    ],
  },
  {
    id: "m7",
    title: "Module 7: Micro agri-tourism in remote islands (USP)",
    owner: "USP",
    intro:
      "Micro-agritourism links small-scale agriculture with visitor experiences such as farm walks, food " +
      "tastings, cooking demonstrations, garden stays, or craft and food workshops. On remote South Pacific " +
      "islands these ventures can create supplementary income and strengthen food and cultural connections, " +
      "while operating within distinctive ecological, logistical and community contexts. This module, based on " +
      "the University of the South Pacific's learning module, treats agritourism as a locally led activity " +
      "rather than a product to impose: customary land and marine tenure, governance, agricultural systems and " +
      "cultural protocols vary by place. Across six units you will build the parts of a Village " +
      "Micro-Agritourism Concept Plan — from cultural impact and experience design to off-grid logistics, " +
      "biosecurity, benefit-sharing and pricing.",
    lessons: [
      {
        id: "m7-l1",
        title: "7.1 Foundations of Pacific Micro-Agritourism",
        content: `<h3>Learning objectives</h3>
<ul>
<li>Explain the core principles of micro-agritourism and distinguish small-scale, village-based agritourism from mass tourism or commercial plantation tourism in the South Pacific.</li>
<li>Evaluate how customary land tenure and Pacific cultural protocols such as Fa'a Samoa, Vanua or communal reciprocity shape ownership, governance and operation of family- or village-run ventures.</li>
<li>Identify ways to integrate visitor experiences into subsistence-plus farming while safeguarding local food sovereignty and creating leadership roles for women and youth.</li>
</ul>

<h3>Why this unit matters</h3>
<p>This unit defines micro-agritourism within small-scale, village-based and subsistence-plus farming systems — the
foundation for every later step of your concept plan.</p>

<h3>Key concepts</h3>
<table>
<thead><tr><th>Term</th><th>Working definition</th></tr></thead>
<tbody>
<tr><td>Micro-enterprise</td><td>A small, locally operated activity, often using existing resources and limited infrastructure.</td></tr>
<tr><td>Agritourism</td><td>Visitor experiences connected to farming, gardens, food production, agricultural knowledge or rural life.</td></tr>
<tr><td>Community-led development</td><td>Local people set priorities, decide what is shared, and influence how benefits and responsibilities are distributed.</td></tr>
<tr><td>Carrying capacity</td><td>The level of visitor activity a place can accommodate without unacceptable harm to community life, ecosystems or operations.</td></tr>
<tr><td>Biosecurity</td><td>Measures that reduce the introduction or spread of pests, diseases, invasive species and other biological threats.</td></tr>
</tbody>
</table>

<h3>What is Pacific micro-agritourism?</h3>
<p>Micro-agritourism is small-scale, low-impact tourism hosted on active family or village farms. Unlike large
coastal resorts or commercial plantations, tourism <strong>supplements farming rather than replacing it</strong>.</p>
<p>USP frames this as a <strong>subsistence-plus model</strong>: households continue to rely on diverse gardens and
agroforestry for nutrition and cultural obligations, while small visitor groups add modest cash income without
displacing staple food production. Because activities use homegrown food, local materials and family labour, the
model aims to retain a high share of visitor spending within the village and reduce leakage to external supply
chains.</p>
<div class="micro-quiz-slot" data-micro-quiz-id="m7-l1-mq1"></div>

<h3>Cultural frameworks and customary land tenure</h3>
<p>Land in the South Pacific is closely connected with identity, ancestry and community survival. A
micro-agritourism venture therefore has to be designed through local governance, not only through an individual
business decision. The USP module highlights customary governance and collective values such as
<em>Fa'a Samoa</em>, <em>Vanua</em> and reciprocity practices such as <em>kerekere</em>.</p>
<p>Micro-agritourism can also create additional spaces for <strong>women and youth</strong> to lead culinary,
handicraft, post-harvest, guiding, digital communication and safety activities.</p>

<h3>Unit assessment: Household &amp; Cultural Impact Brief (1-page memo)</h3>
<p>Select a real or hypothetical family farm on a remote South Pacific island and prepare a one-page proposal showing
how micro-agritourism will supplement, rather than replace, subsistence food production (Worksheet 1).</p>
<ul>
<li>Identify staple crops that will remain protected for household food security.</li>
<li>Explain how the venture aligns with local cultural protocols and customary land rules.</li>
<li>Assign specific operational roles to women and youth.</li>
</ul>
<p><em>Evaluation criteria:</em> subsistence-plus balance 40%; cultural alignment 30%; meaningful inclusion of women
and youth 30%.</p>

<h3>Reflection</h3>
<ul>
<li>Where is the tipping point where visitor activity stops supporting a family farm and begins threatening household food security?</li>
<li>How can a family earn visitor income while honouring collective obligations such as Fa'a Samoa, Vanua or reciprocity practices?</li>
<li>What skills or perspectives do women and youth bring that traditional farm management may overlook?</li>
</ul>

<h3>Key takeaways</h3>
<ul>
<li>Moving from traditional agriculture to value-added tourism experiences without compromising local food security.</li>
<li>Aligning tourism with Pacific cultural frameworks and customary land tenure.</li>
<li>Creating meaningful leadership roles for women and youth in family-run agritourism ventures.</li>
</ul>`,
        video: {
          youtubeId: "nVsq7TijZIk",
          checkpoints: [
            {
              id: "m7-l1-cp1",
              atSeconds: 511,
              question: {
                id: "m7-l1-cp1-q",
                question: "According to the USP presentation, why is agritourism interesting for the agricultural sector?",
                options: [
                  "It lets the sector capture a share of the income generated by tourism",
                  "It fully replaces agriculture",
                  "It removes the need for any regulation",
                  "It has no connection to agriculture",
                ],
                correctIndex: 0,
              },
            },
            {
              id: "m7-l1-cp2",
              atSeconds: 684,
              question: {
                id: "m7-l1-cp2-q",
                question: "What is the typical size of a \"micro\" agritourism farm in the Pacific, according to the presentation?",
                options: [
                  "Usually under five acres (smaller than farms in Australia, New Zealand or the US)",
                  "Over 100 hectares",
                  "Exactly 50 acres",
                  "Size does not matter",
                ],
                correctIndex: 0,
              },
            },
          ],
        },
        aiSummaryPrompt:
          "Write a short summary (100–150 words): explain the subsistence-plus model of Pacific micro-agritourism " +
          "and why customary land tenure and community protocols must shape a family or village venture.",
        microQuizzes: [
          {
            id: "m7-l1-mq1",
            question: "What does the \"subsistence-plus\" model mean in this module?",
            options: [
              "Household food production and cultural obligations stay primary; small visitor groups add modest extra income",
              "Farming is replaced by tourism as the main source of income",
              "All food for visitors is imported so that household crops are not used",
              "A plantation sells its produce for export and adds a resort",
            ],
            correctIndex: 0,
          },
        ],
      },
      {
        id: "m7-l2",
        title: "7.2 Asset Mapping & Experience Design",
        content: `<h3>Learning objectives</h3>
<ul>
<li>Map farm, agroforestry, culinary and artisanal assets, including traditional crop landraces, medicinal plants and value-added products, to identify viable attractions.</li>
<li>Develop a hands-on half-day visitor itinerary that prioritises authenticity and low environmental impact.</li>
<li>Use storytelling and guiding techniques that communicate ancestral ecological knowledge respectfully while maintaining appropriate cultural boundaries.</li>
</ul>

<h3>Why this unit matters</h3>
<p>It shows how everyday farming, agroforestry and culinary practices can be transformed into authentic,
low-impact visitor experiences.</p>

<h3>Inventorying farm and cultural assets</h3>
<p>Remote islands already contain educational and sensory resources that are often invisible in conventional
resort tourism. USP highlights <strong>agrobiodiversity and landraces</strong> such as taro, yam, breadfruit and
banana, as well as layered agroforestry systems.</p>
<p>Value-added activities can include small-batch virgin coconut oil, fermented cocoa, vanilla curing, kava or
'ava preparation and natural-fibre weaving. Culinary heritage can include traditional earth-oven cooking, such as
<em>umu</em> or <em>lovo</em>, and locally harvested foods or medicinal plants.</p>

<h3>Designing authentic, low-impact experiences</h3>
<p>USP proposes a <strong>"5 Senses" rule</strong> for effective half-day itineraries: visitors should be able to
touch, smell, hear, harvest or otherwise participate, and taste where appropriate. The purpose is to move beyond
passive sightseeing toward meaningful learning.</p>
<div class="micro-quiz-slot" data-micro-quiz-id="m7-l2-mq1"></div>
<p>Guides act as cultural bridges, but interpretation requires boundaries. Family homes, sacred sites and
restricted medicinal knowledge may need to remain <em>tapu/tabu</em> or otherwise off-limits.
<strong>Authenticity depends on consent and appropriate limits, not on revealing everything to visitors.</strong></p>

<h3>Unit assessment: Visual Asset Map &amp; 3-Hour Visitor Itinerary</h3>
<p>Create an annotated sketch map of a farm or village plot together with a timed three-hour visitor itinerary
(Worksheet 2).</p>
<ul>
<li>Map at least five local resources and mark restricted tapu/tabu zones.</li>
<li>Prepare a three-hour schedule using the 5 Senses rule.</li>
<li>Identify the ecological or cultural stories to be shared at each stage.</li>
</ul>
<p><em>Evaluation criteria:</em> local asset identification 35%; authenticity and pacing of the itinerary 40%;
cultural boundary protection 25%.</p>

<h3>Reflection</h3>
<ul>
<li>Which ordinary farming, cooking or craft task in your community might fascinate a visitor?</li>
<li>How do you decide what traditional ecological or medicinal knowledge can be shared and what must remain private?</li>
<li>How does an itinerary change when guests participate alongside farmers instead of watching a staged demonstration?</li>
</ul>

<h3>Key takeaways</h3>
<ul>
<li>Inventorying local assets: traditional landraces, layered agroforestry, medicinal plants and artisanal processing.</li>
<li>Designing hands-on farm-to-table, earth-oven and ethnobotanical activities.</li>
<li>Using storytelling and cultural interpretation while protecting private or sacred knowledge.</li>
</ul>`,
        aiSummaryPrompt:
          "Write a short summary (100–150 words): name three kinds of local assets a remote island farm could offer " +
          "visitors, explain the \"5 Senses\" rule, and say how you would protect tapu/tabu places or knowledge.",
        microQuizzes: [
          {
            id: "m7-l2-mq1",
            question: "What is the purpose of USP's \"5 Senses\" rule for a half-day itinerary?",
            options: [
              "To turn a visit into a participatory, multisensory learning experience",
              "To maximise the number of visitors per day",
              "To show visitors every private and sacred area",
              "To replace local storytelling with entertainment",
            ],
            correctIndex: 0,
          },
        ],
      },
      {
        id: "m7-l3",
        title: "7.3 Managing Remote Island Logistics & Infrastructure",
        content: `<h3>Learning objectives</h3>
<ul>
<li>Select low-footprint infrastructure solutions such as rainwater catchment, solar energy and composting sanitation without straining village utilities.</li>
<li>Create contingency schedules and booking policies for irregular flights, ferry delays and seasonal weather disruptions.</li>
<li>Implement basic food safety, sanitation and emergency response plans for remote locations with limited medical access.</li>
</ul>

<h3>Why this unit matters</h3>
<p>It addresses how to overcome geographic isolation, supply-chain gaps and limited infrastructure on outer or
remote islands.</p>

<h3>Off-grid hospitality solutions</h3>
<p>Remote islands may lack reliable electricity, piped water or municipal waste collection. Visitor facilities
therefore need to be <strong>self-contained, simple and locally repairable</strong>.</p>
<p>The USP module proposes dedicated rainwater catchment for guests, simple handwashing systems and dry-composting
toilets to protect freshwater lenses and reefs. Small solar systems can provide basic lighting and phone charging,
while traditional shelters such as <em>fale</em> or <em>bure</em> can reduce dependence on air conditioning.</p>
<div class="micro-quiz-slot" data-micro-quiz-id="m7-l3-mq1"></div>

<h3>Transport bottlenecks and remote safety</h3>
<p>Inter-island ferries and small aircraft can be delayed by weather or mechanical issues. Operators therefore need
flexible cancellation and rescheduling policies and basic contingency supplies for unexpected stays.</p>
<p>Where clinics are distant, <strong>prevention is critical</strong>. Safe drinking water, covered food
preparation, an appropriate farm or marine first-aid kit and a clear emergency communication and evacuation plan
are central operating requirements.</p>

<h3>Unit assessment: Off-Grid Site Plan &amp; Contingency SOP</h3>
<p>Produce a practical site infrastructure diagram and a one-page Standard Operating Procedure (SOP) for remote
safety and travel disruptions (Worksheet 3).</p>
<ul>
<li>Show low-footprint solutions for drinking water, handwashing, sanitation and natural shelter.</li>
<li>Write a protocol for a 48-hour ferry/flight delay.</li>
<li>Write a protocol for a minor injury or heat-exhaustion incident when a clinic is distant.</li>
</ul>
<p><em>Evaluation criteria:</em> feasibility of off-grid water/waste solutions 40%; practicality of weather-delay
planning 30%; completeness of food-safety/first-aid measures 30%.</p>

<h3>Reflection</h3>
<ul>
<li>Which modern visitor comforts may create more long-term problems than benefits on a remote island?</li>
<li>How can a weather or ferry delay be handled safely and hospitably?</li>
<li>What is the biggest infrastructure weakness if supply boats do not arrive for two weeks?</li>
</ul>

<h3>Key takeaways</h3>
<ul>
<li>Off-grid hospitality solutions.</li>
<li>Transport bottlenecks and weather-related scheduling.</li>
<li>Food safety, sanitation, first aid and emergency preparedness.</li>
</ul>`,
        aiSummaryPrompt:
          "Write a short summary (100–150 words): describe two low-footprint infrastructure solutions for a remote " +
          "island visitor site and explain how an operator should handle a 48-hour ferry or flight delay.",
        microQuizzes: [
          {
            id: "m7-l3-mq1",
            question: "Which set of facilities best matches the low-footprint approach recommended for remote island sites?",
            options: [
              "Rainwater catchment, simple handwashing, dry-composting toilets and small solar systems",
              "Diesel-powered air conditioning running all day",
              "Imported bottled water as the only drinking-water plan",
              "A large paved visitor centre built before demand is tested",
            ],
            correctIndex: 0,
          },
        ],
      },
      {
        id: "m7-l4",
        title: "7.4 Climate Resilience, Biosecurity & Regenerative Practices",
        content: `<h3>Learning objectives</h3>
<ul>
<li>Translate local climate-adaptation practices into engaging educational content for eco-conscious visitors.</li>
<li>Design practical visitor biosecurity protocols to reduce movement of invasive weeds, pests and plant diseases between islands.</li>
<li>Determine seasonal visitor limits and resource thresholds to prevent water depletion, soil compaction and ecosystem degradation.</li>
</ul>

<h3>Why this unit matters</h3>
<p>It ensures that agritourism strengthens rather than strains fragile island ecosystems.</p>

<h3>Climate-smart agriculture as an educational feature</h3>
<p>USP positions Pacific farmers as living examples of adaptation to climate variability. Demonstrations can
include deep-rooted staple crops, windbreaks, contour planting and traditional food-preservation practices that
improve resilience after storms or drought.</p>
<p>The educational aim is not to stage a sustainability story, but to help visitors understand
<strong>real practices</strong> that protect production, soil, water and household food security.</p>

<h3>Strict island biosecurity</h3>
<p>Isolated island ecosystems are highly sensitive to imported pests and diseases. Visitor movement can carry soil,
weed seeds or pathogens between locations, so biosecurity is a practical tourism-management issue as well as an
agricultural one. USP proposes a <strong>"Clean Boots, Clean Gear"</strong> checkpoint using brushes and
sanitising footbaths.</p>
<div class="micro-quiz-slot" data-micro-quiz-id="m7-l4-mq1"></div>

<h3>Carrying capacity and seasonal limits</h3>
<p><strong>Carrying capacity</strong> is the level of visitor activity a place can accommodate without unacceptable
harm to community life, ecosystems or operations. USP links it to small group sizes, selected tour days, trail
conditions and household water availability — particularly during dry periods.</p>

<h3>Unit assessment: Arrival Biosecurity Station Design &amp; Seasonal Capacity Plan</h3>
<p>Design a physical biosecurity checkpoint and establish wet- and dry-season visitor limits (Worksheet 4).</p>
<ul>
<li>Prepare a low-cost boot-cleaning/sanitising protocol and a 60-second visitor explanation.</li>
<li>Set maximum weekly visitor numbers for wet and dry seasons with a resource-based justification.</li>
<li>Identify two climate-resilient farming features to include in the visitor experience.</li>
</ul>
<p><em>Evaluation criteria:</em> biosecurity controls 40%; realistic seasonal water/land limits 35%;
climate-resilient storytelling 25%.</p>

<h3>Reflection</h3>
<ul>
<li>Why may hosts hesitate to enforce biosecurity rules with paying guests?</li>
<li>How can explaining climate-resilient farming affect local youth perceptions of ancestral knowledge?</li>
<li>What warning signs indicate that tours should pause because carrying capacity has been reached?</li>
</ul>

<h3>Key takeaways</h3>
<ul>
<li>Climate-smart agriculture as a visitor-learning feature.</li>
<li>Strict island biosecurity.</li>
<li>Carrying capacity and seasonal resource limits.</li>
</ul>`,
        aiSummaryPrompt:
          "Write a short summary (100–150 words): explain why biosecurity matters for visitors on remote islands, " +
          "describe a simple farm-entry checkpoint, and say how carrying capacity should change between wet and dry seasons.",
        microQuizzes: [
          {
            id: "m7-l4-mq1",
            question: "What is the main purpose of a \"Clean Boots, Clean Gear\" checkpoint at the farm entrance?",
            options: [
              "To reduce the risk of visitors moving soil, weed seeds, pests or pathogens between locations",
              "To collect an entrance fee",
              "To keep local residents out of the farm",
              "To make the tour look more professional in photos",
            ],
            correctIndex: 0,
          },
        ],
      },
      {
        id: "m7-l5",
        title: "7.5 Village Governance, Benefit-Sharing & Partnerships",
        content: `<h3>Learning objectives</h3>
<ul>
<li>Outline a consultation process for village approval and access to communal land or resources.</li>
<li>Design a transparent revenue-distribution model that fairly compensates growers, guides and artisans and can contribute to community priorities.</li>
<li>Identify partnership opportunities with inbound operators, eco-resorts, yachting networks and agricultural support programmes.</li>
</ul>

<h3>Why this unit matters</h3>
<p>It shows how to structure enterprises that respect community hierarchy and distribute economic gains fairly.</p>

<h3>Securing community buy-in</h3>
<p>Operating without village approval can create social friction and jeopardise the venture. Consultation should
occur <strong>early</strong> with relevant village councils and extended families.</p>
<p>The concept should clarify visitor routes, dress expectations, quiet hours, access to shared areas and
environmental rules. This turns community consent into an <strong>operating principle</strong> rather than a
late-stage formality.</p>

<h3>Equitable benefit-sharing and value chains</h3>
<p>Even a family-run tour relies on shared roads, reefs, knowledge and goodwill. Benefits can be spread by
purchasing crafts, produce, transport or other services from neighbouring households and by contributing an agreed
share to community priorities where locally appropriate — for example through a Village Development Fund.</p>
<div class="micro-quiz-slot" data-micro-quiz-id="m7-l5-mq1"></div>
<p>Remote farms may also partner with inbound operators, boutique eco-lodges, cruising-yacht networks and
agricultural extension services. Partnerships should support the local venture rather than remove control over
pricing, cultural boundaries or visitor capacity.</p>

<h3>Unit assessment: Community Governance Charter &amp; Revenue-Sharing Model</h3>
<p>Draft a mock agreement for presentation to a village council and design a transparent financial distribution
chart (Worksheet 5).</p>
<ul>
<li>Write rules for visitor behaviour, access, quiet hours and environmental stewardship.</li>
<li>Create a sample revenue breakdown covering family labour, neighbouring suppliers, maintenance and community benefit.</li>
<li>Draft a short partner pitch to an inbound operator or eco-lodge.</li>
</ul>
<p><em>Evaluation criteria:</em> respect for community decision-making 35%; fairness and transparency of
benefit-sharing 40%; professionalism of the partner pitch 25%.</p>

<h3>Reflection</h3>
<ul>
<li>What commonly causes jealousy or misunderstanding when one household starts a tourism business?</li>
<li>Why can indirect benefits through local purchasing be important for village harmony?</li>
<li>What red lines should a small island operator establish before partnering with an off-island company?</li>
</ul>

<h3>Key takeaways</h3>
<ul>
<li>Community approval and communal resource access.</li>
<li>Equitable benefit-sharing among households and service providers.</li>
<li>Strategic value-chain partnerships.</li>
</ul>`,
        aiSummaryPrompt:
          "Write a short summary (100–150 words): explain why village approval should come first and propose a fair " +
          "way to share income from a family-run tour with neighbours and the wider community.",
        microQuizzes: [
          {
            id: "m7-l5-mq1",
            question: "Which approach best reflects equitable benefit-sharing for a family-run tour?",
            options: [
              "Buying produce, crafts and services from neighbours and contributing an agreed share to community priorities",
              "Keeping all ticket revenue with one household",
              "Using shared village resources without consultation",
              "Outsourcing all services to an overseas company",
            ],
            correctIndex: 0,
          },
        ],
      },
      {
        id: "m7-l6",
        title: "7.6 Micro-Enterprise Operations & Digital Marketing",
        content: `<h3>Learning objectives</h3>
<ul>
<li>Calculate a break-even per-guest price using direct labour, local and imported inputs, maintenance and seasonal visitor fluctuations.</li>
<li>Develop a realistic low-bandwidth marketing and booking workflow using simple digital channels and word-of-mouth referrals.</li>
<li>Design a simple visitor-feedback mechanism and adapt offerings to seasonality and market trends without undermining farm routines.</li>
</ul>

<h3>Why this unit matters</h3>
<p>It provides practical business skills tailored to low-connectivity, small-scale operators.</p>

<h3>Realistic pricing and cash flow</h3>
<p>USP warns against pricing experiences as if backyard fruit, family labour or equipment use were free. A
sustainable price should include direct and hidden costs such as transport fuel, imported pantry items, cleaning
supplies, equipment wear and the <strong>opportunity cost of the farmer's time</strong> — the value of normal
production that the tour takes time away from.</p>
<div class="micro-quiz-slot" data-micro-quiz-id="m7-l6-mq1"></div>
<p>Seasonality also matters. Part of peak-season income may need to be reserved for maintenance and for quiet or
cyclone-season months when visitor arrivals fall.</p>

<h3>Low-bandwidth marketing and continuous improvement</h3>
<p>A complex website is not essential for every remote operator. USP proposes practical channels such as
tourism-board listings, simple social-media pages and <strong>WhatsApp</strong> for direct booking confirmations,
supported by word-of-mouth referrals.</p>
<p>A simple three-question comment card or verbal check-in can create a feedback loop. Visitor feedback should be
interpreted alongside seasonal harvest calendars and family routines, so that adaptation strengthens the
enterprise without distorting agricultural priorities.</p>

<h3>Unit assessment: Break-Even Pricing Sheet &amp; Low-Bandwidth Booking Kit</h3>
<p>Calculate a financially sustainable tour price and build a ready-to-use mobile communication and feedback kit
(Worksheet 6).</p>
<ul>
<li>Itemise fixed costs, per-guest variable costs and labour opportunity cost; calculate break-even guest numbers and a final ticket price.</li>
<li>Draft WhatsApp/SMS templates for booking confirmation and deposit/weather policies.</li>
<li>Create a three-question visitor-feedback card.</li>
</ul>
<p><em>Evaluation criteria:</em> accuracy of cost calculations 45%; clarity and practicality of booking messages 30%;
usefulness of the feedback tool 25%.</p>

<h3>Reflection</h3>
<ul>
<li>Why do small-scale farmers often underprice their time and traditional knowledge?</li>
<li>How can low-bandwidth booking tools protect an operator from overbooking and burnout?</li>
<li>How should an operator respond when visitor feedback conflicts with crop cycles or family routines?</li>
</ul>

<h3>Key takeaways</h3>
<ul>
<li>Pricing, true costs and seasonal cash flow.</li>
<li>Low-bandwidth marketing and booking.</li>
<li>Visitor feedback and continuous improvement.</li>
</ul>`,
        aiSummaryPrompt:
          "Write a short summary (100–150 words): list the costs that a fair tour price must cover (including the " +
          "farmer's time) and describe a simple low-bandwidth way to take bookings and collect feedback.",
        microQuizzes: [
          {
            id: "m7-l6-mq1",
            question: "Why should labour opportunity cost be included when pricing a tour?",
            options: [
              "Farmer time has economic value because the tour takes time away from normal production",
              "It makes prices identical across all islands",
              "It removes the need to calculate transport costs",
              "It guarantees a profit regardless of visitor numbers",
            ],
            correctIndex: 0,
          },
        ],
      },
      {
        id: "m7-l7",
        title: "7.7 Capstone, module summary and proficiency test",
        content: `<h3>Capstone: Village Micro-Agritourism Concept Plan</h3>
<p>Combine the six unit outputs (Worksheets 1–6) into one <strong>10-page portfolio</strong> and present it in a
<strong>10-minute simulated pitch</strong> to peers acting as a village council and a regional tourism board. Use
the capstone checklist in the supplementary materials.</p>
<table>
<thead><tr><th>Score</th><th>Band</th><th>Meaning</th></tr></thead>
<tbody>
<tr><td>85–100</td><td>Mastery</td><td>Ready for real-world pilot implementation; culturally grounded, ecologically safe and financially realistic.</td></tr>
<tr><td>65–84</td><td>Proficient</td><td>Solid foundational plan; minor adjustments needed in financial buffers, biosecurity enforcement or community-benefit details before launch.</td></tr>
<tr><td>Below 65</td><td>Emerging</td><td>Revision required to address risks to household food security, infrastructure bottlenecks or underpriced labour.</td></tr>
</tbody>
</table>
<p>Cultural, safety, biosecurity and financial assumptions in the examples are educational templates: validate them
locally before any real-world use.</p>

<h3>Module summary</h3>
<ul>
<li><strong>Foundations:</strong> micro-agritourism supplements, rather than replaces, subsistence-plus farming and is shaped by customary land tenure and community protocols.</li>
<li><strong>Experience design:</strong> map local assets, use the 5 Senses rule and protect tapu/tabu places and knowledge.</li>
<li><strong>Logistics:</strong> off-grid, locally repairable facilities, contingency plans for transport delays, prevention-first safety.</li>
<li><strong>Resilience:</strong> climate-smart farming as visitor learning, strict biosecurity, seasonal carrying capacity.</li>
<li><strong>Governance:</strong> early village approval, transparent benefit-sharing and partnerships that keep local control.</li>
<li><strong>Operations:</strong> prices that cover true costs including the farmer's time, low-bandwidth booking and simple feedback.</li>
</ul>
<p><strong>Key takeaway:</strong> micro-agritourism can connect agriculture, hospitality and tourism on a small
scale, but success is not simply about attracting visitors. It depends on local choice, fair compensation, cultural
consent, safe operations, ecological care and a realistic fit with island conditions.</p>

<h3>Proficiency test</h3>
<p>The test has 10 multiple-choice questions with one correct answer each. Pass mark: 7 out of 10.</p>`,
        quiz: {
          questions: [
            {
              id: "m7-q1",
              question: "Which description best matches micro-agritourism in the USP module?",
              options: [
                "A large resort that rents farmland for recreation",
                "Small-scale, low-impact visitor experiences hosted on active family or village farms",
                "Export agriculture with no visitor component",
                "Commercial plantation tourism designed to replace subsistence farming",
              ],
              correctIndex: 1,
            },
            {
              id: "m7-q2",
              question: "Why is customary governance important when designing a Pacific micro-agritourism venture?",
              options: [
                "It removes the need for any business planning",
                "It determines airline schedules",
                "Land, resources and cultural obligations are connected with collective identity and decision-making",
                "It guarantees that every visitor activity is acceptable",
              ],
              correctIndex: 2,
            },
            {
              id: "m7-q3",
              question: "What is the main purpose of the USP module's \"5 Senses\" rule?",
              options: [
                "To maximise visitor numbers",
                "To turn a visit into a participatory, multisensory learning experience",
                "To replace local storytelling with entertainment",
                "To encourage visitors to enter all private areas",
              ],
              correctIndex: 1,
            },
            {
              id: "m7-q4",
              question: "Which option best reflects low-footprint infrastructure for a remote island visitor site?",
              options: [
                "Air conditioning powered continuously by diesel generators",
                "Imported bottled water as the only drinking-water plan",
                "Rainwater catchment, simple handwashing, composting sanitation and small solar systems",
                "Large paved visitor centres before any demand is tested",
              ],
              correctIndex: 2,
            },
            {
              id: "m7-q5",
              question: "What is the purpose of a farm-entry biosecurity checkpoint?",
              options: [
                "To collect tourism taxes",
                "To reduce the risk of visitors moving soil, weed seeds, pests or pathogens between locations",
                "To prevent local residents from entering the farm",
                "To increase the price of the tour",
              ],
              correctIndex: 1,
            },
            {
              id: "m7-q6",
              question: "In this module, carrying capacity is mainly used to decide:",
              options: [
                "How many rooms a city hotel should build",
                "How much imported food a farm should buy",
                "A level of visitor activity that does not cause unacceptable harm to community life, ecosystems or operations",
                "How many social-media followers an operator should have",
              ],
              correctIndex: 2,
            },
            {
              id: "m7-q7",
              question: "Which approach best reflects equitable benefit-sharing?",
              options: [
                "Keeping all ticket revenue with one household regardless of shared resources",
                "Using shared village resources without consultation",
                "Transparently compensating contributors and spreading benefits through local suppliers and agreed community priorities",
                "Outsourcing all services to an overseas company",
              ],
              correctIndex: 2,
            },
            {
              id: "m7-q8",
              question: "Why should labour opportunity cost be included when pricing a tour?",
              options: [
                "Farmer time has an economic value because tourism can take time away from normal production",
                "It is required to make prices identical across all islands",
                "It removes the need to calculate transport costs",
                "It guarantees a profit regardless of visitor numbers",
              ],
              correctIndex: 0,
            },
            {
              id: "m7-q9",
              question: "Which is the most suitable low-bandwidth booking approach described by USP?",
              options: [
                "A complex real-time booking platform as the minimum requirement",
                "WhatsApp/direct messaging, simple social-media presence, tourism-board listings and word of mouth",
                "Only international travel agents",
                "No written booking confirmation",
              ],
              correctIndex: 1,
            },
            {
              id: "m7-q10",
              question: "What is the final capstone task for the module?",
              options: [
                "A 100-page research thesis",
                "A short tourist advertisement only",
                "A 10-page Village Micro-Agritourism Concept Plan plus a 10-minute simulated pitch",
                "A laboratory biosecurity experiment",
              ],
              correctIndex: 2,
            },
          ],
        },
      },
    ],
    supplementaryMaterials: [
      {
        id: "m7-mat1",
        type: "fact-sheet",
        title: "Glossary of Pacific micro-agritourism",
        note: "Real content — USP Module 7 package (revised edition), Glossary",
        body:
          "<dl>" +
          MODULE7_GLOSSARY.map(({ term, definition }) => `<dt>${term}</dt><dd>${definition}</dd>`).join("") +
          "</dl>",
        glossaryGame: MODULE7_GLOSSARY,
      },
      worksheetMaterialM7("m7-mat2", "Worksheet 1 – Household & Cultural Impact Brief", [
        "Farm/village context",
        "Staple crops to protect for household food security",
        "Proposed visitor activity",
        "How the activity supplements rather than replaces farming",
        "Relevant cultural/customary protocol",
        "Roles for women",
        "Roles for youth",
        "Reflection — where is the tipping point where visitor activity begins threatening household food security?",
        "Reflection — how can the family earn visitor income while honouring collective obligations?",
      ]),
      worksheetMaterialM7("m7-mat3", "Worksheet 2 – Visual Asset Map & 3-Hour Visitor Itinerary", [
        "Traditional crops/landraces — visitor learning potential",
        "Agroforestry/medicinal plants — visitor learning potential",
        "Processing/value-added products — visitor learning potential",
        "Culinary heritage — visitor learning potential",
        "Restricted/tapu areas",
        "3-hour itinerary outline (using the 5 Senses rule)",
        "Reflection — how do you decide what knowledge can be shared and what must remain private?",
      ]),
      worksheetMaterialM7("m7-mat4", "Worksheet 3 – Off-Grid Site Plan & Contingency SOP", [
        "Drinking water — proposed low-footprint solution",
        "Handwashing — proposed low-footprint solution",
        "Sanitation — proposed low-footprint solution",
        "Energy/charging — proposed low-footprint solution",
        "Natural shelter — proposed low-footprint solution",
        "48-hour transport delay SOP",
        "Minor injury/heat incident SOP",
        "Reflection — what is the biggest infrastructure weakness if supply boats do not arrive for two weeks?",
      ]),
      worksheetMaterialM7("m7-mat5", "Worksheet 4 – Arrival Biosecurity Station & Seasonal Capacity Plan", [
        "Boot/gear cleaning materials",
        "60-second visitor explanation",
        "Wet-season weekly visitor limit",
        "Dry-season weekly visitor limit",
        "Water/trail justification",
        "Climate-resilient feature 1",
        "Climate-resilient feature 2",
        "Reflection — what warning signs show that carrying capacity has been reached?",
      ]),
      worksheetMaterialM7("m7-mat6", "Worksheet 5 – Community Governance Charter & Revenue-Sharing Model", [
        "Village/family approval route",
        "Visitor dress/access rules",
        "Quiet hours/cultural rules",
        "Environmental stewardship rules",
        "Family labour share",
        "Neighbouring suppliers share",
        "Maintenance/community-benefit share",
        "Partner pitch target",
        "Reflection — what red lines should you set before partnering with an off-island company?",
      ]),
      worksheetMaterialM7("m7-mat7", "Worksheet 6 – Break-Even Pricing Sheet & Low-Bandwidth Booking Kit", [
        "Fixed costs",
        "Variable cost per guest",
        "Labour opportunity cost",
        "Break-even guest count",
        "Final ticket price",
        "Booking confirmation message (WhatsApp/SMS)",
        "Deposit/weather policy message",
        "3-question feedback card",
        "Reflection — how should you respond when visitor feedback conflicts with crop cycles or family routines?",
      ]),
      {
        id: "m7-mat8",
        type: "checklist",
        title: "Capstone checklist – Village Micro-Agritourism Concept Plan",
        note: "Real content — USP Module 7 package (revised edition), Capstone worksheet",
        checklistItems: [
          "1. Household & cultural impact (Worksheet 1) complete",
          "2. Asset map & visitor itinerary (Worksheet 2) complete",
          "3. Off-grid site plan & contingency SOP (Worksheet 3) complete",
          "4. Biosecurity & seasonal capacity plan (Worksheet 4) complete",
          "5. Governance & benefit-sharing model (Worksheet 5) complete",
          "6. Pricing, booking & feedback kit (Worksheet 6) complete",
          "Portfolio compiled into a coherent 10-page plan",
          "10-minute pitch prepared for a village council and regional tourism board",
          "Cultural, safety, biosecurity and financial assumptions validated locally",
        ],
      },
      {
        id: "m7-mat9",
        type: "recommended-links",
        title: "Suggested reading",
        note: "Real content — USP Module 7 package (revised edition), Suggested Reading Materials",
        body: `<ul>
<li>Bibi, P., Goater, T., &amp; Addinsall, C. (2020). <a href="https://pacificfarmers.com/wp-content/uploads/2022/07/PARDI2-Agritourism-ExperiencesHighResWEB-18Aug2020.pdf" target="_blank" rel="noopener">Agritourism experiences: A situational analysis</a>. PARDI 2; Pacific Island Farmers Organisation Network.</li>
<li>Pratt, S., Magbalot-Fernandez, A., &amp; Ohe, Y. (2022). <a href="https://doi.org/10.1002/jtr.2525" target="_blank" rel="noopener">Motivations and constraints of developing agritourism under the challenges of climate change: The case of Samoa</a>. International Journal of Tourism Research, 24(4), 610–622.</li>
<li>UN Tourism (2025). <a href="https://www.fao.org/mountain-partnership/news/newsroom/news-detail/un-tourism-and-fao-mountain-partnership-launch-sustainable-gastronomy-tourism-project-in-pacific-sids/en" target="_blank" rel="noopener">UN Tourism and FAO Mountain Partnership launch sustainable gastronomy tourism project in Pacific SIDS</a>.</li>
</ul>`,
      },
      {
        id: "m7-mat10",
        type: "interview-video",
        title: "Interview: Espiritu Santo Resort (Vanuatu)",
        url: "https://www.youtube.com/watch?v=cgM8T80SqSA",
        note: "Real video",
      },
      {
        id: "m7-mat11",
        type: "interview-video",
        title: "Interview: Beachfront Resort (Vanuatu)",
        url: "https://www.youtube.com/watch?v=sNTv6NraLYU",
        note: "Real video, no transcript",
      },
      {
        id: "m7-mat12",
        type: "interview-video",
        title: "Interview: Smugglers Resort (Vanuatu)",
        url: "https://www.youtube.com/watch?v=ijIRRKmNgms",
        note: "Real video, no transcript",
      },
    ],
    references: [
      "The University of the South Pacific (USP), Module 7: Micro-Agritourism on Remote South Pacific Islands — D3.2 package, USP revised edition (scripts and annexes, learning content, worksheets, glossary, proficiency test)",
      "USP, Learning Module: Micro-Agritourism on Remote South Pacific Islands (partner-submitted source document)",
      "USP presentation video: https://www.youtube.com/watch?v=nVsq7TijZIk",
      "Bibi, P., Goater, T., & Addinsall, C. (2020). Agritourism experiences: A situational analysis. Pacific Agribusiness Research in Development Initiative 2; Pacific Island Farmers Organisation Network. https://pacificfarmers.com/wp-content/uploads/2022/07/PARDI2-Agritourism-ExperiencesHighResWEB-18Aug2020.pdf",
      "Pratt, S., Magbalot-Fernandez, A., & Ohe, Y. (2022). Motivations and constraints of developing agritourism under the challenges of climate change: The case of Samoa. International Journal of Tourism Research, 24(4), 610–622. https://doi.org/10.1002/jtr.2525",
      "UN Tourism (2025, May 23). UN Tourism and FAO Mountain Partnership launch sustainable gastronomy tourism project in Pacific SIDS. FAO. https://www.fao.org/mountain-partnership/news/newsroom/news-detail/un-tourism-and-fao-mountain-partnership-launch-sustainable-gastronomy-tourism-project-in-pacific-sids/en",
    ],
  },
  {
    id: "m8",
    title: "Module 8: Environmental rights in remote Pacific islands (NUV)",
    owner: "NUV",
    intro:
      "Environmental rights in remote Pacific Island Countries (PICs) and territories are closely linked to " +
      "sustainable agriculture, tourism development, cultural preservation, Indigenous knowledge systems and " +
      "climate resilience. Sea-level rise, biodiversity loss, natural hazards and pressure on natural resources " +
      "call for informed communities that can take part in environmental governance and advocate for " +
      "environmental justice. This module gives you a practical understanding of environmental rights and their " +
      "connection to sustainable development, through six units: environmental challenges; Indigenous knowledge " +
      "and customary resource governance; legal and policy frameworks; public participation and environmental " +
      "justice; climate change, adaptation and resilience; and Pacific case studies and good practices.",
    lessons: [
      {
        id: "m8-l1",
        title: "8.1 Environmental challenges in remote Pacific islands",
        content: `<h3>Learning objectives</h3>
<p>By the end of this unit, you will be able to:</p>
<ul>
<li>identify major environmental challenges in the Pacific islands;</li>
<li>explain how these challenges can be addressed;</li>
<li>identify local circumstances that increase vulnerability;</li>
<li>identify locally based solutions to these challenges.</li>
</ul>

<h3>Why this topic matters</h3>
<p>Environmental challenges directly threaten daily survival, economies, cultural identity and even the physical
existence of low-lying nations and coastal communities — although the region contributes only a tiny fraction of global
greenhouse gas emissions.</p>
<p>This unit looks at five key challenges:</p>
<ol>
<li>sea level rise;</li>
<li>climate change;</li>
<li>food security and biodiversity loss;</li>
<li>waste management and pollution;</li>
<li>physical and human factors.</li>
</ol>

<h3>Sea level rise: why islands are affected differently</h3>
<p>Most Pacific communities, towns, cities and infrastructure are located along the coast. Global warming raises sea
level in two ways: warmer ocean water expands (<strong>thermal expansion</strong>) and glaciers melt.</p>
<p>Some islands are more exposed than others:</p>
<ul>
<li><strong>Type of island</strong> — the atolls of Tuvalu and Kiribati are more affected than high volcanic islands such as Viti Levu in Fiji.</li>
<li><strong>Side of the island</strong> — Sigatoka in western Viti Levu may be more affected than other parts of the island because it is exposed to fresh south and south-easterly winds. The eastern side of Efate in Vanuatu may be more affected than the western side.</li>
<li><strong>Tectonic activity</strong> — land can also move. After the major earthquake of November 1999 near Pentecost and Ambrym in Vanuatu, parts of north and east Ambrym were raised compared with the west.</li>
</ul>

<h3>Sea level rise: short-term changes and impacts</h3>
<p>Sea level also rises for shorter periods: when cyclones pass during high tide, during king tides, and in the windy
season from May to October, when south-easterly winds are strong across most of the Pacific islands.</p>
<p>It changes with <strong>El Niño and La Niña</strong> too. During El Niño, warm water moves towards the central and
eastern equatorial Pacific and sea level falls in the west. During La Niña, warm water builds up in the west and sea
level is higher in countries such as Vanuatu, Fiji, Tonga and Solomon Islands.</p>
<p>The main impacts are:</p>
<ul>
<li>coastal erosion and damage to coastal infrastructure;</li>
<li>contaminated underground fresh water;</li>
<li>destruction of cultural and historical sites, and loss of identity;</li>
<li>less land for coastal forestry and agriculture, and fewer marine resources;</li>
<li>migration away from the coast, which can lead to land conflict between communities.</li>
</ul>

<div class="micro-quiz-slot" data-micro-quiz-id="m8-l1-mq1"></div>

<h3>Climate change</h3>
<p>Global warming triggers extreme weather and climate events across the Pacific islands. Severe tropical cyclones
(categories 3, 4 and 5) are making up a growing share of all cyclones. In March 2023 Port Vila, the capital of Vanuatu,
was hit by severe tropical cyclones Judy and Kevin only two days apart.</p>
<p><strong>El Niño events</strong> also bring widespread environmental challenges. The most severe since most Pacific
islands became independent were those of 1982–1983, 1997–1998 and 2015–2016; another began in 2026.</p>
<p>The 2015–2016 event shows how hazards combine. In March 2015, severe tropical cyclone Pam caused a national state of
disaster in Vanuatu. In February 2016, severe tropical cyclone Winston did the same in Fiji. Both are among the most
severe cyclones recorded in the Southwest Pacific, and recovery from both was slowed by drought linked to El Niño.</p>
<p>Rising land and ocean temperatures add further pressure, for example on the way buildings and infrastructure have to
be designed.</p>

<h3>Food security and biodiversity loss</h3>
<p>Rising temperatures, cyclones, drought and extreme rainfall reduce both food security and biodiversity. Floods, for
example, stop food from being transported to major centres, while drought reduces biodiversity and puts food supplies
under stress.</p>
<p>Climate change and human activity also help <strong>invasive species</strong> to spread. One example is the vine
<em>Merremia peltata</em> (also <em>Decalobanthus peltatus</em>), known in Vanuatu as <em>big lif</em>. It spreads so
fast that it overtakes native trees, causing loss of forest and biodiversity and weakening food security.</p>

<h3>Waste management and pollution</h3>
<p>Atoll countries such as Tuvalu and Kiribati do not have enough land for waste management, but larger islands face
difficulties too, partly because rules on waste and pollution are weakly enforced. Proper dump sites are usually found
only in urban areas.</p>
<p>Land and water pollution are the most common types of pollution. As more people move to the main urban areas, the
amount of waste and pollution grows.</p>

<h3>Physical and human factors</h3>
<ul>
<li><strong>High volcanic islands</strong> — during El Niño, the leeward (western) side of Viti Levu suffers severe drought, while high rainfall in the east and south-east can cause floods.</li>
<li><strong>Low islands</strong> — islands without mountains have no orographic rainfall and can face severe water crises. Atolls are also more exposed to sea level rise than high volcanic and raised limestone islands.</li>
<li><strong>People</strong> — many move from rural to urban areas for better health services, education and jobs, which puts more pressure on the natural environment there.</li>
</ul>
<p><strong>Geological hazards</strong> — tsunamis, volcanic eruptions and earthquakes — add to these challenges. The
submarine volcanic eruption in Tonga in January 2022 affected Tonga, Fiji and Vanuatu. The eruption of the Ambae
volcano in Vanuatu in 2017 and 2018 led the government to evacuate about 11,000 people, roughly the population of
Tuvalu.</p>

<h3>Applied learning activity: identify an environmental challenge</h3>
<p>Choose one environmental challenge and explain how a remote local community can tackle it so that its livelihoods
remain sustainable. You can use <strong>Worksheet 1</strong> in the module materials.</p>

<h3>Key takeaways</h3>
<ul>
<li>Sea level rise, climate change, food and biodiversity loss, waste and pollution are closely connected challenges.</li>
<li>Island type, location, geology and migration to towns make some communities more vulnerable than others.</li>
<li>Remote communities need strategies that fit their own situation.</li>
<li>Practical, locally based solutions are the starting point.</li>
</ul>

<h3>Self-check and reflection</h3>
<ul>
<li>Can I explain an environmental challenge and describe ways to reduce it?</li>
<li>Can I justify a practical solution?</li>
<li>Which environmental challenge from this unit is most relevant to my region, and what criteria did I use to decide?</li>
<li>How could this challenge be addressed?</li>
</ul>`,
        aiSummaryPrompt:
          "Write a short response (150–200 words) about the most important environmental challenge in your region: " +
          "what it is, why your region is vulnerable to it, and how a local community could address it.",
        microQuizzes: [
          {
            id: "m8-l1-mq1",
            question: "Why are the atolls of Tuvalu and Kiribati more affected by sea level rise than Viti Levu in Fiji?",
            options: [
              "They are colder",
              "They are low-lying, while Viti Levu is a high volcanic island",
              "They have more mountains",
              "They have no coastline",
            ],
            correctIndex: 1,
          },
        ],
      },
      {
        id: "m8-l2",
        title: "8.2 Indigenous knowledge and customary resource governance",
        content: `<h3>Learning objectives</h3>
<p>By the end of this unit, you will be able to:</p>
<ul>
<li>identify traditional knowledge that is practical and useful in your region;</li>
<li>explain how this knowledge can be combined with modern knowledge;</li>
<li>explain how effective customary governance is in managing resources;</li>
<li>describe how customary and modern governance can work together for sustainable livelihoods.</li>
</ul>

<h3>Three sources of traditional knowledge</h3>
<p>Indigenous knowledge in the Pacific islands is based on the <strong>land</strong>, the <strong>ocean</strong> or the
<strong>atmosphere</strong>. Together, these indicators form a complete system of traditional knowledge and resource
governance.</p>
<table>
<thead><tr><th>Source</th><th>Indicator</th><th>What it tells the community</th></tr></thead>
<tbody>
<tr><td>Land</td><td>Abundant fruit on trees in the summer months</td><td>A major cyclone is likely in the cyclone season</td></tr>
<tr><td>Land</td><td>Birds nesting close to the ground</td><td>The risk of a cyclone is high</td></tr>
<tr><td>Land</td><td>Certain trees fruiting or dropping their fruit</td><td>Time to plant certain crops</td></tr>
<tr><td>Ocean</td><td>Warmer ocean water</td><td>The risk of a cyclone is high</td></tr>
<tr><td>Ocean</td><td>Palolo worms appear (September–November)</td><td>Time to plant certain crops; an important date in the traditional calendar</td></tr>
<tr><td>Atmosphere</td><td>The sunset position shifts towards the south</td><td>Hot weather and very heavy rainfall are coming</td></tr>
<tr><td>Atmosphere</td><td>The sunset position shifts towards the north</td><td>A dry, windy and cool season is coming</td></tr>
<tr><td>Atmosphere</td><td>Full moon</td><td>Time to plant certain crops</td></tr>
</tbody>
</table>

<h3>Where traditional knowledge meets science</h3>
<p>The link between abundant fruit and cyclones is consistent with the movement of the <strong>warm Pacific pool</strong>,
a large area of warm ocean water near the equator.</p>
<ul>
<li><strong>El Niño</strong> — the warm pool shifts to the central and eastern equatorial Pacific. The Northern Cook Islands then have abundant fruit and a high cyclone risk. In November 2026, during the current El Niño, they were hit by cyclone Xavier.</li>
<li><strong>La Niña</strong> — the warm pool is concentrated in the western equatorial Pacific. Fruit is then abundant in countries such as Fiji, Solomon Islands and Vanuatu, and their cyclone risk is high.</li>
</ul>
<p>In this way, a land-based indicator is linked to ocean science.</p>

<div class="micro-quiz-slot" data-micro-quiz-id="m8-l2-mq1"></div>

<h3>Managing water, food and other resources</h3>
<p>Traditional management of food, water and other resources is the basis of sustainable development at community level,
and most customary practices are linked to it.</p>
<p>For example, the traditional <strong>land diving</strong> ceremony on Pentecost Island in Vanuatu marks the yam
harvest, around March to May. The planting, weeding and care of the yam gardens are organised to ensure a good harvest
the following year.</p>
<p>Water, marine resources and land for gardening are also managed under traditional leadership.</p>

<h3>Applied learning activity: traditional knowledge in your region</h3>
<ol>
<li>List traditional indicators of extreme weather and climate events from your local area.</li>
<li>Decide which are land-, ocean- or atmosphere-based.</li>
<li>Check whether some of them are common across different regions.</li>
<li>Explain how they could be combined with modern weather and climate prediction.</li>
</ol>
<p>You can use <strong>Worksheet 2</strong> in the module materials.</p>

<h3>Key takeaways</h3>
<ul>
<li>Traditional indicators are based on the land, the ocean and the atmosphere.</li>
<li>Some traditional knowledge is specific to one place; other knowledge is shared across the region.</li>
<li>Traditional knowledge guides how communities manage food, water, land and marine resources.</li>
<li>It can be combined with modern weather and climate prediction.</li>
</ul>

<h3>Self-check and reflection</h3>
<ul>
<li>Can I describe traditional knowledge from my area?</li>
<li>Can I explain why some of it is specific to one place and some is common across regions?</li>
<li>Is traditional knowledge still relevant today?</li>
<li>Who owns it, and how can it be preserved for future generations?</li>
</ul>`,
        video: {
          youtubeId: "-ANBP6ICZhY",
          checkpoints: [
            {
              id: "m8-l1-cp1",
              atSeconds: 402,
              question: {
                id: "m8-l1-cp1-q",
                question: "According to the NUV presentation, how does someone become a \"customary custodian\" of land, sea or rivers in Vanuatu?",
                options: [
                  "They inherit those privileges",
                  "They register at a government office",
                  "They pay a fee to the state",
                  "They complete a university course",
                ],
                correctIndex: 0,
              },
            },
            {
              id: "m8-l1-cp2",
              atSeconds: 777,
              question: {
                id: "m8-l1-cp2-q",
                question: "According to the presentation, where are community conservation areas found in Vanuatu?",
                options: [
                  "Across coastal/island areas and provinces from south to north",
                  "Only in the capital, Port Vila",
                  "Only on one specific island",
                  "Vanuatu does not yet have any",
                ],
                correctIndex: 0,
              },
            },
          ],
        },
        aiSummaryPrompt:
          "Write a short response (150–200 words) on the importance of traditional knowledge and indicators. Give at " +
          "least one example and explain how it can work together with modern weather and climate prediction.",
        microQuizzes: [
          {
            id: "m8-l2-mq1",
            question: "Which of these is an ocean-based traditional indicator?",
            options: [
              "Birds nesting close to the ground",
              "The sunset position shifting towards the north",
              "The appearance of palolo worms",
              "Abundant fruit on trees",
            ],
            correctIndex: 2,
          },
        ],
      },
      {
        id: "m8-l3",
        title: "8.3 Legal and policy frameworks",
        content: `<h3>Learning objectives</h3>
<p>By the end of this unit, you will be able to:</p>
<ul>
<li>identify international and regional policy frameworks;</li>
<li>explain how national policy frameworks align with regional and international ones;</li>
<li>explain why local actions must be aligned with all of these frameworks.</li>
</ul>

<h3>International frameworks: UNFCCC and CBD</h3>
<p>Fourteen Pacific Island Countries implement two main international frameworks:</p>
<ul>
<li><strong>UNFCCC</strong> (United Nations Framework Convention on Climate Change) — climate adaptation, mitigation, and loss and damage.</li>
<li><strong>CBD</strong> (United Nations Convention on Biological Diversity, also written UNCBD) — protection of biological diversity, which also supports healthy land and soils.</li>
</ul>
<p>Together they help protect small islands, food systems and livelihoods.</p>

<h3>Regional agencies</h3>
<p>The main regional agency for environmental management is the <strong>Secretariat of the Pacific Regional Environment
Programme (SPREP)</strong>. It works with:</p>
<ul>
<li>the Pacific Islands Forum Fisheries Agency (FFA);</li>
<li>the Pacific Community (SPC);</li>
<li>the Pacific Regional Infrastructure Facility (PRIF);</li>
<li>the Pacific Islands Development Forum (PIDF);</li>
<li>sub-regional groups, such as the Melanesian Spearhead Group (MSG) and the Micronesian and Polynesian groups.</li>
</ul>
<p>The leading academic institution in this field is the <strong>University of the South Pacific (USP)</strong>, owned by
twelve members: Cook Islands, Fiji, Kiribati, Marshall Islands, Nauru, Niue, Samoa, Solomon Islands, Tokelau, Tonga,
Tuvalu and Vanuatu.</p>

<h3>Regional frameworks</h3>
<table>
<thead><tr><th>Framework</th><th>Focus</th></tr></thead>
<tbody>
<tr><td>Framework for Nature Conservation and Protected Areas in the Pacific Islands Region</td><td>The main regional strategy for biodiversity and ecosystem management. The 2026–2030 framework, which follows the 2021–2025 cycle, was introduced at the 11th Pacific Islands Conference on Nature Conservation and Protected Areas.</td></tr>
<tr><td>Framework for Resilient Development in the Pacific (FRDP)</td><td>High-level guidance on combining climate change adaptation and disaster risk management with sustainable development.</td></tr>
<tr><td>2050 Strategy for the Blue Pacific Continent</td><td>The overarching long-term vision linking ocean health, climate resilience, security and sustainability.</td></tr>
<tr><td>Framework for a Pacific Oceanscape</td><td>Ocean stewardship, conservation and sustainable marine management.</td></tr>
<tr><td>Pacific Regional Framework on Climate Mobility</td><td>Rights-based, people-centred approaches to staying in place, migration, planned relocation and displacement caused by climate change (implementation plan 2025–2030).</td></tr>
</tbody>
</table>

<div class="micro-quiz-slot" data-micro-quiz-id="m8-l3-mq1"></div>

<h3>National frameworks: the example of Fiji</h3>
<p>All Pacific Island Countries have national frameworks for environmental management that align with the regional and
international ones. Fiji has four:</p>
<ul>
<li><strong>Fiji Blue Economy Framework (2025–2035)</strong> — ocean-based economic growth, marine tourism, ocean energy and conservation.</li>
<li><strong>National Climate Change Policy (2018–2030) and National Adaptation Plan Framework</strong> — reducing climate vulnerability and building adaptation into all sectors.</li>
<li><strong>Green Growth Framework for Fiji</strong> — a whole-of-development approach across social, economic and environmental pillars, including waste, freshwater, energy, sustainable transport and greener tourism.</li>
<li><strong>Fijian Sustainable Bond Framework (2022)</strong> — funding for renewable energy, sustainable land and water management, biodiversity, clean transport and climate adaptation.</li>
</ul>
<p>National frameworks across the region are similar because they are built with regional agencies such as SPC, SPREP and
the Pacific Islands Forum. They all address climate resilience, ocean and land stewardship, disaster risk and community
wellbeing.</p>

<h3>Local frameworks: the example of Vanuatu</h3>
<p>Local frameworks are implemented by lower levels of government. In Vanuatu, the six provincial governments have
<strong>Provincial Adaptation Plans (PAPs)</strong>. These align with <em>Vanuatu 2030</em>, the Nationally Determined
Contribution (NDC) and the National Planning Framework.</p>
<p>PAPs turn adaptation priorities in agriculture, infrastructure, water, health and tourism into local actions that fit
each province's climate risks. The Ministry of Internal Affairs coordinates provincial and local planning and helps to
access international climate finance and government development investment.</p>

<h3>Applied learning activity: mock COP negotiation</h3>
<p>You are the leader of a Pacific Island country at a UN climate conference (COP). Prepare a short statement on
<strong>loss and damage</strong> and explain why it should be financed through the UNFCCC. You can use
<strong>Worksheet 3</strong> in the module materials.</p>

<h3>Key takeaways</h3>
<ul>
<li>The UNFCCC and the CBD are the two main international frameworks.</li>
<li>Regional agencies have a mandate to protect environmental resources.</li>
<li>National policies align with the UNFCCC and the CBD.</li>
<li>Local actions must align with national, regional and international frameworks.</li>
</ul>

<h3>Self-check and reflection</h3>
<ul>
<li>Can I explain the different functions of the UNFCCC and the CBD?</li>
<li>Can I name regional and national frameworks on the environment and natural resources?</li>
<li>Can I judge whether a local action is in line with these frameworks?</li>
<li>Which projects in my country are linked to the UNFCCC or the CBD, and were they implemented successfully?</li>
</ul>`,
        aiSummaryPrompt:
          "Write a short response (150–200 words): how can remote Pacific Island communities benefit from the UNFCCC " +
          "and the CBD (UNCBD)? Refer to at least one regional, national or local framework from this unit.",
        microQuizzes: [
          {
            id: "m8-l3-mq1",
            question: "Which framework guides rights-based approaches to migration, planned relocation and staying in place?",
            options: [
              "Framework for a Pacific Oceanscape",
              "Fijian Sustainable Bond Framework",
              "Framework for Nature Conservation and Protected Areas",
              "Pacific Regional Framework on Climate Mobility",
            ],
            correctIndex: 3,
          },
        ],
      },
      {
        id: "m8-l4",
        title: "8.4 Public participation and environmental justice",
        content: `<h3>Learning objectives</h3>
<p>By the end of this unit, you will be able to:</p>
<ul>
<li>explain what environmental justice means for remote Pacific island communities;</li>
<li>describe the roles of youth and grassroots groups, non-governmental organisations and government;</li>
<li>compare customary and modern perspectives on environmental justice;</li>
<li>identify who benefits from a development and who is put at risk.</li>
</ul>

<h3>Youth and grassroots organisations</h3>
<p>Four main networks are active in the Pacific islands:</p>
<ul>
<li><strong>350 Pacific</strong> — works across 18 Pacific island nations and diaspora communities. It is organised around a traditional <em>fale</em> structure with country teams and a Council of Elders. Its Pacific Climate Warriors campaign against fossil fuels and climate impacts.</li>
<li><strong>Pacific Islands Climate Action Network (PICAN)</strong> — a regional network of more than 260 member organisations, including community groups, NGOs and youth clubs, working on climate action, conservation, governance and gender justice.</li>
<li><strong>Yumi Rise Collective Program</strong> — a leadership programme for young Pacific climate justice leaders aged 20–30 from countries including Vanuatu, Fiji, the Marshall Islands, Solomon Islands and Tonga.</li>
<li><strong>Pacific Community (SPC) youth initiatives</strong>.</li>
</ul>

<h3>Non-governmental organisations</h3>
<p>The <strong>Pacific Islands Association of Non-Governmental Organisations (PIANGO)</strong> is the main regional network
connecting NGOs. Founded in 1991, it coordinates NGO coalitions, capacity building and policy advocacy. In Vanuatu, for
example, it works with the national association VANGO on governance, transparency and community initiatives.</p>
<p>Individual NGOs have their own aims. The Palau Conservation Society, the Samoa Conservation Society and Alofa Tuvalu all
focus on environmental protection and climate action.</p>

<h3>Government organisations</h3>
<p>Environmental management is shared by several government departments, such as environment, water, agriculture,
livestock, forestry, fisheries, mining and geohazards, infrastructure, and ports and harbours. Each has its own act that
guides how it manages natural resources and the environment.</p>

<h3>The customary perspective on environmental justice</h3>
<p>In the Pacific islands, environmental justice is based on a <strong>relationship of stewardship</strong>. Ocean and land
are not treated as commodities. People, ancestors, future generations and the natural world are seen as one.</p>
<p>Harm to reefs, soil or water is therefore not only an ecological or economic loss: it threatens identity, kinship and
cultural survival. Customary calendars, seasonal restrictions and sacred bans such as <em>tabu</em> regulate harvesting,
resolve disputes and allow ecosystems to recover.</p>
<p>Environmental decisions need the <strong>collective consent of the community</strong>, rather than a top-down approach,
because they affect environmental, customary and land-use rights.</p>

<div class="micro-quiz-slot" data-micro-quiz-id="m8-l4-mq1"></div>

<h3>The modern perspective on environmental justice</h3>
<p>The modern perspective focuses on climate risk to the very existence of island nations. Its main goals are:</p>
<ul>
<li>binding international accountability;</li>
<li>protection of ocean and coastal livelihoods;</li>
<li>direct access to climate finance.</li>
</ul>
<p>Pacific islands contribute less than 0.03% of global greenhouse gas emissions. Yet they face more intense cyclones,
droughts, sea level rise, and threats to food, water and statehood.</p>

<h3>From a classroom to the International Court of Justice</h3>
<p>A group of law students from the University of the South Pacific asked the Vanuatu government to pursue climate justice
at the <strong>International Court of Justice (ICJ)</strong>. Vanuatu took the proposal to the Pacific Islands Forum, where
it was supported by the member governments.</p>
<ul>
<li><strong>March 2023</strong> — the UN General Assembly asks the ICJ for an advisory opinion.</li>
<li><strong>July 2025</strong> — the ICJ delivers it. States have legal duties to prevent significant climate harm and to protect human rights in a climate context, and may face legal consequences for wrongful acts.</li>
<li><strong>May 2026</strong> — the UN General Assembly adopts a resolution welcoming the opinion and calling on states to act on it.</li>
</ul>
<p>Pacific leaders also push for wider accountability, including recognition of "ecocide" and the protection of statehood and
maritime zones against sea level rise.</p>

<h3>Applied learning activity: community resource and risk mapping</h3>
<ol>
<li>Identify a development close to a watershed management area or a coastal area.</li>
<li>Identify who is at risk from it and who benefits most.</li>
<li>Discuss which environmental strategy could reduce the negative impacts on the disadvantaged community.</li>
</ol>
<p>You can use <strong>Worksheet 4</strong> in the module materials.</p>

<h3>Key takeaways</h3>
<ul>
<li>Youth and grassroots groups, NGOs and government each have a role in environmental justice.</li>
<li>The customary perspective is built on stewardship and collective consent.</li>
<li>The modern perspective seeks international accountability and climate finance.</li>
<li>Environmental justice asks who benefits, who is at risk and who takes part in the decision.</li>
</ul>

<h3>Self-check and reflection</h3>
<ul>
<li>Can I explain what environmental justice is?</li>
<li>Can I explain how organisations can work together to achieve it?</li>
<li>Who benefits most from environmental management, and how could the benefits be shared?</li>
<li>Does traditional resource management take environmental justice into account?</li>
<li>Are government and non-governmental organisations active in achieving it?</li>
</ul>`,
        aiSummaryPrompt:
          "Write a short response (150–200 words): how can environmental justice be maintained in remote Pacific " +
          "Island communities? Consider both the customary and the modern perspective.",
        microQuizzes: [
          {
            id: "m8-l4-mq1",
            question: "From the customary perspective, how should environmental decisions be made?",
            options: [
              "With the collective consent of the community",
              "By central government alone",
              "By the company that invests the most",
              "By international experts only",
            ],
            correctIndex: 0,
          },
        ],
      },
      {
        id: "m8-l5",
        title: "8.5 Climate change, adaptation and resilience",
        content: `<h3>Learning objectives</h3>
<p>By the end of this unit, you will be able to:</p>
<ul>
<li>explain what climate change <strong>adaptation</strong> is;</li>
<li>explain what climate change <strong>mitigation</strong> is;</li>
<li>explain what climate <strong>resilience</strong> is.</li>
</ul>

<h3>Three key terms</h3>
<table>
<thead><tr><th>Term</th><th>Meaning</th></tr></thead>
<tbody>
<tr><td>Adaptation</td><td>Adjusting ecological, social or economic systems to reduce harm from current and projected climate impacts.</td></tr>
<tr><td>Mitigation</td><td>Cutting greenhouse gas emissions or boosting carbon sinks so that warming stays as low as possible.</td></tr>
<tr><td>Resilience</td><td>The ability of communities, ecosystems and infrastructure to prepare for, withstand and recover from climate hazards.</td></tr>
</tbody>
</table>

<h3>Nature-based solutions</h3>
<p>Pacific islands use healthy ecosystems — mangroves, coral reefs, forests and watersheds — to protect communities, boost
food security and conserve biodiversity. These approaches blend traditional ecological knowledge with modern science and
community-led management.</p>
<ul>
<li><strong>Coastal and marine protected areas</strong> — restoring mangroves, dunes and coral reefs to protect shorelines from storm surges, erosion and sea level rise, while supporting local fisheries.</li>
<li><strong>Ridge-to-reef and watershed management</strong> — restoring upland forests, riverbanks and catchments to protect fresh water, prevent landslides and reduce runoff that harms reefs.</li>
<li><strong>Climate-smart agriculture and forestry</strong> — agroforestry, sustainable land use and control of invasive species to keep soil healthy, protect native forests and strengthen livelihoods.</li>
</ul>

<div class="micro-quiz-slot" data-micro-quiz-id="m8-l5-mq1"></div>

<h3>Integrating traditional knowledge</h3>
<p>Blending traditional knowledge with modern science, policy and education is now very common in the Pacific islands:</p>
<ul>
<li>most meteorological services combine traditional indicators with satellite data and early warning systems;</li>
<li>traditional crop varieties, food preservation and herbal remedies are combined with modern agronomy and public health;</li>
<li>local worldviews, languages and governance are included in school curricula and public planning.</li>
</ul>

<h3>Climate-resilient sectors</h3>
<p>Pacific islands are building resilience in infrastructure, food and water security, energy, marine ecosystems, health,
tourism and education.</p>
<ul>
<li><strong>Infrastructure</strong> — seawalls, flood-resilient bridges and roads, and multi-purpose buildings with underground water cisterns. In Tuvalu, land is being raised 2–3 metres above sea level. The Green Climate Fund also supports resilient infrastructure there.</li>
<li><strong>Energy</strong> — Vanuatu uses solar power, pico-hydro and climate-resilient design guidelines to keep power running during cyclones and storms.</li>
</ul>

<h3>The 2050 Strategy for the Blue Pacific Continent</h3>
<p>This long-term strategy, launched in 2022, is endorsed by the 18 members of the Pacific Islands Forum. It redefines the
Pacific islands: not small and isolated, but one large, connected <strong>Blue Pacific Continent</strong>, whose people are
custodians of nearly 20% of the Earth's surface.</p>
<p>It has seven connected themes:</p>
<ol>
<li>political leadership and regionalism;</li>
<li>people-centred development;</li>
<li>peace and security;</li>
<li>resources and economic development;</li>
<li>climate change and disasters;</li>
<li>ocean and environment;</li>
<li>technology and connectivity.</li>
</ol>

<h3>The PACRES project</h3>
<p><strong>Pacific Adaptation to Climate Change and Resilience Building (PACRES)</strong> covered 15 Pacific countries. It was
funded by the European Union with support from Monaco and Switzerland, and delivered by SPREP, the Pacific Islands Forum
Secretariat, SPC and USP.</p>
<p>It worked on:</p>
<ul>
<li>regional coordination, climate policies and implementation of the Paris Agreement;</li>
<li>practical adaptation and ecosystem-based projects in countries such as Vanuatu (including work around Port Vila's Tagabe River), Papua New Guinea, Timor-Leste, Solomon Islands and Samoa;</li>
<li>technical and vocational training, including resilience qualifications, and community disaster preparedness;</li>
<li>sharing climate data and research with the public and private sectors.</li>
</ul>

<h3>Challenges</h3>
<ul>
<li><strong>Rising seas</strong> — sea level is rising by roughly 3.3 mm per year, threatening low-lying communities, ancestral homes and fresh groundwater. By 2050, extreme sea-level events that once happened every century could happen every year in up to a quarter of the region.</li>
<li><strong>Extreme weather</strong> — more intense cyclones, floods and droughts damage infrastructure and strain food and water supplies.</li>
<li><strong>Ocean and food security</strong> — up to 70–90% of tropical coral reefs could be lost even at 1.5 °C of warming, which would hurt fisheries and coastal protection.</li>
<li><strong>Health and displacement</strong> — risks include water-borne and vector-borne diseases, heat stress, mental strain and community relocation.</li>
<li><strong>Funding and implementation</strong> — the IMF estimates that adaptation needs around 9% of GDP every year, and projects are hard to deliver across dispersed islands.</li>
</ul>

<h3>Applied learning activity: adaptation for what matters most</h3>
<p>List what matters most in a remote Pacific island community, such as food, water and shelter. Then identify specific
adaptation activities for each of them. You can use <strong>Worksheet 5</strong> in the module materials.</p>

<h3>Key takeaways</h3>
<ul>
<li>Adaptation, mitigation and resilience measures must all be practical and sustainable.</li>
<li>Healthy ecosystems protect communities and support food security.</li>
<li>Traditional knowledge and modern science work best together.</li>
</ul>

<h3>Self-check and reflection</h3>
<ul>
<li>Can I list several options each for adaptation, mitigation and resilience?</li>
<li>Which of these options are culturally and practically relevant in my region?</li>
</ul>`,
        aiSummaryPrompt:
          "Write a short response (150–200 words) on climate change adaptation, mitigation and resilience in a remote " +
          "Pacific Island community. Give one practical example for each of the three.",
        microQuizzes: [
          {
            id: "m8-l5-mq1",
            question: "How does ridge-to-reef management help coral reefs?",
            options: [
              "It moves reefs to deeper water",
              "Restored forests and riverbanks reduce runoff that harms reefs",
              "It replaces reefs with seawalls",
              "It closes all rivers to the sea",
            ],
            correctIndex: 1,
          },
        ],
      },
      {
        id: "m8-l6",
        title: "8.6 Pacific case studies and good practices",
        content: `<h3>Learning objectives</h3>
<p>By the end of this unit, you will be able to:</p>
<ul>
<li>identify Pacific case studies;</li>
<li>explain what good practice is.</li>
</ul>

<h3>Case study 1: climate information services in Vanuatu (VanKIRAP)</h3>
<p><em>Vanuatu Klaemet Infomesen blong Redy, Adapt mo Protekt</em> (Vanuatu Climate Information Services for Resilient
Development) is a Green Climate Fund project housed at the Vanuatu Meteorology and Geo-Hazards Department in Port Vila.
It provides climate data and tools for five sectors: agriculture, tourism, fisheries and the marine environment, water
management, and infrastructure.</p>
<ul>
<li><strong><a href="https://vanclimatefutures.gov.vu/dashboard/home" target="_blank" rel="noopener">Vanuatu Climate Futures Portal</a></strong> — interactive climate maps, provincial summaries, case studies and projections for rainfall, temperature and sea level.</li>
<li><strong><a href="https://www.pacificmet.net/vankirap-climate-information-services-cis-products" target="_blank" rel="noopener">Climate information products</a></strong> — climate services for agriculture (OSCAR), climatology maps and project videos.</li>
<li><strong>Traditional indicators</strong> — local species used across the islands to read weather and climate, alongside modern forecasts.</li>
</ul>
<p>The project also installed Vanuatu's first weather radar, at Klem's Hill outside Port Vila, and ocean buoys that improve
marine weather information and coastal fisheries management.</p>

<h3>Case study 2: Laone Marine Protected Area, Vanuatu</h3>
<p>Laone (also Laone-Lamalana) is a community-led <em>tabu</em> (no-take) marine reserve in North Pentecost. It was
established on 21 February 2020 — Lini Day, the national holiday in memory of Vanuatu's founding father, Fr Walter Lini,
for whom Laone was a second home.</p>
<p>Fishing and swimming are restricted inside the zone. Villagers fish outside its borders, and boats use set entry and exit
points. <strong>Marine spatial planning</strong> was tested here as a management tool.</p>
<p>Surveys by the Vanuatu Fisheries Department showed the fish count rising from around 600 to roughly 14,000, with officials
estimating more than 20,000 by early 2026. Turtles, dugongs, lobsters and sharks have also been reported.</p>
<p>The project succeeds because traditional authorities, Blue Prosperity Vanuatu and the government work together. It is now a
national model of how traditional governance can sustain marine biodiversity.</p>

<div class="micro-quiz-slot" data-micro-quiz-id="m8-l6-mq1"></div>

<h3>Case study 3: Pawa Kraon, Vanuatu</h3>
<p><em>Pawa Kraon</em> (Bislama, roughly "power soil") is a locally owned business in Port Vila. It makes potting soil for
tropical seedlings, vegetables and potted plants from volcanic pumice, coconut husks and compost.</p>
<p>Rickson Mawo Telkap founded it after seasonal work on nursery farms on the South Island of New Zealand, where he learned
about compost and nursery farming.</p>
<p>The company uses organic waste from the nearby municipal market. It is the first commercial-scale producer of potting mixes
and organic compost in the country, and gives farmers and home gardeners an alternative to imported synthetic
fertilisers.</p>

<h3>Case study 4: Funafuti Conservation Area, Tuvalu</h3>
<p>The area was created in 1996 with support from SPREP and formalised on 1 December 1999 under the <em>Kaupule o
Funafuti</em> Conservation Area Order. It covers roughly 20% of the coral reef area of Funafuti Lagoon (<em>Te Namo</em>) and
six uninhabited islets, with about 40% of Funafuti's remaining native broadleaf forest.</p>
<ul>
<li><strong>Reefs and lagoon</strong> — corals, giant clams, reef and open-sea fish, rays and sharks. The area helps to replenish fish for the surrounding subsistence fisheries.</li>
<li><strong>Beaches</strong> — nesting grounds of the endangered green sea turtle (<em>Chelonia mydas</em>).</li>
<li><strong>Islets</strong> — a major breeding colony of black noddies (<em>Anous minutus</em>) on Fualopa, coconut crabs and the Tuvalu forest gecko.</li>
</ul>
<p>Protection does not stop climate impacts: in 2015, cyclone Pam stripped the islet of Vasafua of its vegetation and reduced
it to a sandbar.</p>

<h3>Good practice principles</h3>
<p>In the Pacific islands, good practice means tailoring solutions to the local context by:</p>
<ul>
<li>respecting traditional values;</li>
<li>working with customary governance;</li>
<li>relying on community leadership;</li>
<li>using bottom-up approaches.</li>
</ul>

<h3>Applied learning activity: a case study from your region</h3>
<p>Identify a case study in your region that was implemented successfully and is sustainable. Describe its key challenges.
You can use <strong>Worksheet 6</strong> in the module materials.</p>

<h3>Key takeaways</h3>
<ul>
<li>Sustainable projects combine community leadership, partnerships and reliable information.</li>
<li>Remote communities can succeed, but every project also has challenges.</li>
<li>Traditional governance is a foundation of good practice.</li>
</ul>

<h3>Self-check and reflection</h3>
<ul>
<li>Can I identify case studies in my region and explain how projects can be practical and sustainable?</li>
<li>Do remote Pacific communities have the capacity to implement projects?</li>
<li>Who are the key players in good practice?</li>
<li>What is the role of science, traditional knowledge and traditional governance?</li>
</ul>`,
        aiSummaryPrompt:
          "Write a short response (150–200 words) on how a remote Pacific island community can benefit from good " +
          "practices. Refer to at least one case study from this unit.",
        microQuizzes: [
          {
            id: "m8-l6-mq1",
            question: "What does \"no-take\" (tabu) mean in the Laone Marine Protected Area?",
            options: [
              "Visitors may not take photographs",
              "Boats may not enter the bay at all",
              "Only tourists may fish there",
              "Fishing is restricted inside the protected zone",
            ],
            correctIndex: 3,
          },
        ],
      },
      {
        id: "m8-l7",
        title: "8.7 Module summary and proficiency test",
        content: `<h3>Module summary</h3>
<ul>
<li><strong>Environmental challenges are connected</strong> — sea level rise, climate change, biodiversity loss, waste and natural hazards affect islands in different ways.</li>
<li><strong>Traditional knowledge is a working system</strong> — indicators from the land, ocean and atmosphere guide planting, harvesting and preparation for extreme weather.</li>
<li><strong>Frameworks work at every level</strong> — local actions align with national, regional and international frameworks such as the UNFCCC and the CBD.</li>
<li><strong>Environmental justice needs participation</strong> — customary stewardship and international law both protect people and nature.</li>
<li><strong>Adaptation, mitigation and resilience</strong> — measures must be practical, sustainable and culturally relevant.</li>
<li><strong>Good practice is local</strong> — VanKIRAP, Laone, Pawa Kraon and Funafuti show the value of community leadership.</li>
</ul>

<h3>Proficiency test</h3>
<p>The test has 10 multiple-choice questions with one correct answer each, covering the six units of the module.
Pass mark: 7 out of 10.</p>`,
        quiz: {
          questions: [
            {
              id: "m8-q1",
              question: "Which two processes linked to global warming raise sea level?",
              options: [
                "Earthquakes and volcanic eruptions",
                "King tides and seasonal winds",
                "Thermal expansion of ocean water and melting of glaciers",
                "Orographic rainfall and river floods",
              ],
              correctIndex: 2,
            },
            {
              id: "m8-q2",
              question: "Why did recovery after cyclones Pam (2015) and Winston (2016) take longer?",
              options: [
                "Drought linked to El Niño slowed it down",
                "Both cyclones hit the same island",
                "There was no government response",
                "Sea level fell permanently",
              ],
              correctIndex: 0,
            },
            {
              id: "m8-q3",
              question: "What can abundant fruit on trees in the summer months indicate in traditional Pacific knowledge?",
              options: [
                "A cool and dry season",
                "A tsunami",
                "The end of the yam harvest",
                "A high risk of a major cyclone in the cyclone season",
              ],
              correctIndex: 3,
            },
            {
              id: "m8-q4",
              question: "What does the land diving ceremony on Pentecost Island mark?",
              options: [
                "The start of the cyclone season",
                "The yam harvesting season",
                "The opening of a marine protected area",
                "The arrival of palolo worms",
              ],
              correctIndex: 1,
            },
            {
              id: "m8-q5",
              question: "Which organisation is the main regional agency for environmental management in the Pacific islands?",
              options: ["PIANGO", "The International Court of Justice", "SPREP", "The Green Climate Fund"],
              correctIndex: 2,
            },
            {
              id: "m8-q6",
              question: "What do Vanuatu's Provincial Adaptation Plans do?",
              options: [
                "Turn adaptation priorities into local actions that fit each province's climate risks",
                "Replace all national frameworks",
                "Regulate international shipping",
                "Set greenhouse gas limits for other countries",
              ],
              correctIndex: 0,
            },
            {
              id: "m8-q7",
              question: "What did the International Court of Justice affirm in its advisory opinion on climate change?",
              options: [
                "Climate change is a matter for each state alone",
                "Only small island states must cut emissions",
                "Customary law has no role in the environment",
                "States have legal duties to prevent significant climate harm",
              ],
              correctIndex: 3,
            },
            {
              id: "m8-q8",
              question: "Which statement best describes the customary perspective on environmental justice?",
              options: [
                "Land and ocean are commodities to be traded",
                "People, ancestors, future generations and nature are bound together by stewardship",
                "Decisions should be made from the top down",
                "Environmental harm is only an economic loss",
              ],
              correctIndex: 1,
            },
            {
              id: "m8-q9",
              question: "Which action is an example of climate change mitigation?",
              options: [
                "Raising land above sea level",
                "Moving a village away from the coast",
                "Cutting greenhouse gas emissions",
                "Building underground water cisterns",
              ],
              correctIndex: 2,
            },
            {
              id: "m8-q10",
              question: "What is a key reason for the success of the Laone Marine Protected Area?",
              options: [
                "Collaboration between traditional authorities, partners and the government",
                "A complete ban on all boats in North Pentecost",
                "Import of fish from other countries",
                "Management by a foreign company",
              ],
              correctIndex: 0,
            },
          ],
        },
      },
    ],
    supplementaryMaterials: [
      {
        id: "m8-mat1",
        type: "fact-sheet",
        title: "Glossary: environmental rights and climate terms",
        note: "Real content — NUV Module 8 document, Glossary of terms",
        body:
          "<dl>" +
          MODULE8_GLOSSARY.map(({ term, definition }) => `<dt>${term}</dt><dd>${definition}</dd>`).join("") +
          "</dl>",
        glossaryGame: MODULE8_GLOSSARY,
      },
      {
        id: "m8-mat2",
        type: "case-study",
        title: "Case-study notes: VanKIRAP, Laone, Pawa Kraon and Funafuti",
        note: "Real content — NUV Module 8 document, Annex B",
        body: `<h4>VanKIRAP (Vanuatu)</h4>
<p>Climate information services for resilient development planning. Priority areas are agriculture (kava, coffee, taro, yam
and banana), tourism, fisheries and the marine environment, water resources, and infrastructure (roads, coastal areas and
airports). The weather radar at Klem's Hill covers Tafea, Shefa and Malampa provinces and parts of Sanma (south Santo, Malo)
and Penama (Pentecost).</p>
<h4>Laone Marine Protected Area (Vanuatu)</h4>
<p>Set up by government agencies and the private sector with the support of the Laone community. Laone is a historical site
linked to Vanuatu's first prime minister, and the main anchorage for several villages in north Pentecost. Reef ecosystems are
recovering, fish populations are growing and large marine animals have returned.</p>
<h4>Pawa Kraon (Vanuatu)</h4>
<p>A locally owned business in the Seaside area of Port Vila, close to the municipal market house. It turns the market's
organic waste, volcanic pumice and coconut husks into potting mixes and compost.</p>
<h4>Funafuti Conservation Area (Tuvalu)</h4>
<p>Created in 1996 and formalised in 1999. Its islets are Tepuka Vili Vili, Fualopa, Fuafatu, Vasafua, Fuagea and Tefala. It
spans six marine environments: oceanic, outer reef, lagoon, back reef, lagoon floor and patch reefs.</p>`,
      },
      worksheetMaterialM8("m8-ws1", "Worksheet 1 – Environmental challenges and solutions", [
        "Community or region",
        "Environmental challenge you chose",
        "Local circumstances that increase vulnerability",
        "How the challenge affects livelihoods",
        "Strategy the community can use to tackle it",
        "Why this solution is practical and sustainable",
      ]),
      worksheetMaterialM8("m8-ws2", "Worksheet 2 – Traditional knowledge in your region", [
        "Region or community",
        "Land-based indicators of extreme weather or climate events",
        "Ocean-based indicators",
        "Atmosphere-based indicators",
        "Which indicators are also common in other regions?",
        "How could these indicators be combined with modern weather and climate prediction?",
      ]),
      worksheetMaterialM8("m8-ws3", "Worksheet 3 – Mock COP negotiation: loss and damage", [
        "Country you represent",
        "Loss and damage your country has experienced",
        "Why loss and damage should be financed through the UNFCCC",
        "What you ask other countries to do",
        "Your short statement",
      ]),
      worksheetMaterialM8("m8-ws4", "Worksheet 4 – Community resource and risk mapping", [
        "Development near a watershed management area or coast",
        "Who is at risk from this project?",
        "Who benefits most from this project?",
        "Environmental strategy to reduce negative impacts on the disadvantaged community",
        "What does environmental justice mean in this case?",
      ]),
      worksheetMaterialM8("m8-ws5", "Worksheet 5 – Adaptation for what matters most", [
        "What matters most in the community (food, water, shelter…)",
        "Adaptation activities for food",
        "Adaptation activities for water",
        "Adaptation activities for shelter",
        "Adaptation activities for other needs",
        "One mitigation option for this community",
        "One resilience option for this community",
      ]),
      worksheetMaterialM8("m8-ws6", "Worksheet 6 – Case study and good practice", [
        "Case study from your region",
        "Who leads it, and who are the partners?",
        "Why was it successful and sustainable?",
        "Key challenges",
        "Role of traditional knowledge and governance",
        "Good practice that other communities could use",
      ]),
      {
        id: "m8-mat3",
        type: "recommended-links",
        title: "Regional organisations and further learning",
        note: "Real content — NUV Module 8 document, Annex C and Learning Unit 6",
        body: `<p><strong>Regional organisations and institutions</strong></p>
<ul>
<li>Secretariat of the Pacific Regional Environment Programme (SPREP)</li>
<li>Pacific Community (SPC)</li>
<li>Pacific Islands Forum Fisheries Agency (FFA)</li>
<li>Pacific Islands Forum Secretariat (PIFS)</li>
<li>University of the South Pacific (USP)</li>
<li>Pacific Tourism Organisation</li>
<li>Melanesian Spearhead Group (MSG)</li>
<li>Pacific Islands Development Forum (PIDF)</li>
<li>Polynesian Leaders Group</li>
<li>Micronesian Presidents' Summit</li>
</ul>
<p><strong>Links</strong></p>
<ul>
<li><a href="https://vanclimatefutures.gov.vu/dashboard/home" target="_blank" rel="noopener">Vanuatu Climate Futures Portal</a></li>
<li><a href="https://www.pacificmet.net/vankirap-climate-information-services-cis-products" target="_blank" rel="noopener">VanKIRAP climate information products</a></li>
<li><a href="https://doi.org/10.26021/15556" target="_blank" rel="noopener">Voices of the Pacific: Climate Crisis, Adaptation and Resilience (Vol. 1)</a></li>
</ul>`,
      },
    ],
    references: [
      "National University of Vanuatu (NUV), Environmental Rights in remote Pacific Island Countries (PICs): AGRI-TOUR Module 8 document with annexes (2026)",
      "AGRI-TOUR NUV presentation: Environmental Rights in remote Pacific Island Countries (PICs): https://www.youtube.com/watch?v=-ANBP6ICZhY",
      "Pacific Ocean and Climate Crisis Assessment (2024). Voices of the Pacific: Climate Crisis, Adaptation and Resilience (Vol. 1). Macmillan Brown Centre for Pacific Studies Press, University of Canterbury; Pacific Centre for Environment and Sustainable Development. https://doi.org/10.26021/15556",
      "Vanuatu Climate Futures Portal: https://vanclimatefutures.gov.vu/dashboard/home",
      "VanKIRAP climate information services products: https://www.pacificmet.net/vankirap-climate-information-services-cis-products",
      "UN News (May 2026), General Assembly resolution on the ICJ advisory opinion on climate change: https://news.un.org/en/story/2026/05/1167561",
    ],
  },
];

export const course: Course = {
  title: "Agritourism applied in the Pacific",
  description:
    "Applied Green Deal and Farm to Fork — the AGRI-TOUR (Erasmus+ CBHE) project MOOC. 8 modules with learning units and proficiency tests, " +
    "480 minutes of video content, piloted at universities in Fiji, Samoa and Vanuatu.",
  modules,
};
