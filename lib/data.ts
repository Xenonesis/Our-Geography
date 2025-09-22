// Historical timeline data
export const timelineData = [
  {
    period: "Ancient Period",
    events: [
      {
        year: "6th century BCE",
        title: "Birth of Gautama Buddha",
        description: "Siddhartha Gautama, who later became Buddha, was born in Lumbini and attained enlightenment in Bodh Gaya, Bihar.",
        category: "Religious",
        image: "/images/buddha-birth.jpg"
      },
      {
        year: "599-527 BCE",
        title: "Lord Mahavira",
        description: "The 24th Tirthankara of Jainism was born in Vaishali, Bihar, and attained moksha in Pawapuri.",
        category: "Religious",
        image: "/images/mahavira.jpg"
      },
      {
        year: "544-492 BCE",
        title: "Haryanka Dynasty",
        description: "Bimbisara established the Haryanka dynasty, making Rajgir (Rajgriha) the capital of Magadha.",
        category: "Political",
        image: "/images/rajgir.jpg"
      },
      {
        year: "321-297 BCE",
        title: "Chandragupta Maurya",
        description: "Founded the Mauryan Empire with guidance from Chanakya (Kautilya), establishing Pataliputra as capital.",
        category: "Political",
        image: "/images/chandragupta.jpg"
      },
      {
        year: "268-232 BCE",
        title: "Emperor Ashoka",
        description: "Ashoka the Great ruled the Mauryan Empire, embracing Buddhism after the Kalinga War.",
        category: "Political",
        image: "/images/ashoka.jpg"
      },
      {
        year: "320-550 CE",
        title: "Gupta Empire",
        description: "The Golden Age of India, with significant contributions to science, mathematics, and literature.",
        category: "Cultural",
        image: "/images/gupta-empire.jpg"
      }
    ]
  },
  {
    period: "Medieval Period",
    events: [
      {
        year: "750-1174 CE",
        title: "Pala Dynasty",
        description: "Buddhist dynasty that ruled Bihar and Bengal, founded Vikramshila University.",
        category: "Political",
        image: "/images/pala-dynasty.jpg"
      },
      {
        year: "1540-1545 CE",
        title: "Sher Shah Suri",
        description: "Afghan ruler who briefly ruled North India, built the Grand Trunk Road and administrative reforms.",
        category: "Political",
        image: "/images/sher-shah.jpg"
      }
    ]
  },
  {
    period: "Modern Period",
    events: [
      {
        year: "1885-1963",
        title: "Dr. Rajendra Prasad",
        description: "First President of India, born in Ziradei, Bihar, key figure in Indian independence movement.",
        category: "Political",
        image: "/images/rajendra-prasad.jpg"
      },
      {
        year: "1902-1979",
        title: "Jayaprakash Narayan",
        description: "Socialist leader and activist, led the JP Movement against corruption and authoritarianism.",
        category: "Political",
        image: "/images/jayaprakash-narayan.jpg"
      }
    ]
  }
];

