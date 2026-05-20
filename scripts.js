const menuButton = document.querySelector("[data-menu-toggle]");
const menu = document.querySelector("[data-menu]");
const modal = document.querySelector("[data-partner-modal]");
const openModalButtons = document.querySelectorAll("[data-open-partner]");
const closeModalButton = document.querySelector("[data-close-partner]");
const programTabs = document.querySelector("[data-program-tabs]");
const programList = document.querySelector("[data-program-list]");
const speakersGrid = document.querySelector("[data-speakers-grid]");
const countdowns = document.querySelectorAll("[data-countdown]");
const featureAccordions = document.querySelectorAll("[data-accordion]");

const speakers = [
  {
    name: "Ксения Собчак",
    role: "Журналист и телеведущая",
    image: "https://static.tildacdn.com/tild3561-6138-4361-a430-626530643266/sobchak.png",
  },
  {
    name: "Джон Россман",
    role: "ex Топ менеджер Amazon",
    image: "https://static.tildacdn.com/tild3731-6434-4937-a563-613264353861/Person_picture.png",
    live: true,
  },
  {
    name: "Марат Шайхетдинов",
    role: "Основатель Clickise, TgConf и CPC Forum",
    image: "https://static.tildacdn.com/tild6132-6534-4838-b639-323730356134/photo.png",
  },
  {
    name: "Максим Спиридонов",
    role: "Основатель платформы Нетология, серийный технологический предприниматель с опытом 20+ лет",
    image: "https://static.tildacdn.com/tild3563-3039-4362-b835-366335343063/photo.png",
  },
  {
    name: "Антон Ланцов",
    role: "Автор Telegram-Канала Рыжий М.",
    image: "https://static.tildacdn.com/tild6163-6634-4132-b830-373936376237/photo.png",
  },
  {
    name: "Георгий Лобушкин",
    role: "Медиаменеджер, автор канала Лобушкин, Лобушкин молнит и шоу ВлобушкинЪ",
    image: "https://static.tildacdn.com/tild3934-3662-4363-a130-353337353861/Frame_1_1_1.png",
  },
  {
    name: "Артем Цветков",
    role: "Коммерческий директор «Нескучные Финансы»",
    image: "https://static.tildacdn.com/tild6536-6138-4236-a263-303335326162/photo.png",
  },
  {
    name: "Алексей Успешный",
    role: "Совладелец постинга AnyPost",
    image: "https://static.tildacdn.com/tild6261-3839-4865-b330-626366663539/photo.png",
  },
  {
    name: "Феликс Зинатуллин",
    role: "СЕО Церебро Таргет",
    image: "https://static.tildacdn.com/tild6135-3436-4131-b835-636462623765/DSC02374_1_1.png",
  },
  {
    name: "Антон Петроченков",
    role: "CEO Convert Monster. 1500+ проектов.",
    image: "https://static.tildacdn.com/tild3535-3466-4337-b131-363663396565/_.png",
  },
  {
    name: "Ксения Баушева",
    role: "Руководитель блока внешних коммуникаций сети каналов Новости Москвы",
    image: "https://static.tildacdn.com/tild3738-3637-4638-b130-386166623265/_.png",
  },
  {
    name: "Олег Егоров",
    role: "CMO Flowwow",
    image: "https://static.tildacdn.com/tild3163-3336-4439-a561-386463663561/_.png",
  },
  {
    name: "Денис Сметнёв",
    role: "сооснователь Skyeng & маркетингового агентства uForce, академический директор магистратуры Бизнес-школы МФТИ",
    image: "https://static.tildacdn.com/tild6332-3031-4464-b239-636439633736/photo.png",
  },
  {
    name: "Алёна Руменко",
    role: "Менеджер YouTube-канала Skyeng",
    image: "https://static.tildacdn.com/tild6161-3435-4461-a138-313733616438/_.png",
  },
  {
    name: "Виктория Гузенко",
    role: "Руководитель SMM&IM в Купере",
    image: "https://static.tildacdn.com/tild3731-6162-4363-a230-333963373833/_.png",
  },
  {
    name: "Лиза Филатова",
    role: "Старший менеджер по инфлюенс маркетингу",
    image: "https://static.tildacdn.com/tild6565-3633-4266-a230-353931666531/telegram-cloud-docum.png",
  },
  {
    name: "Артур Саркисян",
    role: "Генеральный директор Calltouch",
    image: "https://static.tildacdn.com/tild6135-3964-4564-b339-333837373133/_.png",
  },
  {
    name: "Никита Зорин",
    role: "Директор по операционному маркетингу RUTUBE и PREMIER",
    image: "https://static.tildacdn.com/tild6234-3163-4763-b762-323137616332/_.png",
  },
  {
    name: "Антон Попов",
    role: "Руководитель направления по работе с блогерами, Яндекс Реклама",
    image: "https://static.tildacdn.com/tild6631-6330-4332-b539-373734323436/_.png",
  },
  {
    name: "Мария Опритова",
    role: "Руководитель продукта Яндекс Ритм",
    image: "https://static.tildacdn.com/tild3663-6133-4331-b431-393037333937/_.png",
  },
  {
    name: "Алексей Дощинский",
    role: "CPO Teleport.ru. Эксперт по аналитике и автоматизации контента и рекламы",
    image: "https://static.tildacdn.com/tild3364-3831-4636-b336-343737616165/_.png",
  },
  {
    name: "Семён Гадаев",
    role: "Заместитель руководителя отдела маркетинга компании Salebot",
    image: "https://static.tildacdn.com/tild3934-3461-4761-b031-626465393738/_.png",
  },
  {
    name: "Валентин Панченко",
    role: "Head of Digital Marketing в «Медиалогии»",
    image: "https://static.tildacdn.com/tild3335-6532-4466-a337-363032303565/_.png",
  },
  {
    name: "Анастасия Девятых",
    role: "СМО Lapochka Drinks",
    image: "https://static.tildacdn.com/tild3731-3731-4035-b162-623238653764/_.png",
  },
  {
    name: "Дарья Щурик",
    role: "Ex Product Owner Revolut / Head of Product Ozon Global",
    image: "https://static.tildacdn.com/tild3365-6132-4133-b536-343037643836/_.png",
  },
  {
    name: "Кирилл Жаворонков",
    role: "ex-СМО Skillbox // Geekbrains // Ситимобил // Сбер",
    image: "https://static.tildacdn.com/tild6438-3861-4834-a339-633731346366/_.png",
  },
  {
    name: "Евгений Чудов",
    role: "MAX-каналы с аудиторией 1,6 млн+ подписчиков",
    image: "https://static.tildacdn.com/tild6532-6635-4166-b735-383561666331/photo.png",
  },
  {
    name: "Ильяна Левина",
    role: "Стратегический партнер международной компании МЕТТА",
    image: "https://static.tildacdn.com/tild6630-6234-4533-b066-643339623235/_.png",
  },
  {
    name: "Александр Адов",
    role: "Руководитель отдела развития отношений Publish media",
    image: "https://static.tildacdn.com/tild6262-3663-4237-b035-346335366232/_.png",
  },
  {
    name: "Юлия Костина",
    role: "Руководитель направления перфоманс-маркетинга в финансовом маркетплейсе Сравни",
    image: "https://static.tildacdn.com/tild6335-3665-4264-a238-656636393963/_.png",
  },
  {
    name: "Борис Синдянкин",
    role: "8 лет опыта в контекстной рекламе. Автор канала «Несносный Дед Pro — Яндекс Директ»",
    image: "https://static.tildacdn.com/tild3631-6334-4137-b438-323131653866/_.png",
  },
  {
    name: "Владимир Сургай",
    role: "Приглашенный преподаватель ВШЭ по digital-маркетингу. Собрал коммьюнити из 6000 маркетологов",
    image: "https://static.tildacdn.com/tild3430-3339-4437-b964-376633613038/_.png",
  },
  {
    name: "Никита Катасонов",
    role: "Эксперт по контекстной рекламе, аналитике, performance-маркетингу",
    image: "https://static.tildacdn.com/tild3433-3863-4734-b361-633735373931/_.png",
  },
  {
    name: "Сергей Стрелкин",
    role: "CEO Oohdesk",
    image: "https://static.tildacdn.com/tild6334-6466-4336-b463-383563346430/photo.png",
  },
  {
    name: "Максим Оганов",
    role: "Основатель агентства Oganov.Digital, ментор агентств, автор подкаста «Прибыльный digital»",
    image: "https://static.tildacdn.com/tild3230-3936-4735-b331-643862663639/oganov.png",
  },
  {
    name: "Олег Шестаков",
    role: "Founder & CEO Rush Agency",
    image: "https://static.tildacdn.com/tild3636-6437-4563-a635-333364633931/photo.png",
  },
  {
    name: "Дмитрий Негодин",
    role: "Head of platform TGCast Аналитика",
    image: "https://static.tildacdn.com/tild3039-3232-4663-b761-326663663063/_.png",
  },
  {
    name: "Иван Ларцев",
    role: "Предприниматель, основатель платформы B2BHELP. Эксперт по Авито с 2015 г.",
    image: "https://static.tildacdn.com/tild6439-6265-4534-a661-336461396566/_.png",
  },
  {
    name: "Владимир Лоцманов",
    role: "Маркетолог-практик, автор стратегий многих российских компаний и брендов",
    image: "https://static.tildacdn.com/tild6163-3865-4337-b666-633362316534/lotsmanov.png",
  },
  {
    name: "Дмитрий Форман",
    role: "Digital-директор компании «Самолёт»",
    image: "https://static.tildacdn.com/tild3230-6366-4764-a634-653032353938/photo.png",
  },
  {
    name: "Анна Борисова",
    role: "Автор ТГ-канала «Есть контакт» и основатель агентства AB Comm по подбору креативных специалистов",
    image: "https://static.tildacdn.com/tild6263-6265-4362-b930-663238363630/IMG_9516_1_2.png",
  },
  {
    name: "Светлана Сугацкая",
    role: "Директор по маркетингу «Глобал Дент»",
    image: "https://static.tildacdn.com/tild3763-3830-4337-a266-306262333331/telegram-cloud-photo.png",
  },
  {
    name: "Антон Власов",
    role: "co-founder клуба директоров агентств Галера и агентства «Белый Квадрат»",
    image: "https://static.tildacdn.com/tild6631-3437-4465-a631-373631393265/00047_1_1.png",
  },
  {
    name: "Влад Силантьев",
    role: "Со-владелец Telescope и Clickise",
    image: "https://static.tildacdn.com/tild6466-3564-4431-a364-333138303738/photo.png",
  },
  {
    name: "Анна Иванова",
    role: "Таргетолог и teamlead команды по трафику в Clickise",
    image: "https://static.tildacdn.com/tild6565-3333-4435-b634-363534343039/photo.png",
  },
  {
    name: "Антон Карпов",
    role: "Креативный директор «Ёбидоёби»",
    image: "https://static.tildacdn.com/tild3832-6332-4166-a436-373230373532/_.png",
  },
  {
    name: "Антон Истомин",
    role: "Маркетолог-практик с опытом 11+ лет. Автор проекта «ADSкий Яндекс Директ»",
    image: "https://static.tildacdn.com/tild6433-3032-4538-b238-393964353865/_.png",
  },
  {
    name: "Валерий Курземнек",
    role: "Директор по маркетингу онлайн-университета «Зерокодер»",
    image: "https://static.tildacdn.com/tild3639-6361-4934-b438-356564623166/_.png",
  },
  {
    name: "Максим Попов",
    role: "Селлер на маркетплейсах РФ, Узбекистана и Вьетнама с выручкой 700 млн+/месяц",
    image: "https://static.tildacdn.com/tild3732-6165-4134-a262-616462616335/_.png",
  },
  {
    name: "Кристина Строкань",
    role: "Автор популярного TG канала «Курятник. Все о продвижении на маркетплейсах.»",
    image: "https://static.tildacdn.com/tild3533-6238-4839-b132-363134643832/_.png",
  },
  {
    name: "Ольга Маркина",
    role: "Руководитель направления digital продаж в МегаФон таргет",
    image: "https://static.tildacdn.com/tild3261-6434-4130-a366-633265313338/_.png",
  },
  {
    name: "Тимур Меджидов",
    role: "Руководитель производства контента, дизайна и ивентов Roistat",
    image: "https://static.tildacdn.com/tild3662-3165-4535-b430-373964646633/photo.png",
  },
  {
    name: "Тома Суворова",
    role: "Школа продвижения ВКонтакте «Томат»",
    image: "https://static.tildacdn.com/tild6266-3364-4239-a362-366563316563/photo.png",
  },
  {
    name: "Дмитрий Ледовских",
    role: "Эксперт по использованию нейросетей для бизнеса",
    image: "https://static.tildacdn.com/tild3433-3934-4437-b261-663532646332/_.png",
  },
  {
    name: "Дмитрий Гапоненко",
    role: "Креативный директор Студии Чижова",
    image: "https://static.tildacdn.com/tild3933-6132-4333-b039-343936623039/_.png",
  },
  {
    name: "Александр Бушмакин",
    role: "заместитель коммерческого директора, Спортс",
    image: "https://static.tildacdn.com/tild3732-3963-4032-a538-653963633965/_.png",
  },
  {
    name: "Влад Шевченко",
    role: "Директор по цифровому маркетингу и продажам в 100балльном репетиторе",
    image: "https://static.tildacdn.com/tild3236-6563-4938-b964-636566616536/_.png",
  },
  {
    name: "Скоро в программе",
    role: "Новые спикеры",
    image: "https://static.tildacdn.com/tild6365-3036-4231-b339-386461386665/photo.png",
  },
];

