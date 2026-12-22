export enum EVENT_ERROR_REASON_ENUM {
  animalMustBeACow = 'animal-must-be-a-cow',
  animalTooYoung = 'animal-too-young',
  animalInsemenatedAtEventDate = 'animal-insemenated-at-event-date',
  animalInVWPForEventDate = 'animal-in-VWP-for-event-date',
  animalInDryForEventDate = 'animal-in-dry-for-event-date',
  eventsBeforeShouldBeInsemOrRecheck = 'event-before-shouldbe-osem-or-recheck',
  tooEarlyToRecheckAfterInsemenation = 'too-early-to-recheck-after-insemenation',

  recheckMustbeBefore = 'recheck-must-be-before',
  recheckMustbePregnant = 'recheck-must-be-pregnant',
  tooEarlyToDry = 'too-early-to-dry',
  noDryAfterFirstInsemenation = 'no-dry-after-first-insemenation',

  dryMustBeBefore = 'dry-must-be-before',
  tooEarlyLateToDry = 'too-early-to-late-dry',
  noLateDryAfterFirstInsemenation = 'no-late-dry-after-first-insemenation',

  lateDryMustBeBeforeCalving = 'late-dry-must-be-before-calving',
  dryMustBeBeforeLateDryForCalving = 'dry-must-be-before-late-dry-for-calving',
  animalNotInCalvingPeriod = 'animal-not-in-calving-period',
  statusNotAllowed = 'animal-status-not-allowed',
}

export enum EVENT_GROUPS {
  lifecycle = 'lifecycle', // Жизненный цикл
  veterinary = 'veterinary', // Медицина (лечение, прививки)
  movement = 'movement', // Перемещения
  other = 'other', // Другие
}

export enum EVENT_EXEC_STATUS_ENUM {
  waiting = 'waiting',
  done = 'done',
  cancel = 'cancel',
  block = 'block',
}

export enum TRANSFEROUT_TYPES_ENUM {
  transferOut = 'transferOut',
  died = 'died',
}

/** @deprecated Use DISPOSAL_REASON_CODE_ENUM; kept for events stored before the disposal reason dictionary. */
export enum TRANSFEROUT_REASON_ENUM {
  leikoz = 'leikoz', // Лейкоз
  tuberkulez = 'tuberkulez', // Туберкулез
  klostirikoz = 'klostirikoz', // Клостридиоз
  nekrobacilez = 'nekrobacilez', // Некробациллез
  aktinomikoz = 'aktinomikoz', // Актиномикоз)
  ginekologic = 'ginekologic', // Гинекологические заболевания
  metabolicDisorders = 'metabolicDisorders', // Нарушения обмена веществ
  Infertility = 'infertility', // Бесплодие
  udderDiseases = 'udderDiseases', // Болезни вымени
  lameness = 'lameness', // Хромота
  breedingSales = 'breedingSales', // Племпродажа
  salesToThePublic = 'salesToThePublic', // Продажа населению
  theft = 'theft', // Кража
  dead = 'dead', // сдохла
}

export enum DISEASES_ENUM {
  PREVENTION = 'prevention', // Профилактика
  VACCTINATION = 'vaccination', // Вакцинация
  MASTITIS = 'mastitis', // Мастит
  METRITIS = 'metritis', // Метрит
  PARESIS = 'paresis', // Парез
  TEMPERATURE = 'temperature', // Температура
  ABOMASUM_DISPLACEMENT = 'abomasum_displacement', // Смещение сычуга
  LAMENESS = 'lameness', // Хромота
  INJURY = 'injury', // Травма
  DEHORNING = 'dehorning', // Обезроживание
  METABOLIC_DISEASE = 'metabolic disease', // Нарушение обмена веществ
  DIARRHEA = 'diarrhea', // Диарея
  ATONY = 'atony', // Атония
  PNEUMONIA = 'pneumonia', // Пневмония
  TYMPANY = 'tympany', // Тимпания
  HEALTHY = 'healthy', // Здорова
  KETOSIS = 'ketosis', // Кетоз
  CONJUNCTEVITIS = 'conjunctevitis', // Коньюктевит
  DIPEPSIA = 'dipepsia', // Дипепсия
  SYNCHRONIZATION = 'synchronization', // Синхронизация
  OTHER = 'other', // Иное
  NAVEL_DISEASE = 'navel_disease', // Болезнь пупка
}