// Heritage sites data
export const heritageSites = [
  {
    id: "mahabodhi",
    name: "Mahabodhi Temple Complex",
    location: "Bodh Gaya",
    type: "UNESCO World Heritage Site",
    significance: "Site where Gautama Buddha attained enlightenment",
    description: "The Mahabodhi Temple Complex is a sacred Buddhist site where Prince Siddhartha attained enlightenment and became Buddha around 531 BCE. The temple houses the sacred Bodhi Tree under which Buddha meditated.",
    images: [
      "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800",
      "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800"
    ],
    established: "531 BCE",
    features: [
      "Sacred Bodhi Tree",
      "Mahabodhi Temple (50m high)",
      "Vajrasana (Diamond Throne)",
      "Walking meditation area",
      "Various monasteries"
    ],
    visitingHours: "5:00 AM - 9:00 PM",
    entryFee: "Free",
    nearestRailway: "Gaya Junction (17 km)",
    nearestAirport: "Gaya Airport (12 km)"
  },
  {
    id: "nalanda",
    name: "Nalanda Mahavihara",
    location: "Nalanda",
    type: "UNESCO World Heritage Site",
    significance: "Remains of the world's oldest university",
    description: "Nalanda was an ancient center of higher learning that operated from 427 to 1197 CE. It was one of the world's first residential universities, attracting students from across Asia.",
    images: [
      "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800",
      "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800"
    ],
    established: "427 CE",
    features: [
      "Monastery ruins",
      "Ancient library remains",
      "Lecture halls",
      "Meditation chambers",
      "Archaeological museum"
    ],
    visitingHours: "9:00 AM - 5:00 PM",
    entryFee: "₹25 (Indians), ₹300 (Foreigners)",
    nearestRailway: "Rajgir (12 km)",
    nearestAirport: "Patna Airport (90 km)"
  },
  {
    id: "rajgir",
    name: "Rajgir",
    location: "Rajgir",
    type: "Ancient Capital",
    significance: "First capital of Magadha Empire",
    description: "Rajgir was the ancient capital of the Magadha Empire and holds great significance in Buddhism and Jainism. It's surrounded by hills and contains many historical and religious sites.",
    images: [
      "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800",
      "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800"
    ],
    established: "6th century BCE",
    features: [
      "Vulture Peak (Griddhakuta)",
      "Hot springs",
      "Cyclopean walls",
      "Japanese Temple",
      "Rope way to Ratnagiri Hill"
    ],
    visitingHours: "6:00 AM - 6:00 PM",
    entryFee: "₹30 (Indians), ₹300 (Foreigners)",
    nearestRailway: "Rajgir Railway Station",
    nearestAirport: "Patna Airport (105 km)"
  },
  {
    id: "vaishali",
    name: "Vaishali",
    location: "Vaishali",
    type: "Ancient Republic",
    significance: "Birthplace of Lord Mahavira and first republic",
    description: "Vaishali is historically significant as the birthplace of Lord Mahavira and as one of the world's first republics. It was also an important place in Buddha's life.",
    images: [
      "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800",
      "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800"
    ],
    established: "6th century BCE",
    features: [
      "Ashoka Pillar",
      "Buddha Stupa",
      "Ananda Stupa",
      "Archaeological Museum",
      "Coronation Tank"
    ],
    visitingHours: "9:00 AM - 5:00 PM",
    entryFee: "₹15 (Indians), ₹200 (Foreigners)",
    nearestRailway: "Hajipur Junction (55 km)",
    nearestAirport: "Patna Airport (60 km)"
  }
];

// Cultural elements data
export const culturalElements = [
  {
    id: "madhubani",
    name: "Madhubani Painting",
    category: "Art",
    description: "Traditional Mithila art form characterized by intricate patterns and vibrant colors, often depicting mythological themes.",
    origin: "Mithila region",
    significance: "UNESCO recognized folk art",
    characteristics: [
      "Natural dyes and pigments",
      "Geometric patterns",
      "Mythological themes",
      "Religious motifs",
      "Nature-inspired designs"
    ],
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800",
    practitioners: "Predominantly women artists",
    modernRelevance: "International recognition and commercial success"
  },
  {
    id: "chhath",
    name: "Chhath Puja",
    category: "Festival",
    description: "Ancient Hindu festival dedicated to Sun God (Surya) and his consort, celebrated with great devotion in Bihar.",
    origin: "Ancient Vedic traditions",
    significance: "Most important festival of Bihar",
    characteristics: [
      "Four-day celebration",
      "River/water body worship",
      "Strict fasting",
      "Standing in water",
      "Folk songs (Chhath Geet)"
    ],
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800",
    period: "October/November (Kartik month)",
    modernRelevance: "Celebrated globally by Bihari diaspora"
  },
  {
    id: "bidesia",
    name: "Bidesia",
    category: "Theatre",
    description: "Folk theatre form created by Bhikhari Thakur, addressing social issues through drama and music.",
    origin: "Created by Bhikhari Thakur",
    significance: "Social reform through art",
    characteristics: [
      "Social commentary",
      "Folk music integration",
      "Rural themes",
      "Comic elements",
      "Moral messages"
    ],
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800",
    themes: "Migration, social justice, women's rights",
    modernRelevance: "Still performed in rural areas"
  }
];