const speakerDefaultBackdrop = "https://static.tildacdn.com/tild6135-6433-4361-a132-663162363966/speakers.png";

const speakerVisuals = {
  "Ксения Собчак": { backdrop: "https://static.tildacdn.com/tild6532-6364-4434-a630-646565656338/_.png" },
  "Джон Россман": { backdrop: "https://static.tildacdn.com/tild6532-6364-4434-a630-646565656338/_.png", badge: { image: "https://static.tildacdn.com/tild3839-6662-4630-a330-626431303637/photo.svg", width: 75 } },
  "Марат Шайхетдинов": { backdrop: "https://static.tildacdn.com/tild6165-6464-4132-b039-633161613066/speakers_2.png", badge: { image: "https://static.tildacdn.com/tild3463-3436-4337-b462-626164353830/photo.png", width: 106 } },
  "Максим Спиридонов": { badge: { image: "https://static.tildacdn.com/tild6436-6164-4166-b339-353666623632/photo.svg", width: 114 } },
  "Антон Ланцов": { badge: { image: "https://static.tildacdn.com/tild3762-3963-4363-b737-353462373963/photo.png", width: 106 } },
  "Георгий Лобушкин": { badge: { image: "https://static.tildacdn.com/tild6562-3636-4336-b231-666536326232/Frame_2087325460.png", width: 99 } },
  "Алексей Успешный": { badge: { image: "https://static.tildacdn.com/tild3764-3565-4536-a364-613236663938/photo.png", width: 47 } },
  "Феликс Зинатуллин": { badge: { image: "https://static.tildacdn.com/tild3862-3064-4338-b861-313362306465/photo.png", width: 103 } },
  "Антон Петроченков": { badge: { image: "https://static.tildacdn.com/tild3235-6134-4264-a436-353835653937/_.svg", width: 81 } },
  "Ксения Баушева": { badge: { image: "https://static.tildacdn.com/tild6130-6436-4663-a665-363837353761/_.png", width: 106 } },
  "Олег Егоров": { badge: { image: "https://static.tildacdn.com/tild3265-6237-4064-b034-616561306331/photo.png", width: 93 } },
  "Денис Сметнёв": { backdrop: "https://static.tildacdn.com/tild6165-6464-4132-b039-633161613066/speakers_2.png", badge: { image: "https://static.tildacdn.com/tild6639-3431-4961-b635-343231306432/photo.svg", width: 97 } },
  "Алёна Руменко": { backdrop: "https://static.tildacdn.com/tild6165-6464-4132-b039-633161613066/speakers_2.png", badge: { image: "https://static.tildacdn.com/tild6639-3431-4961-b635-343231306432/photo.svg", width: 97 } },
  "Виктория Гузенко": { backdrop: "https://static.tildacdn.com/tild6165-6464-4132-b039-633161613066/speakers_2.png", badge: { image: "https://static.tildacdn.com/tild3931-3061-4038-b136-646262323964/photo.svg", width: 100 } },
  "Лиза Филатова": { backdrop: "https://static.tildacdn.com/tild6165-6464-4132-b039-633161613066/speakers_2.png", badge: { image: "https://static.tildacdn.com/tild3931-3061-4038-b136-646262323964/photo.svg", width: 100 } },
  "Артур Саркисян": { backdrop: "https://static.tildacdn.com/tild6165-6464-4132-b039-633161613066/speakers_2.png", badge: { image: "https://static.tildacdn.com/tild6536-6435-4565-b164-343138346632/photo.svg", width: 89 } },
  "Никита Зорин": { badge: { image: "https://static.tildacdn.com/tild3064-6162-4564-b765-653435386139/photo.svg", width: 99 } },
  "Антон Попов": { badge: { image: "https://static.tildacdn.com/tild6362-6239-4835-b764-643139383663/_.svg", width: 142 } },
  "Мария Опритова": { badge: { image: "https://static.tildacdn.com/tild6664-3339-4436-b036-623461656566/photo.svg", width: 68 } },
  "Алексей Дощинский": { badge: { image: "https://static.tildacdn.com/tild3961-6263-4637-b930-323162313732/photo.svg", width: 89 } },
  "Семён Гадаев": { badge: { image: "https://static.tildacdn.com/tild3435-6431-4530-b830-393633623166/_.svg", width: 78 } },
  "Валентин Панченко": { badge: { image: "https://static.tildacdn.com/tild3465-6564-4661-b564-616631356536/photo.svg", width: 112 } },
  "Анастасия Девятых": { badge: { image: "https://static.tildacdn.com/tild6131-3863-4562-a166-333266376437/photo.svg", width: 87 } },
  "Дарья Щурик": { badge: { image: "https://static.tildacdn.com/tild3539-3361-4166-b634-666366646531/photo.svg", width: 125 } },
  "Кирилл Жаворонков": { badge: { image: "https://static.tildacdn.com/tild6365-6563-4232-a662-313866373537/photo.svg", width: 150 } },
  "Ильяна Левина": { badge: { image: "https://static.tildacdn.com/tild3266-3435-4932-b038-316563383230/photo.png", width: 150 } },
  "Александр Адов": { badge: { image: "https://static.tildacdn.com/tild3363-6433-4239-a231-323266323165/photo.svg", width: 79 } },
  "Юлия Костина": { badge: { image: "https://static.tildacdn.com/tild3830-6430-4737-a637-326366393765/photo.svg", width: 113 } },
  "Борис Синдянкин": { badge: { image: "https://static.tildacdn.com/tild6331-6561-4637-b530-326131636534/photo.png", width: 149 } },
  "Владимир Сургай": { badge: { image: "https://static.tildacdn.com/tild6133-6134-4638-a536-303564643735/photo.svg", width: 93 } },
  "Никита Катасонов": { badge: { image: "https://static.tildacdn.com/tild6166-3139-4662-a238-663866313063/photo.svg", width: 74 } },
  "Сергей Стрелкин": { badge: { image: "https://static.tildacdn.com/tild3066-6637-4835-b839-383637303732/oohdesk.svg", width: 90 } },
  "Максим Оганов": { badge: { image: "https://static.tildacdn.com/tild3038-3566-4832-b631-333866643965/oganovdigital.svg", width: 61 } },
  "Олег Шестаков": { badge: { image: "https://static.tildacdn.com/tild3764-6230-4761-a535-313161636663/rushagency.svg", width: 61 } },
  "Дмитрий Негодин": { badge: { image: "https://static.tildacdn.com/tild3631-6663-4234-a464-613064653166/_.svg", width: 108 } },
  "Иван Ларцев": { badge: { image: "https://static.tildacdn.com/tild6432-3538-4535-b339-623137636534/b2bhelp.svg", width: 81 } },
  "Владимир Лоцманов": { badge: { image: "https://static.tildacdn.com/tild3961-6262-4534-a162-386665366131/Frame_2087325460.svg", width: 99 } },
  "Дмитрий Форман": { backdrop: "https://static.tildacdn.com/tild6165-6464-4132-b039-633161613066/speakers_2.png" },
  "Анна Борисова": { badge: { image: "https://static.tildacdn.com/tild3164-6638-4565-b962-646239666635/photo.png", width: 99 } },
  "Антон Власов": { badge: { image: "https://static.tildacdn.com/tild6632-3166-4165-a132-613961643761/photo.png", width: 99 } },
  "Влад Силантьев": { backdrop: "https://static.tildacdn.com/tild6165-6464-4132-b039-633161613066/speakers_2.png", badge: { image: "https://static.tildacdn.com/tild6236-6433-4832-b231-353737343932/photo.png", width: 106 } },
  "Анна Иванова": { badge: { image: "https://static.tildacdn.com/tild3463-3436-4337-b462-626164353830/photo.png", width: 98 } },
  "Антон Карпов": { badge: { image: "https://static.tildacdn.com/tild6330-3562-4461-b138-336430333166/2.png", width: 98 } },
  "Антон Истомин": { badge: { image: "https://static.tildacdn.com/tild3437-3733-4333-a433-373937653963/1.png", width: 124 } },
  "Валерий Курземнек": { badge: { image: "https://static.tildacdn.com/tild6363-3361-4561-b633-333635626337/3.png", width: 125 } },
  "Максим Попов": { badge: { image: "https://static.tildacdn.com/tild3037-3864-4932-b534-663235623639/4.png", width: 171 } },
  "Кристина Строкань": { badge: { image: "https://static.tildacdn.com/tild6137-3862-4263-a163-643330663665/6.png", width: 171 } },
  "Ольга Маркина": { badge: { image: "https://static.tildacdn.com/tild6632-6432-4964-a136-616132326439/5.png", width: 95 } },
  "Тимур Меджидов": { badge: { image: "https://static.tildacdn.com/tild3863-6237-4536-b063-306139366231/2563.png", width: 84 } },
  "Тома Суворова": { badge: { image: "https://static.tildacdn.com/tild3262-3530-4264-b037-646131343563/2564.png", width: 175 } },
  "Дмитрий Ледовских": { badge: { image: "https://static.tildacdn.com/tild6538-3233-4831-a438-316135616234/2566.png", width: 183 } },
  "Дмитрий Гапоненко": { badge: { image: "https://static.tildacdn.com/tild3966-3162-4663-b931-393862353064/2568.png", width: 156 } },
  "Александр Бушмакин": { badge: { image: "https://static.tildacdn.com/tild3335-6466-4532-b339-396635306565/2572.png", width: 93 } },
  "Влад Шевченко": { badge: { image: "https://static.tildacdn.com/tild6266-3839-4531-a434-643437333432/2570.png", width: 76 } },
};

