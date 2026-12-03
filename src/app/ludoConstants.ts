export type BoardTheme =
  | 'classic'
  | 'emerald_felt'
  | 'royal_wood'
  | 'midnight_gold'
  | 'neon_grid'
  | 'space'
  | 'underwater'
  | 'ancient';
export type DiceTheme = 'classic' | 'gold' | 'neon' | 'obsidian';

export interface BoardSkinData {
  id: BoardTheme;
  nameAr: string;
  nameEn: string;
  image: string;
  icon: string;
  price: number;
  previewGradient?: string;
  boardBgCls?: string;
  cellCls?: string;
}

export interface DiceSkinData {
  id: DiceTheme;
  nameAr: string;
  nameEn: string;
  price: number;
  faceCls: string;
  pipCls: string;
  onePipCls: string;
  pipShapeCls: string;
  sheenCls: string;
}

export const BOARD_SKINS: Record<BoardTheme, BoardSkinData> = {
  classic: {
    id: 'classic',
    nameAr: 'الكلاسيكي التقليدي',
    nameEn: 'Classic Traditional',
    image: '/classic_ludo_board.svg',
    icon: '🎨',
    price: 0,
  },
  emerald_felt: {
    id: 'emerald_felt',
    nameAr: 'الزمرد المخملي',
    nameEn: 'Emerald Casino Felt',
    image: '',
    icon: '💎',
    price: 100,
    previewGradient: 'radial-gradient(circle, #065f46 0%, #022c22 100%)',
    boardBgCls: 'bg-[#064e3b] border-2 border-amber-400/70',
    cellCls: 'border border-amber-300/40 bg-[#ecfdf5] rounded-[4px] shadow-[inset_0_1px_2px_rgba(6,78,59,0.15)]',
  },
  royal_wood: {
    id: 'royal_wood',
    nameAr: 'خشب الماهوجني الملكي',
    nameEn: 'Royal Mahogany Wood',
    image: '',
    icon: '🪵',
    price: 180,
    previewGradient: 'linear-gradient(135deg, #78350f 0%, #451a03 55%, #290e02 100%)',
    boardBgCls: 'bg-[#451a03] border-2 border-amber-500/70',
    cellCls: 'border border-amber-700/45 bg-[#fef3c7] rounded-[4px] shadow-[inset_0_1px_2px_rgba(69,26,3,0.18)]',
  },
  midnight_gold: {
    id: 'midnight_gold',
    nameAr: 'الليل الملكي والذهب',
    nameEn: 'Midnight & Gold',
    image: '',
    icon: '🌙',
    price: 260,
    previewGradient: 'radial-gradient(circle, #1e293b 0%, #020617 100%)',
    boardBgCls: 'bg-[#0f172a] border-2 border-amber-400/80',
    cellCls: 'border border-amber-400/45 bg-slate-800/95 rounded-[4px] shadow-[inset_0_0_5px_rgba(251,191,36,0.15)]',
  },
  neon_grid: {
    id: 'neon_grid',
    nameAr: 'شبكة السايبر نيون',
    nameEn: 'Cyber Neon Grid',
    image: '',
    icon: '⚡',
    price: 350,
    previewGradient: 'linear-gradient(135deg, #1e1b4b 0%, #090d16 60%, #0f172a 100%)',
    boardBgCls: 'bg-[#090d1a] border-2 border-cyan-400/80 shadow-[0_0_16px_rgba(34,211,238,0.3)]',
    cellCls: 'border border-cyan-400/45 bg-slate-950/90 rounded-[4px] shadow-[inset_0_0_6px_rgba(34,211,238,0.18)]',
  },
  space: {
    id: 'space',
    nameAr: 'مجرة الكواكب والفضاء',
    nameEn: 'Cosmic Galaxy & Planets',
    image: '/space_board.png',
    icon: '🪐',
    price: 500,
  },
  underwater: {
    id: 'underwater',
    nameAr: 'عالم تحت الماء (المحيط)',
    nameEn: 'Underwater Ocean',
    image: '/board_skin_underwater.jpg',
    icon: '🌊',
    price: 750,
  },
  ancient: {
    id: 'ancient',
    nameAr: 'أساطير الفراعنة والآثار',
    nameEn: 'Ancient Pharaonic Egypt',
    image: '/board_skin_pharaonic.jpg',
    icon: '🏺',
    price: 1000,
  },
};