// Prominent personalities data
export const personalities = [
  {
    id: "buddha",
    name: "Gautama Buddha",
    period: "563-483 BCE",
    category: "Religious Leader",
    significance: "Founder of Buddhism, attained enlightenment in Bihar",
    description: "Prince Siddhartha Gautama, later known as Buddha, attained enlightenment under the Bodhi tree in Bodh Gaya, Bihar. His teachings form the foundation of Buddhism.",
    achievements: [
      "Founded Buddhism",
      "Delivered first sermon in Sarnath",
      "Established Sangha (monastic community)",
      "Taught the Four Noble Truths",
      "Developed the Eightfold Path"
    ],
    birthPlace: "Lumbini (now in Nepal)",
    connectionToBihar: "Attained enlightenment in Bodh Gaya",
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400",
    legacy: "Buddhism spread across Asia and globally"
  },
  {
    id: "mahavira",
    name: "Lord Mahavira",
    period: "599-527 BCE",
    category: "Religious Leader",
    significance: "24th Tirthankara of Jainism",
    description: "Vardhamana Mahavira was born in Vaishali, Bihar, and became the 24th and last Tirthankara of Jainism. He attained moksha in Pawapuri, Bihar.",
    achievements: [
      "Revitalized Jainism",
      "Taught non-violence (Ahimsa)",
      "Established Jain principles",
      "Founded Jain community",
      "Promoted equality"
    ],
    birthPlace: "Vaishali, Bihar",
    connectionToBihar: "Born in Vaishali, attained moksha in Pawapuri",
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400",
    legacy: "Jainism principles influence modern environmental and ethical thinking"
  },
  {
    id: "chanakya",
    name: "Chanakya (Kautilya)",
    period: "350-275 BCE",
    category: "Political Philosopher",
    significance: "Ancient Indian teacher, philosopher, and royal advisor",
    description: "Chanakya was a teacher at Takshashila, philosopher, and the chief advisor to Chandragupta Maurya. He authored the Arthashastra.",
    achievements: [
      "Authored Arthashastra",
      "Guided Chandragupta Maurya",
      "Established Mauryan Empire",
      "Developed political strategies",
      "Created administrative systems"
    ],
    birthPlace: "Takshashila",
    connectionToBihar: "Established Mauryan capital at Pataliputra",
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400",
    legacy: "His political and economic ideas are studied worldwide"
  },
  {
    id: "rajendra-prasad",
    name: "Dr. Rajendra Prasad",
    period: "1885-1963",
    category: "Political Leader",
    significance: "First President of India",
    description: "Born in Ziradei, Bihar, Dr. Rajendra Prasad was a lawyer, Indian independence activist, and the first President of India.",
    achievements: [
      "First President of India",
      "Key freedom fighter",
      "Lawyer and scholar",
      "Constitutional Assembly member",
      "Bharat Ratna recipient"
    ],
    birthPlace: "Ziradei, Bihar",
    connectionToBihar: "Born and raised in Bihar",
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400",
    legacy: "Remembered as a simple, dedicated leader who served India with distinction"
  }
];

// Educational institutions data
export const educationalInstitutions = [
  {
    id: "nalanda-university",
    name: "Nalanda University",
    period: "427-1197 CE",
    type: "Ancient University",
    significance: "World's first residential university",
    description: "Nalanda was an ancient center of higher learning that attracted students and scholars from across Asia. It was known for its rigorous academic standards and vast library.",
    subjects: [
      "Buddhism and Buddhist Philosophy",
      "Hindu Philosophy",
      "Logic and Debate",
      "Mathematics and Astronomy",
      "Medicine",
      "Grammar and Literature"
    ],
    features: [
      "Residential campus",
      "Vast library (Dharmaganja)",
      "International student body",
      "Scholarly debates",
      "Research facilities"
    ],
    notableScholars: [
      "Nagarjuna",
      "Aryadeva",
      "Asanga",
      "Vasubandhu",
      "Dharmakirti"
    ],
    decline: "Destroyed by Bakhtiyar Khalji in 1197 CE",
    modernRevival: "New Nalanda University established in 2010",
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800"
  },
  {
    id: "vikramshila",
    name: "Vikramshila University",
    period: "783-1203 CE",
    type: "Ancient University",
    significance: "Premier center for Tantric Buddhism",
    description: "Founded by King Dharmapala of the Pala dynasty, Vikramshila was one of the three most important Buddhist universities of ancient India.",
    subjects: [
      "Tantric Buddhism",
      "Philosophy",
      "Grammar",
      "Metaphysics",
      "Indian logic",
      "Spiritual practices"
    ],
    features: [
      "Specialized in Tantric studies",
      "Six gates with specific subjects",
      "International recognition",
      "Scholarly traditions",
      "Debate culture"
    ],
    notableScholars: [
      "Atisha Dipankara",
      "Naropa",
      "Santipa",
      "Vagishwarakirti"
    ],
    location: "Bhagalpur district, Bihar",
    decline: "Destroyed during Muslim invasions",
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800"
  }
];