const toggleMenu = () => {
  if (!menuButton || !menu) return;
  const isOpen = menu.classList.toggle("site-header__drawer--open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
};

const closeMenu = () => {
  if (!menuButton || !menu) return;
  menu.classList.remove("site-header__drawer--open");
  menuButton.setAttribute("aria-expanded", "false");
};

menuButton?.addEventListener("click", toggleMenu);
menu?.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));

const openPartnerModal = () => {
  if (!modal) return;
  if (typeof modal.showModal === "function") {
    modal.showModal();
    document.body.classList.add("modal-open");
  }
};

const closePartnerModal = () => {
  if (!modal) return;
  modal.close();
  document.body.classList.remove("modal-open");
};

openModalButtons.forEach((button) => button.addEventListener("click", openPartnerModal));
closeModalButton?.addEventListener("click", closePartnerModal);
modal?.addEventListener("close", () => document.body.classList.remove("modal-open"));
modal?.addEventListener("click", (event) => {
  if (event.target === modal) closePartnerModal();
});

const getInitials = (name) => name
  .trim()
  .split(/\s+/)
  .slice(0, 2)
  .map((part) => part.charAt(0))
  .join("");

const renderSpeakers = () => {
  if (!speakersGrid) return;

  const fragment = document.createDocumentFragment();
  speakers.forEach((speaker) => {
    const card = document.createElement("article");
    card.className = speaker.live ? "speaker-card speaker-card--live" : "speaker-card";

    const visual = speakerVisuals[speaker.name] || {};
    const media = document.createElement("div");
    media.className = "speaker-card__media";
    media.style.setProperty("--speaker-card-bg", `url("${visual.backdrop || speakerDefaultBackdrop}")`);

    const image = document.createElement("img");
    image.className = "speaker-card__photo";
    image.src = speaker.image;
    image.alt = speaker.name;
    image.loading = "lazy";

    if (visual.badge) {
      const badge = document.createElement("img");
      badge.className = "speaker-card__badge";
      badge.src = visual.badge.image;
      badge.alt = "";
      badge.loading = "lazy";
      badge.style.width = `${visual.badge.width}px`;
      media.append(badge);
    }

    media.append(image);

    const name = document.createElement("h3");
    name.className = "speaker-card__name";
    name.textContent = speaker.name;

    const role = document.createElement("p");
    role.className = "speaker-card__role";
    role.textContent = speaker.role;

    card.append(media, name, role);
    fragment.append(card);
  });

  speakersGrid.replaceChildren(fragment);
};