export enum MEDMETHOD_ENUM {
  SUBCUTANEOUSLY = 'subcutaneously', // подкожно
  NASALLY = 'nasally', // нозально
  INTRAMUSCULARLY = 'intramuscularly', // внутримышечно
  INTRACISTERNALLY = 'intracesternally', // внутрицестернально
  ORALLY = 'orally', // орально
  INTRAVENOUSLY = 'intravenously', // внутривенно
  INTRAUTERINE = 'intrauterine', // внутриматочно
  INTRAVAGINALLY = 'intravaginally', // внутривагинально
  TOPICALLY = 'topically', // наружно
  OPHTHALMICALLY = 'ophthalmically', // в глаз
  PROCEDURE = 'procedure', // манипуляция
}

export enum PROTOCOL_STATUS_ENUM {
  active = 'active', // можно назначать
  disabled = 'disabled', // нельзя назначать, история сохраняется
}

/** Status of a worklist plan (worklist_plan.planStatus). */
export enum WORKLIST_PLAN_STATUS_ENUM {
  active = 'active', // план собирает животных и виден в ленте
  disabled = 'disabled', // отменён пользователем или список удалён; строки и события сохраняются
}

export enum EVENT_TYPES_ENUM {
  calving = 'calving', // ОТЕЛ ----- addTocalendar
  recheck = 'recheck', // ПЕРЕПРОВЕРИТЬ * ----- addTocalendar
  ohota = 'ohota', // ОХОТА ----- addTocalendar
  insemenation = 'insemenation', // ОСЕМЕНЕНИЕ *
  perevod = 'perevod', // ПЕРЕВОД
  suhostoi = 'suhostoi', //'СУХОСТОЙ ----- addTocalendar
  abort = 'abort', // АБОРТ
  neosem = 'neosem', // НЕОСЕМ (БРАК) *
  prodazha = 'prodazha', // ПРОДАЖА ----- addTocalendar
  // pala = 'pala', // ПАЛА ----- addTocalendar
  // obrKopit = 'obrKopit', // ОБРАБОТКА КОПЫТ
  pozSuhostoi = 'pozSuhostoi', // ПОЗСУХОСТОЙ
  biometry = 'biometry',
  // sinchronizatsia = 'sinchronizatsia', // СИНХРОНИЗАЦИЯ
  transferOut = 'transferOut', // выбытие
  treatment = 'treatment', // лечение
  diagnosis = 'diagnosis', // диагноз
  exam = 'exam', // осмотр

  retagging = 'retagging', // перебирковка
  changeGroup = 'changeGroup', // смена группы
}

/**
 * The group of every event type. A Record, so a new EVENT_TYPES_ENUM value without a group
 * does not compile. Key order sets the order inside EVENT_BY_GROUPS lists.
 */
export const EVENT_GROUP_BY_TYPE: Record<EVENT_TYPES_ENUM, EVENT_GROUPS> = {
  [EVENT_TYPES_ENUM.ohota]: EVENT_GROUPS.lifecycle,
  [EVENT_TYPES_ENUM.insemenation]: EVENT_GROUPS.lifecycle,
  [EVENT_TYPES_ENUM.recheck]: EVENT_GROUPS.lifecycle,
  [EVENT_TYPES_ENUM.suhostoi]: EVENT_GROUPS.lifecycle,
  [EVENT_TYPES_ENUM.pozSuhostoi]: EVENT_GROUPS.lifecycle,
  [EVENT_TYPES_ENUM.abort]: EVENT_GROUPS.lifecycle,
  [EVENT_TYPES_ENUM.neosem]: EVENT_GROUPS.lifecycle,
  [EVENT_TYPES_ENUM.calving]: EVENT_GROUPS.lifecycle,
  [EVENT_TYPES_ENUM.treatment]: EVENT_GROUPS.veterinary,
  [EVENT_TYPES_ENUM.diagnosis]: EVENT_GROUPS.veterinary,
  [EVENT_TYPES_ENUM.exam]: EVENT_GROUPS.veterinary,
  [EVENT_TYPES_ENUM.perevod]: EVENT_GROUPS.movement,
  [EVENT_TYPES_ENUM.changeGroup]: EVENT_GROUPS.movement,
  [EVENT_TYPES_ENUM.transferOut]: EVENT_GROUPS.movement, // выбытие
  [EVENT_TYPES_ENUM.prodazha]: EVENT_GROUPS.movement,
  [EVENT_TYPES_ENUM.biometry]: EVENT_GROUPS.other,
  [EVENT_TYPES_ENUM.retagging]: EVENT_GROUPS.other,
};