export const DICE_SKINS: Record<DiceTheme, DiceSkinData> = {
  classic: {
    id: 'classic',
    nameAr: 'العاجي الكلاسيكي',
    nameEn: 'Classic Ivory',
    price: 0,
    faceCls: 'bg-gradient-to-br from-white via-slate-50 to-slate-200 border border-slate-300 border-b-slate-400/90 border-r-slate-300/90',
    pipCls: 'bg-slate-900 shadow-[inset_0_1px_1.5px_rgba(0,0,0,0.8)]',
    onePipCls: 'bg-gradient-to-br from-rose-500 to-rose-700 shadow-[inset_0_1px_2px_rgba(0,0,0,0.5)]',
    pipShapeCls: 'rounded-full',
    sheenCls: 'from-white/50 to-transparent',
  },
  gold: {
    id: 'gold',
    nameAr: 'الذهب الملكي المرصّع',
    nameEn: 'Royal Crown Gold',
    price: 200,
    faceCls: 'bg-[linear-gradient(135deg,#fef9c3_0%,#facc15_38%,#d97706_78%,#92400e_100%)] border border-amber-200 border-b-amber-900 border-r-amber-800 shadow-[0_0_12px_rgba(251,191,36,0.45),inset_0_1px_3px_rgba(255,255,255,0.7)]',
    pipCls: 'bg-gradient-to-br from-amber-950 to-black ring-1 ring-amber-200/60 shadow-[inset_0_1px_2px_rgba(0,0,0,0.9)]',
    onePipCls: 'bg-gradient-to-br from-emerald-400 via-emerald-600 to-emerald-900 ring-1 ring-amber-200 shadow-[0_0_6px_rgba(16,185,129,0.8)]',
    pipShapeCls: 'rounded-full',
    sheenCls: 'from-white/60 via-amber-100/20 to-transparent',
  },
  neon: {
    id: 'neon',
    nameAr: 'كريستال السايبر نيون',
    nameEn: 'Cyber Neon Crystal',
    price: 350,
    faceCls: 'bg-[radial-gradient(circle_at_28%_22%,#1e1b4b_0%,#090d1a_82%)] border border-cyan-400 border-b-cyan-600 border-r-cyan-500 shadow-[0_0_14px_rgba(34,211,238,0.6),inset_0_0_8px_rgba(34,211,238,0.3)]',
    pipCls: 'bg-gradient-to-br from-cyan-200 via-cyan-400 to-sky-500 shadow-[0_0_6px_#22d3ee,0_0_10px_rgba(34,211,238,0.7)]',
    onePipCls: 'bg-gradient-to-br from-fuchsia-300 via-fuchsia-500 to-purple-700 shadow-[0_0_8px_#e879f9]',
    pipShapeCls: 'rounded-[1.5px] rotate-45',
    sheenCls: 'from-cyan-300/25 via-transparent to-fuchsia-500/15',
  },
  obsidian: {
    id: 'obsidian',
    nameAr: 'الأوبسيديان والماس',
    nameEn: 'Obsidian Diamond',
    price: 500,
    faceCls: 'bg-[linear-gradient(145deg,#27272a_0%,#09090b_58%,#18181b_100%)] border border-amber-400/90 border-b-amber-700 border-r-amber-600 shadow-[0_0_14px_rgba(251,191,36,0.38),inset_0_1px_3px_rgba(255,255,255,0.22)]',
    pipCls: 'bg-gradient-to-br from-amber-100 via-yellow-400 to-amber-600 ring-1 ring-amber-200/70 shadow-[0_0_5px_rgba(251,191,36,0.75)]',
    onePipCls: 'bg-gradient-to-br from-rose-400 via-rose-600 to-rose-900 ring-1 ring-amber-300 shadow-[0_0_8px_rgba(244,63,94,0.85)]',
    pipShapeCls: 'rounded-[2px] rotate-45',
    sheenCls: 'from-amber-200/25 via-transparent to-black/30',
  },
};