renderSpeakers();

const createProgramCard = (item) => {
  const card = document.createElement("article");
  card.className = "program-card";

  const speaker = document.createElement("div");
  speaker.className = "program-card__speaker";

  if (item.speakerImage) {
    const avatar = document.createElement("img");
    avatar.className = "program-card__avatar";
    avatar.src = item.speakerImage;
    avatar.alt = item.speakerName || "";
    speaker.append(avatar);
  } else {
    const placeholder = document.createElement("div");
    placeholder.className = "program-card__avatar-placeholder";
    placeholder.setAttribute("aria-hidden", "true");
    placeholder.textContent = getInitials(item.speakerName || "C") || "C";
    speaker.append(placeholder);
  }

  const speakerMeta = document.createElement("div");

  if (item.speakerName) {
    const name = document.createElement("div");
    name.className = "program-card__speaker-name";
    name.textContent = item.speakerName;
    speakerMeta.append(name);
  }

  if (item.speakerDescription) {
    const description = document.createElement("div");
    description.className = "program-card__speaker-description";
    description.textContent = item.speakerDescription;
    speakerMeta.append(description);
  }

  speaker.append(speakerMeta);
  card.append(speaker);

  if (item.title) {
    const title = document.createElement("div");
    title.className = "program-card__title";
    title.textContent = item.title;
    card.append(title);
  }

  return card;
};