/**
 * Whether a type can be planned on a saved working list. A Record, so a new
 * EVENT_TYPES_ENUM value must decide. Calving, abort, neosem and legacy prodazha
 * are lifecycle facts, not planned work; an exam is asked for by the events feed.
 */
export const EVENT_PLANNABLE_BY_TYPE: Record<EVENT_TYPES_ENUM, boolean> = {
  [EVENT_TYPES_ENUM.calving]: false,
  [EVENT_TYPES_ENUM.recheck]: true,
  [EVENT_TYPES_ENUM.ohota]: true,
  [EVENT_TYPES_ENUM.insemenation]: true,
  [EVENT_TYPES_ENUM.perevod]: true,
  [EVENT_TYPES_ENUM.suhostoi]: true,
  [EVENT_TYPES_ENUM.abort]: false,
  [EVENT_TYPES_ENUM.neosem]: false,
  [EVENT_TYPES_ENUM.prodazha]: false,
  [EVENT_TYPES_ENUM.pozSuhostoi]: true,
  [EVENT_TYPES_ENUM.biometry]: true,
  [EVENT_TYPES_ENUM.transferOut]: true,
  [EVENT_TYPES_ENUM.treatment]: true,
  [EVENT_TYPES_ENUM.diagnosis]: true,
  [EVENT_TYPES_ENUM.exam]: false,
  [EVENT_TYPES_ENUM.retagging]: true,
  [EVENT_TYPES_ENUM.changeGroup]: true,
};

/** Why an animal is examined (`exam` event). `noHeat` is for cows only; the consumer checks it. */
export enum EXAM_REASON_ENUM {
  noHeat = 'noHeat', // нет охоты
  other = 'other', // другое
}

/** Result of an exam; which results a reason allows is EXAM_RESULTS_BY_REASON. */
export enum EXAM_RESULT_ENUM {
  normal = 'normal', // без отклонений
  noCycle = 'noCycle', // нет цикла
  cyst = 'cyst', // киста яичника
  inHeat = 'inHeat', // сейчас в охоте
  pregnant = 'pregnant', // возможно стельная
  disease = 'disease', // найдена болезнь
  other = 'other', // другое
  problem = 'problem', // найдено отклонение
}

/** Results allowed for each exam reason, in the order of the form. */
export const EXAM_RESULTS_BY_REASON: Record<EXAM_REASON_ENUM, EXAM_RESULT_ENUM[]> = {
  [EXAM_REASON_ENUM.noHeat]: [
    EXAM_RESULT_ENUM.normal,
    EXAM_RESULT_ENUM.noCycle,
    EXAM_RESULT_ENUM.cyst,
    EXAM_RESULT_ENUM.inHeat,
    EXAM_RESULT_ENUM.pregnant,
    EXAM_RESULT_ENUM.disease,
    EXAM_RESULT_ENUM.other,
  ],
  [EXAM_REASON_ENUM.other]: [EXAM_RESULT_ENUM.normal, EXAM_RESULT_ENUM.problem],
};

