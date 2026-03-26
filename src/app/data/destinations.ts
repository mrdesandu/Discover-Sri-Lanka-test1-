export interface Destination {
  id: number;
  name: string;
  district: string;
  category: string;
  image: string;
  description: string;
  isHiddenGem: boolean;
}

export const destinations: Destination[] = [
  {
    id: 1,
    name: "Diyaluma Falls",
    district: "Badulla",
    category: "Waterfalls",
    image: "https://images.unsplash.com/photo-1715528967461-944793c34723?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxTcmklMjBMYW5rYSUyMHdhdGVyZmFsbCUyMHRyb3BpY2FsfGVufDF8fHx8MTc3NDUxNzYwNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "Diyaluma Falls is the second-highest waterfall in Sri Lanka, standing at 220 meters. Located in the Koslanda area, this stunning cascade offers breathtaking views and natural pools at the top where visitors can swim. The journey to the top involves a scenic hike through tea plantations and forest areas. The falls are most impressive during the monsoon season when water flow is at its peak. It's a perfect spot for nature lovers and adventure seekers looking to explore Sri Lanka's less-visited natural wonders.",
    isHiddenGem: true,
  },
  {
    id: 2,
    name: "Yapahuwa Rock Fortress",
    district: "Kurunegala",
    category: "Temples",
    image: "https://images.unsplash.com/photo-1642866575552-9dcade23f139?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxTcmklMjBMYW5rYSUyMHRlbXBsZSUyMGFuY2llbnR8ZW58MXx8fHwxNzc0NTE3NjA3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "Yapahuwa served as the capital of Sri Lanka in the 13th century and is renowned for its remarkable stone stairway. The fortress features intricate carvings and sculptures that showcase ancient Sinhalese architecture. The climb to the top rewards visitors with panoramic views of the surrounding countryside. At the base, you'll find a museum displaying artifacts discovered at the site. This lesser-known historical monument offers a glimpse into Sri Lanka's rich cultural heritage without the crowds found at more popular sites.",
    isHiddenGem: true,
  },
  {
    id: 3,
    name: "Tangalle Beach",
    district: "Hambantota",
    category: "Beaches",
    image: "https://images.unsplash.com/photo-1743612644527-973add670a32?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxTcmklMjBMYW5rYSUyMGJlYWNoJTIwY29hc3RsaW5lfGVufDF8fHx8MTc3NDUxNzYwN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "Tangalle is a peaceful coastal town on Sri Lanka's southern coast, known for its pristine beaches and laid-back atmosphere. The area features several secluded coves and bays with golden sand and crystal-clear waters. It's an ideal location for swimming, snorkeling, and watching sea turtles during nesting season. The town itself maintains a traditional charm with local fishing boats dotting the shoreline. Unlike the more touristy beach destinations, Tangalle offers an authentic and tranquil beach experience.",
    isHiddenGem: true,
  },
  {
    id: 4,
    name: "Lipton's Seat",
    district: "Badulla",
    category: "Hill Country",
    image: "https://images.unsplash.com/photo-1607427733180-97d73ed27fe1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxTcmklMjBMYW5rYSUyMHRlYSUyMHBsYW50YXRpb24lMjBoaWxsc3xlbnwxfHx8fDE3NzQ1MTc2MDh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "Lipton's Seat is a viewpoint located at 1,970 meters above sea level in the Haputale mountains. Named after Sir Thomas Lipton, who used to survey his tea empire from this spot, it offers 360-degree views of the surrounding tea estates and mountains. On clear days, you can see up to seven provinces of Sri Lanka. The best time to visit is early morning to witness a spectacular sunrise above the clouds. The area is still relatively undiscovered by mass tourism, making it a perfect hidden gem for photography enthusiasts and nature lovers.",
    isHiddenGem: true,
  },
  {
    id: 5,
    name: "Sinharaja Forest",
    district: "Ratnapura",
    category: "Nature",
    image: "https://images.unsplash.com/photo-1569670380686-85f045c172cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxTcmklMjBMYW5rYSUyMGp1bmdsZSUyMGZvcmVzdCUyMG5hdHVyZXxlbnwxfHx8fDE3NzQ1MTc2MDh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "Sinharaja Forest Reserve is a UNESCO World Heritage Site and Sri Lanka's last viable area of primary tropical rainforest. This biodiversity hotspot is home to numerous endemic species of plants, birds, and animals. Guided treks through the forest offer opportunities to spot rare wildlife including the Sri Lanka blue magpie and purple-faced langur. The forest plays a crucial role in soil conservation and watershed protection. Despite its UNESCO status, it remains one of Sri Lanka's less-visited natural attractions, offering an authentic wilderness experience.",
    isHiddenGem: true,
  },
  {
    id: 6,
    name: "Ambuluwawa Tower",
    district: "Kandy",
    category: "Viewpoints",
    image: "https://images.unsplash.com/photo-1580635849305-4399d586ac5c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxTcmklMjBMYW5rYSUyMG1vdW50YWluJTIwcGVha3xlbnwxfHx8fDE3NzQ1MTc2MDh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "Ambuluwawa is a biodiversity complex located on Ambuluwawa mountain in Gampola. The site features a unique multi-religious temple complex and a striking spiral tower that rises to 3,567 feet above sea level. The narrow spiral staircase leading to the top is an adventure in itself, offering increasingly spectacular views with each step. From the summit, visitors can enjoy 360-degree views of the surrounding mountain ranges and valleys. The complex also houses beautiful gardens with diverse plant species and walking paths.",
    isHiddenGem: true,
  },
];

export const categories = [
  "All",
  "Waterfalls",
  "Temples",
  "Beaches",
  "Hill Country",
  "Nature",
  "Viewpoints",
];
