// People shown on the Who we are page. Edit names, roles and bios here.
import daniel from "../assets/leaders/daniel-wanjama.webp";
import raoudath from "../assets/leaders/raoudath-bouraima.webp";
import charles from "../assets/leaders/charles-mubanga.webp";
import julia from "../assets/leaders/julia-kamau.webp";
import julie from "../assets/leaders/julie-matovu.webp";
import nana from "../assets/leaders/nana-adams.webp";
import busisiwe from "../assets/leaders/busisiwe-mgangxela.webp";
import dereje from "../assets/leaders/dereje-hirpa.webp";
import neema from "../assets/leaders/neema-chilalika.webp";

export type Leader = { name: string; role: string; country: string; photo: string; bio: string };
export type Convenor = { name: string; country: string; region: string; organisation: string; languages: string; bio: string };

export const council: Leader[] = [
  {
    name: "Daniel Wanjama",
    role: "East Africa Regional Convenor",
    country: "Kenya",
    photo: daniel,
    bio: "Daniel Wanjama (Seed Savers Network Kenya) champions seed sovereignty and food security in Eastern Africa. He leads initiatives to preserve indigenous seed varieties, strengthen biodiversity, and empower farmers with locally adapted, organic seed systems.",
  },
  {
    name: "Raoudath Bouraima",
    role: "West Africa Regional Convenor",
    country: "Benin",
    photo: raoudath,
    bio: "Raoudath Bouraima (Benin) advances sustainable agriculture and organic farming across West Africa through community-driven projects. A strong advocate for women's leadership in agriculture, she supports resilience-building programs that amplify rural voices.",
  },
  {
    name: "Charles K Mubanga",
    role: "President of the African Council",
    country: "Zambia",
    photo: charles,
    bio: "Charles K. Mubanga (Mpongwe Bulima Cooperative, Zambia) promotes cooperative development and ecological farming practices. He focuses on strengthening farmer cooperatives, advocacy, and policy engagement to improve livelihoods.",
  },
  {
    name: "Julia Kamau",
    role: "Administrative Coordinator",
    country: "Kenya",
    photo: julia,
    bio: "Julia Kamau is a seasoned food systems leader with vast experience in coordination and implementation of farmer-led initiatives both at local and international levels. She is the programs lead for Seed Savers Network (Host organization for INOFO AFRICA) and the admin support for INOFO AFRICA ensuring smooth administration of INOFO AFRICA operations.",
  },
  {
    name: "Julie Matovu",
    role: "Executive Secretary, INOFO Africa Council",
    country: "Uganda",
    photo: julie,
    bio: "Julie is a daughter of a farmer, hails from a farming family near Kampala city, the Capital of Uganda, East Africa. She's passionate about organic farming as a true source of life, health and sustainable socio-economic transformation. She has studied Aquaculture, Agriculture and has a Master's Degree in Agro-ecology. She is both a Practitioner and a Professional in the field of Organic Agriculture and Sustainable Community Development as a vegetable farmer, farmer leader, trainer, author, researcher and consultant.",
  },
];