/** Results that need a comment: the reason `other` needs one for every result. */
export const EXAM_RESULTS_WITH_COMMENT: EXAM_RESULT_ENUM[] = [
  EXAM_RESULT_ENUM.other,
  EXAM_RESULT_ENUM.problem,
];

/** Results whose next step is another event on the exam day, so they take no next exam date. */
export const EXAM_RESULTS_WITHOUT_NEXT_DATE: EXAM_RESULT_ENUM[] = [
  EXAM_RESULT_ENUM.inHeat,
  EXAM_RESULT_ENUM.pregnant,
];

/** Days after the exam day a next exam may be planned on: from 1 to this. */
export const EXAM_NEXT_DATE_MAX_DAYS = 180;

/** Event types a plan may use, in EVENT_TYPES_ENUM order. */
export const PLANNABLE_EVENT_TYPES = Object.values(EVENT_TYPES_ENUM).filter(
  (type) => EVENT_PLANNABLE_BY_TYPE[type],
);

/** Event types a plan may not use, in EVENT_TYPES_ENUM order. */
export const NON_PLANNABLE_EVENT_TYPES = Object.values(EVENT_TYPES_ENUM).filter(
  (type) => !EVENT_PLANNABLE_BY_TYPE[type],
);

/** Event types of each group, in EVENT_GROUP_BY_TYPE order. */
export const EVENT_BY_GROUPS = Object.values(EVENT_GROUPS).reduce(
  (result, group) => ({
    ...result,
    [group]: (Object.keys(EVENT_GROUP_BY_TYPE) as EVENT_TYPES_ENUM[]).filter(
      (type) => EVENT_GROUP_BY_TYPE[type] === group,
    ),
  }),
  {} as Record<EVENT_GROUPS, EVENT_TYPES_ENUM[]>,
);

export enum TRANSFER_REASON_CATEGORY_ENUM {
  repro = 'repro', // репродукция
  health = 'health', // здоровье
  prod = 'prod', // продуктивность
  young = 'young', // молодняк
  org = 'org', // организационные
}

// Standard reasons of perevod / changeGroup events, labelled on the frontend by code
export enum TRANSFER_REASON_CODE_ENUM {
  dryoff = 'dryoff', // запуск
  closeup = 'closeup', // подготовка к отёлу
  calved = 'calved', // после отёла
  freshEnd = 'freshEnd', // окончание новотельного периода
  sync = 'sync', // синхронизация / осеменение
  treat = 'treat', // лечение
  lame = 'lame', // хромота / обработка копыт
  withdraw = 'withdraw', // молоко в отбраковку (каренция)
  recover = 'recover', // выздоровление
  quarantine = 'quarantine', // карантин
  yield = 'yield', // по уровню удоя
  ration = 'ration', // смена рациона
  wean = 'wean', // отъём телят
  heifer = 'heifer', // нетель в дойное стадо
  site = 'site', // перевод на другую площадку
  reorg = 'reorg', // переформирование групп
  space = 'space', // нехватка мест
  other = 'other', // другое (нужен комментарий)
}

export const TRANSFER_REASON_CODE_CATEGORY: Record<
  TRANSFER_REASON_CODE_ENUM,
  TRANSFER_REASON_CATEGORY_ENUM