export interface GiftItem {
  id: string;
  nameAr: string;
  nameEn: string;
  icon: string;
  cost: number;
  category: 'friendly' | 'prank';
  descAr: string;
  sound: 'splat' | 'slap' | 'boom' | 'chime' | 'funny';
}

export const GIFTS_LIST: GiftItem[] = [
  {
    id: 'handshake',
    nameAr: 'مرحبا ومصافحة',
    nameEn: 'Handshake',
    icon: '🤝',
    cost: 10,
    category: 'friendly',
    descAr: 'تحية ترحيب ومصافحة ودية من القلب',
    sound: 'chime',
  },
  {
    id: 'highfive',
    nameAr: '5 هاند (كف)',
    nameEn: 'High Five',
    icon: '✋',
    cost: 15,
    category: 'friendly',
    descAr: 'كف حماسي خمسة وخميسة للمنافس',
    sound: 'chime',
  },
  {
    id: 'flowers',
    nameAr: 'باقة ورد ملكية',
    nameEn: 'Royal Flowers',
    icon: '🌸',
    cost: 20,
    category: 'friendly',
    descAr: 'باقة زهور للتعبير عن الروح الرياضية',
    sound: 'chime',
  },
  {
    id: 'coffee',
    nameAr: 'فنجان قهوة',
    nameEn: 'Arabic Coffee',
    icon: '☕',
    cost: 15,
    category: 'friendly',
    descAr: 'قهوة عربية أصيلة وكرم ضيافة',
    sound: 'chime',
  },
  {
    id: 'crown',
    nameAr: 'تاج الملوك',
    nameEn: 'King Crown',
    icon: '👑',
    cost: 50,
    category: 'friendly',
    descAr: 'تتويج المنافس بتاج الفخامة والملوك',
    sound: 'chime',
  },
  {
    id: 'diamond',
    nameAr: 'ألماسة النصر',
    nameEn: 'Victory Diamond',
    icon: '💎',
    cost: 100,
    category: 'friendly',
    descAr: 'جوهرة أسطورية نادرة للمحترفين',
    sound: 'chime',
  },
  {
    id: 'love',
    nameAr: 'قلوب ومحبة',
    nameEn: 'Hearts Shower',
    icon: '💖',
    cost: 20,
    category: 'friendly',
    descAr: 'أمطار من القلوب والمودة بين الأصدقاء',
    sound: 'chime',
  },
  {
    id: 'egg',
    nameAr: 'ضرب بالبيض',
    nameEn: 'Throw Egg',
    icon: '🥚',
    cost: 15,
    category: 'prank',
    descAr: 'بيضة طائرة تفقس وتلطخ الوجه بصفار البيض!',
    sound: 'splat',
  },
  {
    id: 'slipper',
    nameAr: 'ضرب بالشبشب',
    nameEn: 'Slipper Slap',
    icon: '🩴',
    cost: 20,
    category: 'prank',
    descAr: 'لسعة شبشب أسطورية تهز الشاشة مع صوت رنان!',
    sound: 'slap',
  },
  {
    id: 'tomato',
    nameAr: 'طماطم مفعصة',
    nameEn: 'Squash Tomato',
    icon: '🍅',
    cost: 15,
    category: 'prank',
    descAr: 'طماطم طائرة تنفجر وتتفغص على وجه الخصم!',
    sound: 'splat',
  },
  {
    id: 'bomb',
    nameAr: 'قنبلة متفجرة',
    nameEn: 'Explosive Bomb',
    icon: '💣',
    cost: 30,
    category: 'prank',
    descAr: 'قنبلة موقوتة تنفجر بدخان وصوت انفجار قوي!',
    sound: 'boom',
  },
  {
    id: 'ice',
    nameAr: 'تجميد بالثلج',
    nameEn: 'Ice Freeze',
    icon: '🧊',
    cost: 20,
    category: 'prank',
    descAr: 'كتلة جليدية تجمد الخصم في مكانه مؤقتاً!',
    sound: 'chime',
  },
  {
    id: 'chicken',
    nameAr: 'فرخة تصرخ',
    nameEn: 'Screaming Chicken',
    icon: '🐔',
    cost: 25,
    category: 'prank',
    descAr: 'دجاجة مقالب تصرخ في وجه الخصم بشكل كوميدي!',
    sound: 'funny',
  },
  {
    id: 'fart',
    nameAr: 'ريح محرجة',
    nameEn: 'Poof Wind',
    icon: '💨',
    cost: 10,
    category: 'prank',
    descAr: 'مقلب هواء محرج يثير الضحك!',
    sound: 'funny',
  },
  {
    id: 'boxing',
    nameAr: 'لكمة ملاكمة',
    nameEn: 'Boxing Punch',
    icon: '🥊',
    cost: 25,
    category: 'prank',
    descAr: 'قفاز ملاكمة يطير ويسدد بوكس سريع للمنافس!',
    sound: 'slap',
  },
];

