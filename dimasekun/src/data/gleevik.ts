export interface GleevikWord {
  word: string;
  meaning: string;
  pronunciation: string;
}

export interface GleevikLetter {
  letter: string;
  pronunciation: string;
  comment: string;
}

export const gleevikAlphabet: GleevikLetter[] = [
  { letter: "A", pronunciation: "A", comment: "как в русском и латинице" },
  { letter: "Б", pronunciation: "Б", comment: "как в русском или украинском" },
  { letter: "C", pronunciation: "Ц/С", comment: "как в латинице" },
  { letter: "S", pronunciation: "С", comment: "как в русском языке" },
  { letter: "D", pronunciation: "Д", comment: "латинская D" },
  { letter: "E", pronunciation: "Е", comment: "как русское Е" },
  { letter: "Ё", pronunciation: "Ё", comment: "как в русском" },
  { letter: "F", pronunciation: "Ф", comment: "латинское F" },
  { letter: "G", pronunciation: "Ґ", comment: "украинское Ґ, читается как 'Г' твердо" },
  { letter: "H", pronunciation: "Х", comment: "латинское H читается как 'Х'" },
  { letter: "І", pronunciation: "И", comment: "белорусско-украинская І" },
  { letter: "J", pronunciation: "Й", comment: "латинская J как украинский Й" },
  { letter: "K", pronunciation: "К", comment: "как русская К и латинская K" },
  { letter: "L", pronunciation: "Л", comment: "русская Л" },
  { letter: "M", pronunciation: "М", comment: "латинская M" },
  { letter: "N", pronunciation: "Н", comment: "латинская N" },
  { letter: "O", pronunciation: "О", comment: "как везде" },
  { letter: "Ö", pronunciation: "Ё", comment: "немецкая Ö" },
  { letter: "П", pronunciation: "П", comment: "русская П" },
  { letter: "R", pronunciation: "Р", comment: "русская Р и латинская R" },
  { letter: "Т", pronunciation: "Т", comment: "латинская T" },
  { letter: "U", pronunciation: "У", comment: "как везде" },
  { letter: "Ў", pronunciation: "У", comment: "белорусская Ў, как короткое У" },
  { letter: "V", pronunciation: "В", comment: "латинская V" },
  { letter: "W", pronunciation: "В", comment: "немецкая/английская W" },
  { letter: "X", pronunciation: "КС", comment: "латинское X" },
  { letter: "Y", pronunciation: "Ы", comment: "латинская Y" },
  { letter: "Z", pronunciation: "З", comment: "латинская Z" },
  { letter: "Ч", pronunciation: "Cz", comment: "польско-белорусская Ч" },
  { letter: "Ш", pronunciation: "Sz", comment: "польская Sz" },
  { letter: "Щ", pronunciation: "Sch", comment: "немецкая Sch" },
  { letter: "ß", pronunciation: "СС", comment: "немецкая ß" },
  { letter: "Ю", pronunciation: "Ju", comment: "латинское Ju" },
  { letter: "Я", pronunciation: "Ja", comment: "латинское Ja" }
];