const renderProgramState = (message) => {
  if (!programList) return;
  programList.replaceChildren();
  const state = document.createElement("div");
  state.className = "program__state";
  state.textContent = message;
  programList.append(state);
};

const renderProgram = (schedule, activeHallId = schedule.halls?.[0]?.id) => {
  if (!programTabs || !programList || !Array.isArray(schedule.halls)) return;
  const activeHall = schedule.halls.find((hall) => hall.id === activeHallId) || schedule.halls[0];

  programTabs.replaceChildren();
  schedule.halls.forEach((hall) => {
    const isActive = hall.id === activeHall.id;
    const tab = document.createElement("button");
    tab.className = "program__tab";
    tab.type = "button";
    tab.id = `program-tab-${hall.id}`;
    tab.setAttribute("role", "tab");
    tab.setAttribute("aria-controls", "program-panel");
    tab.setAttribute("aria-selected", String(isActive));
    tab.textContent = hall.name;
    tab.addEventListener("click", () => renderProgram(schedule, hall.id));
    programTabs.append(tab);
  });

  programList.replaceChildren();
  programList.setAttribute("aria-labelledby", `program-tab-${activeHall.id}`);

  if (!activeHall.items?.length) {
    renderProgramState("Расписание скоро появится");
    return;
  }

  activeHall.items.forEach((item) => {
    if (item.type === "break") return;
    programList.append(createProgramCard(item));
  });
};