export interface H2HRecord {
  totalMatches: number;
  playerWins: number;
  opponentWins: number;
  byColor: { red?: number; green?: number; yellow?: number; blue?: number };
  streak: number;
  history: Array<{
    id: string;
    date: string;
    winner: 'red' | 'green' | 'blue' | 'yellow';
    winnerName: string;
    playersCount: number;
  }>;
}

export interface RoomWallpaper {
  id: string;
  nameAr: string;
  nameEn: string;
  descAr: string;
  descEn: string;
  image: string;
  icon: string;
  tagAr: string;
  tagEn: string;
  themeGradient: string;
  borderGlow: string;
  textColor: string;
}

export const ROOM_WALLPAPERS: RoomWallpaper[] = [
  {
    id: 'royal_gold',
    nameAr: '🏰 قصر السلاطين والمجلس الملكي (VIP)',
    nameEn: 'Royal Sultan Palace & Majlis',
    descAr: 'فخامة المخمل الأحمر والزخارف الذهبية الملكية مع كراسي الشيوخ والقهوة العربية',
    descEn: 'Luxury crimson velvet with golden royal borders and authentic majlis seating',
    image: '/board_skin_pharaonic.jpg',
    icon: '👑',
    tagAr: 'VIP ملكي',
    tagEn: 'Royal VIP',
    themeGradient: 'from-amber-950/90 via-red-950/80 to-slate-950',
    borderGlow: 'border-amber-400/80 shadow-[0_0_35px_rgba(245,158,11,0.4)]',
    textColor: 'text-amber-300',
  },
  {
    id: 'pharaonic',
    nameAr: '🏺 معبد الفراعنة والكنوز الذهبية',
    nameEn: 'Pharaonic Dynasty & Golden Treasures',
    descAr: 'نقوش الأهرامات ومفتاح الحياة ونهر النيل الخالد تحت بريق الذهب المصري القديم',
    descEn: 'Pyramids, hieroglyphics, sacred ankh, and eternal gold of ancient Egypt',
    image: '/board_skin_pharaonic.jpg',
    icon: '🏺',
    tagAr: 'أساطير فرعونية',
    tagEn: 'Pharaonic',
    themeGradient: 'from-amber-900/90 via-yellow-950/80 to-slate-950',
    borderGlow: 'border-yellow-400/80 shadow-[0_0_35px_rgba(234,179,8,0.4)]',
    textColor: 'text-yellow-300',
  },
  {
    id: 'cosmic',
    nameAr: '🌌 مجرة الكواكب والنيون السيبراني',
    nameEn: 'Cosmic Galaxy & Cyber Nebula',
    descAr: 'سماء الفضاء المظلمة مع سدم النجوم وكواكب بركانية وأضواء النيون الساحرة',
    descEn: 'Deep outer space, cosmic nebulae, glowing celestial rings and neon pulses',
    image: '/board_skin_cosmic.jpg',
    icon: '🪐',
    tagAr: 'خيال علمي وفضاء',
    tagEn: 'Cosmic Cyber',
    themeGradient: 'from-purple-950/90 via-indigo-950/80 to-slate-950',
    borderGlow: 'border-purple-400/80 shadow-[0_0_35px_rgba(168,85,247,0.4)]',
    textColor: 'text-purple-300',
  },
  {
    id: 'underwater',
    nameAr: '🌊 أعماق أطلانطس والمحيط الغارق',
    nameEn: 'Deep Atlantis Oceanic Abyss',
    descAr: 'عالم الشعب المرجانية والغواصات والبلورات المائية مع هدوء أمواج البحر',
    descEn: 'Coral reefs, ancient submerged palaces, glowing aquatic orbs and serene deep blues',
    image: '/board_skin_underwater.jpg',
    icon: '🔱',
    tagAr: 'أعماق البحار',
    tagEn: 'Deep Atlantis',
    themeGradient: 'from-cyan-950/90 via-blue-950/80 to-slate-950',
    borderGlow: 'border-cyan-400/80 shadow-[0_0_35px_rgba(6,182,212,0.4)]',
    textColor: 'text-cyan-300',
  },
  {
    id: 'traditional_cafe',
    nameAr: '☕ مقهى الحارة والقهوة البلدي',
    nameEn: 'Authentic Oriental Ahwa Cafe',
    descAr: 'أجواء الشاي بالنعناع وشيشة العجمي وطاولات الزهر الخشبية وصوت أم كلثوم',
    descEn: 'Warm lanterns, mint tea, wooden backgammon tables and vintage oriental melodies',
    image: '/classic_ludo_board.svg',
    icon: '☕',
    tagAr: 'أجواء القهوة الشعبية',
    tagEn: 'Oriental Ahwa',
    themeGradient: 'from-amber-950/90 via-stone-900/80 to-slate-950',
    borderGlow: 'border-orange-400/80 shadow-[0_0_35px_rgba(249,115,22,0.4)]',
    textColor: 'text-orange-300',
  },
  {
    id: 'ice_kingdom',
    nameAr: '❄️ مملكة الجليد والبلورات الزرقاء',
    nameEn: 'Frost Crystal Ice Citadel',
    descAr: 'قلعة الصقيع والرياح القطبية مع أحجار الياقوت الأزرق وجليد لا يذوب',
    descEn: 'Glacial sapphire throne, frostbound runes, and sparkling eternal icicles',
    image: '/board_skin_ice.jpg',
    icon: '❄️',
    tagAr: 'صقيع وجليد',
    tagEn: 'Frozen Realm',
    themeGradient: 'from-sky-950/90 via-blue-950/80 to-slate-950',
    borderGlow: 'border-sky-400/80 shadow-[0_0_35px_rgba(56,189,248,0.4)]',
    textColor: 'text-sky-300',
  },
  {
    id: 'ancient_temple',
    nameAr: '🏛️ حلبة أساطير التاريخ والفرسان',
    nameEn: 'Ancient Chronicles Arena',
    descAr: 'أعمدة المرمر الرومانية ودروع الفرسان ومدرجات التشجيع الحماسية',
    descEn: 'Colosseum marble pillars, champion shields, and legendary warrior spirits',
    image: '/board_skin_ancient.jpg',
    icon: '⚔️',
    tagAr: 'معارك وبطولات',
    tagEn: 'Historical Arena',
    themeGradient: 'from-stone-900/90 via-zinc-950/80 to-slate-950',
    borderGlow: 'border-amber-300/80 shadow-[0_0_35px_rgba(252,211,77,0.4)]',
    textColor: 'text-amber-200',
  },
  {
    id: 'cyber_arena',
    nameAr: '⚡ صالة النيون والسايبر المستقبلية',
    nameEn: 'Cyberpunk Neon Battleground',
    descAr: 'أضواء الليزر المتوهجة وشاشات الهولوجرام وأصوات التحدي الإلكترونية السريعة',
    descEn: 'Holographic interfaces, laser grids, synthwave pulses and hyper-speed action',
    image: '/space_board.png',
    icon: '⚡',
    tagAr: 'نيون وسايبر',
    tagEn: 'Cyber Arena',
    themeGradient: 'from-emerald-950/90 via-slate-950/80 to-black',
    borderGlow: 'border-emerald-400/80 shadow-[0_0_35px_rgba(52,211,153,0.4)]',
    textColor: 'text-emerald-300',
  },
];