export const taskforce: Leader[] = [
  {
    name: "Nana Kwaw Adams",
    role: "Taskforce Team Member",
    country: "Ghana",
    photo: nana,
    bio: "Nana Kwaw Adams is a Farmer and Agroecology Trainer. Promoter of Sacred groves, Indigenous Knowledge, Organic Food production, Food Sovereignty and Ecotourism development in Ghana. He is the Executive Director of Abrono Organic Farming Project (ABOFAP). INOFO National Convenor for Ghana and a member of INOFO Africa Taskforce.",
  },
  {
    name: "Busisiwe Mgangxela",
    role: "Taskforce Team Member",
    country: "South Africa",
    photo: busisiwe,
    bio: "Agroecology farmer in South Africa using agroforest as a sustainable food system. PGS Pollinator Country Convener for INOFO Member of Task Force INOFO Africa who piloted organizational development of INOFO AFRICA, Passionate about sharing of information about care, health, fairness and ecology for the environment, people and animals including wild life.",
  },
  {
    name: "Dereje Hirpa Angasa",
    role: "Taskforce Team Member",
    country: "Ethiopia",
    photo: dereje,
    bio: "A dedicated leader in organic farming advocacy and one of the founding members of INOFO Africa. Representing Ethiopia and the Oromia Coffee Farmers Cooperatives Union (OCFCU), Dereje has played a pivotal role in shaping the vision and strategic direction of INOFO Africa, ensuring that the voices of organic farmers are heard at national and international levels.",
  },
  {
    name: "Neema Kwagwanji Chilalika",
    role: "Taskforce Team Member",
    country: "Mozambique",
    photo: neema,
    bio: "I'm a dedicated organic farmer and women's leader in sustainable agriculture, championing eco-friendly practices, and empowering rural communities. I am a farmer leader in Missão da Misericórdia Abrangente em Moçambique (MIMAMO), located at Sanjala, Lichinga city, Niassa Province in Mozambique.",
  },
];