> = {
  [TRANSFER_REASON_CODE_ENUM.dryoff]: TRANSFER_REASON_CATEGORY_ENUM.repro,
  [TRANSFER_REASON_CODE_ENUM.closeup]: TRANSFER_REASON_CATEGORY_ENUM.repro,
  [TRANSFER_REASON_CODE_ENUM.calved]: TRANSFER_REASON_CATEGORY_ENUM.repro,
  [TRANSFER_REASON_CODE_ENUM.freshEnd]: TRANSFER_REASON_CATEGORY_ENUM.repro,
  [TRANSFER_REASON_CODE_ENUM.sync]: TRANSFER_REASON_CATEGORY_ENUM.repro,
  [TRANSFER_REASON_CODE_ENUM.treat]: TRANSFER_REASON_CATEGORY_ENUM.health,
  [TRANSFER_REASON_CODE_ENUM.lame]: TRANSFER_REASON_CATEGORY_ENUM.health,
  [TRANSFER_REASON_CODE_ENUM.withdraw]: TRANSFER_REASON_CATEGORY_ENUM.health,
  [TRANSFER_REASON_CODE_ENUM.recover]: TRANSFER_REASON_CATEGORY_ENUM.health,
  [TRANSFER_REASON_CODE_ENUM.quarantine]: TRANSFER_REASON_CATEGORY_ENUM.health,
  [TRANSFER_REASON_CODE_ENUM.yield]: TRANSFER_REASON_CATEGORY_ENUM.prod,
  [TRANSFER_REASON_CODE_ENUM.ration]: TRANSFER_REASON_CATEGORY_ENUM.prod,
  [TRANSFER_REASON_CODE_ENUM.wean]: TRANSFER_REASON_CATEGORY_ENUM.young,
  [TRANSFER_REASON_CODE_ENUM.heifer]: TRANSFER_REASON_CATEGORY_ENUM.young,
  [TRANSFER_REASON_CODE_ENUM.site]: TRANSFER_REASON_CATEGORY_ENUM.org,
  [TRANSFER_REASON_CODE_ENUM.reorg]: TRANSFER_REASON_CATEGORY_ENUM.org,
  [TRANSFER_REASON_CODE_ENUM.space]: TRANSFER_REASON_CATEGORY_ENUM.org,
  [TRANSFER_REASON_CODE_ENUM.other]: TRANSFER_REASON_CATEGORY_ENUM.org,
};

export enum DISPOSAL_REASON_CATEGORY_ENUM {
  health = 'health', // незаразные болезни и травмы
  infect = 'infect', // инфекционные болезни
  zoo = 'zoo', // зоотехнические причины
  sale = 'sale', // продажа
  other = 'other', // прочее
}

// Коды стандартных причин выбытия; коды TRANSFEROUT_REASON_ENUM сохранены
export enum DISPOSAL_REASON_CODE_ENUM {
  respiratory = 'respiratory', // Болезни органов дыхания
  calvingInjury = 'calvingInjury', // Новотел / родовые травмы
  abomasumDisplacement = 'abomasumDisplacement', // Смещение сычуга
  lameness = 'lameness', // Болезни конечностей (хромота)
  injury = 'injury', // Травма
  hipInjury = 'hipInjury', // Растяжение / ТБС
  metabolicDisorders = 'metabolicDisorders', // Нарушение обмена веществ
  udderDiseases = 'udderDiseases', // Болезни и травмы вымени
  circulatory = 'circulatory', // Болезни органов кровообращения
  digestive = 'digestive', // Болезни ЖКТ
  ginekologic = 'ginekologic', // Гинекологические заболевания
  leikoz = 'leikoz', // Лейкоз
  tuberkulez = 'tuberkulez', // Туберкулёз
  klostirikoz = 'klostirikoz', // Клостридиоз
  nekrobacilez = 'nekrobacilez', // Некробактериоз
  aktinomikoz = 'aktinomikoz', // Актиномикоз
  zooCull = 'zooCull', // Зоотехнический брак
  infertility = 'infertility', // Воспроизводство (бесплодие)
  lowYield = 'lowYield', // Низкая продуктивность
  salesToThePublic = 'salesToThePublic', // Продажа населению
  breedingSales = 'breedingSales', // Племпродажа
  theft = 'theft', // Кража
  other = 'other', // Другое
  dead = 'dead', // Сдохла (устаревшая, заменена типом «Падёж»)
}

export const DISPOSAL_REASON_CODE_CATEGORY: Record<
  DISPOSAL_REASON_CODE_ENUM,
  DISPOSAL_REASON_CATEGORY_ENUM