if (programTabs && programList) {
  renderProgramState("Загружаем расписание...");
  fetch("./assets/program-schedule.json")
    .then((response) => {
      if (!response.ok) throw new Error("schedule_request_failed");
      return response.json();
    })
    .then((schedule) => renderProgram(schedule))
    .catch(() => renderProgramState("Расписание скоро появится"));
}

featureAccordions.forEach((accordion) => {
  const trigger = accordion.querySelector(".feature-card__trigger");
  const panel = accordion.querySelector(".feature-card__panel");

  trigger?.addEventListener("click", () => {
    const isOpen = trigger.getAttribute("aria-expanded") === "true";
    const nextOpen = !isOpen;
    accordion.classList.toggle("is-open", nextOpen);
    trigger.setAttribute("aria-expanded", String(nextOpen));
    panel?.setAttribute("aria-hidden", String(isOpen));
  });
});

const pad = (value) => String(value).padStart(2, "0");

const updateCountdown = () => {
  countdowns.forEach((countdown) => {
    const target = new Date(countdown.dataset.countdown).getTime();
    const now = Date.now();
    const diff = Math.max(0, target - now);
    const days = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    const minutes = Math.floor((diff % 3600000) / 60000);
    const seconds = Math.floor((diff % 60000) / 1000);

    countdown.querySelector("[data-days]").textContent = pad(days);
    countdown.querySelector("[data-hours]").textContent = pad(hours);
    countdown.querySelector("[data-minutes]").textContent = pad(minutes);
    countdown.querySelector("[data-seconds]").textContent = pad(seconds);
  });
};

updateCountdown();
setInterval(updateCountdown, 1000);