export function getRoomWallpaper(id?: string): RoomWallpaper {
  return ROOM_WALLPAPERS.find((w) => w.id === id) || ROOM_WALLPAPERS[0];
}

export interface PublicLudoRoom {
  id: string;
  nameAr: string;
  nameEn: string;
  hostId?: string;
  hostName: string;
  hostAvatar: string;
  flag: string;
  playerCount: 2 | 4;
  currentPlayers: number;
  spectatorsCount: number;
  entryFee: number;
  prizeAmount: number;
  status: 'waiting' | 'in_game';
  modeType: 'classic' | 'blitz';
  isOpen?: boolean;
  roomLevel?: number;
  bannedIds?: string[];
  backgroundId?: string;
  announcement?: string;
}

export const LUDO_PUBLIC_ROOMS: PublicLudoRoom[] = [
  {
    id: 'room-vip-1',
    nameAr: '🏰 قاعة الملوك الكبرى (VIP)',
    nameEn: 'Grand Kings Hall (VIP)',
    hostName: 'الساحر الملكي',
    hostAvatar: '/laugh_emote.png',
    flag: '🇪🇬',
    playerCount: 4,
    currentPlayers: 3,
    spectatorsCount: 4,
    entryFee: 100,
    prizeAmount: 380,
    status: 'waiting',
    modeType: 'classic',
    backgroundId: 'pharaonic',
    announcement: 'أهلاً بكم في قاعة كبار الشخصيات.. اللعب برهان عالي وبحضور المتفرجين على المايك 👑🎙️',
  },
  {
    id: 'room-blitz-2',
    nameAr: '⚡ تحدي النرد السريع (خاطف)',
    nameEn: 'Blitz Dice Showdown',
    hostName: 'صقر الخليج',
    hostAvatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=Saqr',
    flag: '🇸🇦',
    playerCount: 2,
    currentPlayers: 1,
    spectatorsCount: 2,
    entryFee: 50,
    prizeAmount: 95,
    status: 'waiting',
    modeType: 'blitz',
    backgroundId: 'cosmic',
    announcement: 'سرعة البرق ونرد حاسم.. مواجهة ثنائية مباشرة بدون تردد! ⚡🎲',
  },
  {
    id: 'room-classic-3',
    nameAr: '🎲 مجلس أبطال لودو العربي',
    nameEn: 'Arab Ludo Champions Majlis',
    hostName: 'حنين نورتي',
    hostAvatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=Haneen',
    flag: '🇦🇪',
    playerCount: 4,
    currentPlayers: 4,
    spectatorsCount: 7,
    entryFee: 500,
    prizeAmount: 1900,
    status: 'in_game',
    modeType: 'classic',
    backgroundId: 'underwater',
    announcement: 'مجلس الأخوة والدردشة الطيبة واللعب النظيف.. مرحباً بالجميع 🎙️🤝',
  },
  {
    id: 'room-alex-4',
    nameAr: '🌊 ملتقى الإسكندرية الدولي',
    nameEn: 'Alexandria Shore Arena',
    hostName: 'البرنس المصري',
    hostAvatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=AhmedEG',
    flag: '🇪🇬',
    playerCount: 4,
    currentPlayers: 2,
    spectatorsCount: 3,
    entryFee: 50,
    prizeAmount: 190,
    status: 'waiting',
    modeType: 'classic',
    backgroundId: 'traditional_cafe',
    announcement: 'شاي بنعناع وضحك للصبح على شاطئ البحر.. تفضلوا على الطاولة 🌊☕',
  },
];