> = {
  [DISPOSAL_REASON_CODE_ENUM.respiratory]: DISPOSAL_REASON_CATEGORY_ENUM.health,
  [DISPOSAL_REASON_CODE_ENUM.calvingInjury]: DISPOSAL_REASON_CATEGORY_ENUM.health,
  [DISPOSAL_REASON_CODE_ENUM.abomasumDisplacement]: DISPOSAL_REASON_CATEGORY_ENUM.health,
  [DISPOSAL_REASON_CODE_ENUM.lameness]: DISPOSAL_REASON_CATEGORY_ENUM.health,
  [DISPOSAL_REASON_CODE_ENUM.injury]: DISPOSAL_REASON_CATEGORY_ENUM.health,
  [DISPOSAL_REASON_CODE_ENUM.hipInjury]: DISPOSAL_REASON_CATEGORY_ENUM.health,
  [DISPOSAL_REASON_CODE_ENUM.metabolicDisorders]: DISPOSAL_REASON_CATEGORY_ENUM.health,
  [DISPOSAL_REASON_CODE_ENUM.udderDiseases]: DISPOSAL_REASON_CATEGORY_ENUM.health,
  [DISPOSAL_REASON_CODE_ENUM.circulatory]: DISPOSAL_REASON_CATEGORY_ENUM.health,
  [DISPOSAL_REASON_CODE_ENUM.digestive]: DISPOSAL_REASON_CATEGORY_ENUM.health,
  [DISPOSAL_REASON_CODE_ENUM.ginekologic]: DISPOSAL_REASON_CATEGORY_ENUM.health,
  [DISPOSAL_REASON_CODE_ENUM.leikoz]: DISPOSAL_REASON_CATEGORY_ENUM.infect,
  [DISPOSAL_REASON_CODE_ENUM.tuberkulez]: DISPOSAL_REASON_CATEGORY_ENUM.infect,
  [DISPOSAL_REASON_CODE_ENUM.klostirikoz]: DISPOSAL_REASON_CATEGORY_ENUM.infect,
  [DISPOSAL_REASON_CODE_ENUM.nekrobacilez]: DISPOSAL_REASON_CATEGORY_ENUM.infect,
  [DISPOSAL_REASON_CODE_ENUM.aktinomikoz]: DISPOSAL_REASON_CATEGORY_ENUM.infect,
  [DISPOSAL_REASON_CODE_ENUM.zooCull]: DISPOSAL_REASON_CATEGORY_ENUM.zoo,
  [DISPOSAL_REASON_CODE_ENUM.infertility]: DISPOSAL_REASON_CATEGORY_ENUM.zoo,
  [DISPOSAL_REASON_CODE_ENUM.lowYield]: DISPOSAL_REASON_CATEGORY_ENUM.zoo,
  [DISPOSAL_REASON_CODE_ENUM.salesToThePublic]: DISPOSAL_REASON_CATEGORY_ENUM.sale,
  [DISPOSAL_REASON_CODE_ENUM.breedingSales]: DISPOSAL_REASON_CATEGORY_ENUM.sale,
  [DISPOSAL_REASON_CODE_ENUM.theft]: DISPOSAL_REASON_CATEGORY_ENUM.other,
  [DISPOSAL_REASON_CODE_ENUM.other]: DISPOSAL_REASON_CATEGORY_ENUM.other,
  [DISPOSAL_REASON_CODE_ENUM.dead]: DISPOSAL_REASON_CATEGORY_ENUM.other,
};

export enum DISPOSAL_REASON_OUTCOME_ENUM {
  sold = 'sold', // животное продано
  theft = 'theft', // животное украдено
}

// Исход стандартной причины задаёт статус животного; у остальных причин исхода нет
export const DISPOSAL_REASON_CODE_OUTCOME: Partial<
  Record<DISPOSAL_REASON_CODE_ENUM, DISPOSAL_REASON_OUTCOME_ENUM>
> = {
  [DISPOSAL_REASON_CODE_ENUM.salesToThePublic]: DISPOSAL_REASON_OUTCOME_ENUM.sold,
  [DISPOSAL_REASON_CODE_ENUM.breedingSales]: DISPOSAL_REASON_OUTCOME_ENUM.sold,
  [DISPOSAL_REASON_CODE_ENUM.theft]: DISPOSAL_REASON_OUTCOME_ENUM.theft,
};