export const gleevikWords: GleevikWord[] = [
  // Базовые слова
  { word: "Varo", meaning: "Да", pronunciation: "Варо" },
  { word: "Nayn", meaning: "Нет", pronunciation: "Найн" },
  { word: "Luma", meaning: "Привет", pronunciation: "Лума" },
  { word: "Foras", meaning: "Пока", pronunciation: "Форас" },
  { word: "Virno", meaning: "Как дела?", pronunciation: "Вирно" },
  { word: "Alles", meaning: "Все, Любые", pronunciation: "Аллес" },
  { word: "Nohton", meaning: "Теперь", pronunciation: "Нохтон" },
  { word: "Dasot", meaning: "Это", pronunciation: "Дасот" },
  { word: "Stela", meaning: "Хорошо", pronunciation: "Стела" },
  { word: "Breta", meaning: "Плохо", pronunciation: "Брета" },
  
  // Природа
  { word: "Solvi", meaning: "Солнце", pronunciation: "Сольви" },
  { word: "Kerna", meaning: "Огонь", pronunciation: "Керна" },
  { word: "Latro", meaning: "Вода", pronunciation: "Латро" },
  { word: "Miko", meaning: "Еда", pronunciation: "Мико" },
  { word: "Drevo", meaning: "Лес", pronunciation: "Древо" },
  { word: "Flow", meaning: "Цветок", pronunciation: "Флоу" },
  { word: "Rina", meaning: "Река", pronunciation: "Рина" },
  { word: "Zorla", meaning: "Гора", pronunciation: "Зорла" },
  { word: "Plaver", meaning: "Море", pronunciation: "Плавер" },
  { word: "Strina", meaning: "Дорога", pronunciation: "Стрина" },
  { word: "Krola", meaning: "Камень", pronunciation: "Крола" },
  { word: "Zenna", meaning: "Небо", pronunciation: "Зенна" },
  
  // Люди и отношения
  { word: "Branto", meaning: "Друг", pronunciation: "Бранто" },
  { word: "Vira", meaning: "Враг", pronunciation: "Вира" },
  { word: "Sevir", meaning: "Мир", pronunciation: "Севир" },
  { word: "Taren", meaning: "Война", pronunciation: "Тарен" },
  { word: "Kardo", meaning: "Сердце", pronunciation: "Кардо" },
  { word: "Lutri", meaning: "Глаз", pronunciation: "Лутри" },
  { word: "Xorma", meaning: "Рот", pronunciation: "Хорма" },
  { word: "Zudro", meaning: "Нога", pronunciation: "Зудро" },
  { word: "Piro", meaning: "Рука", pronunciation: "Пиро" },
  { word: "Skati", meaning: "Голова", pronunciation: "Скати" },
  
  // Время
  { word: "Lonto", meaning: "Сон", pronunciation: "Лонто" },
  { word: "Bemis", meaning: "Ночь", pronunciation: "Бемис" },
  { word: "Terio", meaning: "День", pronunciation: "Терио" },
  { word: "Malto", meaning: "Утро", pronunciation: "Мальто" },
  { word: "Versa", meaning: "Вечер", pronunciation: "Верса" },
  { word: "Korta", meaning: "Время", pronunciation: "Корта" },
  
  // Состояния
  { word: "Greda", meaning: "Пламя", pronunciation: "Греда" },
  { word: "Xalar", meaning: "Дождь", pronunciation: "Халар" },
  { word: "Misli", meaning: "Снег", pronunciation: "Мисли" },
  { word: "Farzo", meaning: "Ветер", pronunciation: "Фарзо" },
  { word: "Lira", meaning: "Земля", pronunciation: "Лира" },
  { word: "Svota", meaning: "Сила", pronunciation: "Свота" },
  
  // Оружие и защита
  { word: "Kelmo", meaning: "Щит", pronunciation: "Келмо" },
  { word: "Straig", meaning: "Меч", pronunciation: "Страйг" },
  { word: "Loftar", meaning: "Стрела", pronunciation: "Лофтар" },
  { word: "Grano", meaning: "Кровь", pronunciation: "Грано" },
  { word: "Fean", meaning: "Смех", pronunciation: "Феан" },
  { word: "Tirgo", meaning: "Плач", pronunciation: "Тирго" },
  
  // Общество
  { word: "Barga", meaning: "Страна", pronunciation: "Барга" },
  { word: "Rovin", meaning: "Город", pronunciation: "Ровин" },
  { word: "Lotes", meaning: "Деревня", pronunciation: "Лотес" },
  { word: "Junder", meaning: "Мост", pronunciation: "Юндер" },
  { word: "Skvari", meaning: "Путь", pronunciation: "Сквари" },
  { word: "Forn", meaning: "Смерть", pronunciation: "Форн" },
  { word: "Zutro", meaning: "Жизнь", pronunciation: "Зутро" },
  { word: "Tirlis", meaning: "Любовь", pronunciation: "Тирлис" },
  { word: "Felia", meaning: "Радость", pronunciation: "Фелия" },
  { word: "Garst", meaning: "Гнев", pronunciation: "Гарст" },
  
  // Власть
  { word: "Somar", meaning: "Князь", pronunciation: "Сомар" },
  { word: "Gravo", meaning: "Император", pronunciation: "Граво" },
  { word: "Xeldo", meaning: "Король", pronunciation: "Хельдо" },
  { word: "Puma", meaning: "Деньги", pronunciation: "Пума" },
  { word: "Vilto", meaning: "Золото", pronunciation: "Вильто" },
  
  // Боевые термины
  { word: "Livaro", meaning: "Борьба", pronunciation: "Ливаро" },
  { word: "Grotis", meaning: "Стражник", pronunciation: "Гротис" },
  { word: "Skvor", meaning: "Вор", pronunciation: "Сквор" },
  { word: "Pamir", meaning: "Пленник", pronunciation: "Памир" },
  { word: "Brolla", meaning: "Убийца", pronunciation: "Бролла" },
  { word: "Fuscar", meaning: "Защита", pronunciation: "Фускар" },
  { word: "Frido", meaning: "Свобода", pronunciation: "Фридо" },
  { word: "Bramis", meaning: "Захват", pronunciation: "Брамис" },
  { word: "Lavter", meaning: "Бой", pronunciation: "Лавтер" },
  { word: "Trakta", meaning: "Поход", pronunciation: "Тракта" },
  { word: "Skvit", meaning: "Штурм", pronunciation: "Сквит" },
  { word: "Morsa", meaning: "Осада", pronunciation: "Морса" },
  { word: "Vertin", meaning: "Удар", pronunciation: "Вертин" },
  
  // Абоба-специфичные
  { word: "Vardis", meaning: "Великая победа", pronunciation: "Вардис" },
  { word: "Kramvi", meaning: "Путь героя", pronunciation: "Крамви" },
  { word: "Foltar", meaning: "Великая армия", pronunciation: "Фольтар" },
  { word: "Likvar", meaning: "Меч судьбы", pronunciation: "Ликвар" },
  { word: "Hail", meaning: "Слава", pronunciation: "Хайль" },
  { word: "Treslav", meaning: "Великая слава", pronunciation: "Треслав" },
  { word: "Velas", meaning: "Победа", pronunciation: "Велас" },
  { word: "Trampo", meaning: "Проигрыш", pronunciation: "Трампо" }
];

export const translateToGleevik = (text: string): string => {
  const wordMap: Record<string, string> = {
    "да": "Varo",
    "нет": "Nayn",
    "привет": "Luma",
    "пока": "Foras",
    "солнце": "Solvi",
    "огонь": "Kerna",
    "вода": "Latro",
    "еда": "Miko",
    "лес": "Drevo",
    "друг": "Branto",
    "враг": "Vira",
    "война": "Taren",
    "мир": "Sevir",
    "смерть": "Forn",
    "жизнь": "Zutro",
    "любовь": "Tirlis",
    "свобода": "Frido",
    "победа": "Velas",
    "слава": "Hail"
  };
  
  const lowerText = text.toLowerCase();
  return wordMap[lowerText] || text;
};