export const convenors: Convenor[] = [
  {
    name: "Samba Doulo FOFANA",
    country: "Mauritania",
    region: "North Africa",
    organisation: "CAJA MAURITANIE (COOPERATIVE AGRICOLE DES JEUNES AFRICAINS - MAURITANIE)",
    languages: "French",
    bio: "Samba Doulo FOFANA serves as the INOFO National Convenor for Mauritania, leading CAJA MAURITANIE, a cooperative focused on empowering young African farmers in Mauritania through sustainable agricultural practices and cooperative development.",
  },
  {
    name: "Raoudath Bouraima",
    country: "Benin",
    region: "West Africa",
    organisation: "LES JARDINS DE L'ESPOIR",
    languages: "French",
    bio: "Raoudath Bouraima (Benin) advances sustainable agriculture and organic farming across West Africa through community-driven projects. A strong advocate for women's leadership in agriculture, she supports resilience-building programs that amplify rural voices.",
  },
  {
    name: "Hamidou A Diowora",
    country: "Mali",
    region: "West Africa",
    organisation: "Association Malienne pour la Solidarité et le Développement (AMSD)",
    languages: "French",
    bio: "Hamidou A Diowora leads the Malian Association for Solidarity and Development (AMSD) as the INOFO National Convenor for Mali, working to promote sustainable development and solidarity-based initiatives across the country.",
  },
  {
    name: "Dr ANANI Combé",
    country: "Togo",
    region: "West Africa",
    organisation: "ANA-BIO TOGO",
    languages: "French",
    bio: "Dr. ANANI Combé serves as the INOFO National Convenor for Togo, leading ANA-BIO TOGO in promoting organic farming standards, certification, and sustainable agricultural practices throughout the country.",
  },
  {
    name: "Adams Nana Kwaw",
    country: "Ghana",
    region: "West Africa",
    organisation: "NABOF AGRO SERVICES AND TRAINING ASSOCIATION",
    languages: "English",
    bio: "Nana Kwaw Adams is a Farmer and Agroecology Trainer. Promoter of Sacred groves, Indigenous Knowledge, Organic Food production, Food Sovereignty and Ecotourism development in Ghana. He is the Executive Director of Abrono Organic Farming Project (ABOFAP). INOFO National Convenor for Ghana and a member of INOFO Africa Taskforce.",
  },
  {
    name: "JOUS CLEMENT",
    country: "Chad",
    region: "Central Africa",
    organisation: "Ferme Agroecologie (FAES)",
    languages: "French",
    bio: "JOUS CLEMENT leads the Agroecology Farm (FAES) in Chad as the INOFO National Convenor, working to establish resilient farming systems and promote ecological agriculture practices in Central Africa.",
  },
  {
    name: "Dereje Hirpa Angasa",
    country: "Ethiopia",
    region: "East Africa",
    organisation: "Oromia Coffee Farmers Cooperatives Union",
    languages: "English",
    bio: "A dedicated leader in organic farming advocacy and one of the founding members of INOFO Africa. Representing Ethiopia and the Oromia Coffee Farmers Cooperatives Union (OCFCU), Dereje has played a pivotal role in shaping the vision and strategic direction of INOFO Africa, ensuring that the voices of organic farmers are heard at national and international levels.",
  },
  {
    name: "Wanjama Daniel",
    country: "Kenya",
    region: "East Africa",
    organisation: "Seed Savers Network Kenya",
    languages: "English",
    bio: "Daniel Wanjama (Seed Savers Network Kenya) champions seed sovereignty and food security in Eastern Africa. He leads initiatives to preserve indigenous seed varieties, strengthen biodiversity, and empower farmers with locally adapted, organic seed systems.",
  },
  {
    name: "UWINGABIRE Marie Louise",
    country: "Rwanda",
    region: "East Africa",
    organisation: "BAHONEZA INDIGENOUS COOPERATIVE",
    languages: "English and French",
    bio: "UWINGABIRE Marie Louise leads BAHONEZA INDIGENOUS COOPERATIVE as the INOFO National Convenor for Rwanda, promoting indigenous farming practices, cooperative development, and women's leadership in agriculture.",
  },
  {
    name: "Brighitta Didas M",
    country: "Tanzania",
    region: "East Africa",
    organisation: "TOAM (Tanzania Organic Agriculture Movement)",
    languages: "English",
    bio: "Brighitta Didas M represents TOAM (Tanzania Organic Agriculture Movement) as the INOFO National Convenor for Tanzania, working to strengthen organic farming networks and advocate for supportive agricultural policies.",
  },
  {
    name: "Akullo Lucy",
    country: "Uganda",
    region: "East Africa",
    organisation: "Lira Organic Horticulture and Grains Cooperative Society",
    languages: "English",
    bio: "Akullo Lucy leads the Lira Organic Horticulture and Grains Cooperative Society in Uganda, promoting organic vegetable and grain production through cooperative structures that benefit smallholder farmers.",
  },
  {
    name: "Manoj Seeborun",
    country: "Mauritius",
    region: "East Africa",
    organisation: "F.A.L.C.O.N Association",
    languages: "French and English",
    bio: "Manoj Seeborun serves as the INOFO National Convenor for Mauritius, leading the F.A.L.C.O.N Association in promoting organic farming and sustainable development initiatives across the island nation.",
  },
  {
    name: "Charles K. Mubanga",
    country: "Zambia",
    region: "Southern Africa",
    organisation: "Mpongwe Bulima Organic Cooperative",
    languages: "English",
    bio: "Charles K. Mubanga (Mpongwe Bulima Cooperative, Zambia) promotes cooperative development and ecological farming practices. He focuses on strengthening farmer cooperatives, advocacy, and policy engagement to improve livelihoods.",
  },
  {
    name: "Busisiwe Mgangxela",
    country: "South Africa",
    region: "Southern Africa",
    organisation: "Eastern Cape Agroecology Farmers Association",
    languages: "English",
    bio: "Agroecology farmer in South Africa using agroforest as a sustainable food system. PGS Pollinator Country Convener for INOFO Member of Task Force INOFO Africa who piloted organizational development of INOFO AFRICA, Passionate about sharing of information about care, health, fairness and ecology for the environment, people and animals including wild life.",
  },
  {
    name: "Neema Kwagwanji Chilalika",
    country: "Mozambique",
    region: "Southern Africa",
    organisation: "Mbetazigone Women's Group",
    languages: "English and Portuguese",
    bio: "I'm a dedicated organic farmer and women's leader in sustainable agriculture, championing eco-friendly practices, and empowering rural communities. I am a farmer leader in Missão da Misericórdia Abrangente em Moçambique (MIMAMO), located at Sanjala, Lichinga city, Niassa Province in Mozambique.",
  },
];
