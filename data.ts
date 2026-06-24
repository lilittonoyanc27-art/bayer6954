export interface Phrase {
  id: string;
  spanish: string;
  armenian: string;
  pronunciation?: string;
}

export interface DialogueLine {
  id: string;
  speaker: 'spaniard' | 'tourist';
  speakerNameArm: string;
  spanish: string;
  armenian: string;
}

export interface QuizQuestion {
  id: string;
  situationArm: string;
  options: string[];
  correctIndex: number;
  explanationArm: string;
}

export interface WordScrambleQuestion {
  id: string;
  armenian: string;
  correctSpanish: string;
  scrambledWords: string[]; // Options that the user can click to arrange
}

export interface ErrorFixQuestion {
  id: string;
  armenian: string;
  wrongSpanish: string;
  correctSpanish: string;
  errorExplanationArm: string;
}

export interface RoleplayNode {
  id: string;
  spaniardResponse: string; // What the Spaniard says
  spaniardRepArm: string; // Translation of what the Spaniard says
  touristOptions: {
    id: string;
    textSpanish: string;
    textArm: string;
    nextNodeId: string; // Points to the next spaniard response node
    isEnd?: boolean;
    feedbackArm?: string; // Feedback on this turn
    scoreGained: number;
  }[];
}

export interface Section {
  id: number;
  titleArm: string;
  titleEsp: string;
  icon: string;
  descriptionArm: string;
  phrases: Phrase[];
  dialogue: DialogueLine[];
  quiz: QuizQuestion[];
  wordScramble: WordScrambleQuestion[];
  errorFix: ErrorFixQuestion[];
  roleplay: {
    startNodeId: string;
    nodes: Record<string, RoleplayNode>;
  };
}

export const sections: Section[] = [
  {
    id: 1,
    titleArm: "Աերոպորտ",
    titleEsp: "El Aeropuerto",
    icon: "Plane",
    descriptionArm: "Ինչպես անցնել անձնագրային հսկողությունը, գտնել ուղեբեռը և հարցնել չվերթի մասին:",
    phrases: [
      { id: "a1", spanish: "¿Dónde está la puerta de embarque?", armenian: "Որտե՞ղ է նստեցման ելքը (boarding gate):", pronunciation: "դո՛նդե էստա՛ լա պուե՛ռտա դե էմբա՛ռկե" },
      { id: "a2", spanish: "Aquí tiene mi pasaporte y mi visado.", armenian: "Ահա իմ անձնագիրը և վիզան:", pronunciation: "ակիս տիե՛նե մի պասապո՛ռտե ի մի վիսա՛դո" },
      { id: "a3", spanish: "¿Dónde puedo recoger mi equipaje?", armenian: "Որտե՞ղ կարող եմ ստանալ իմ ուղեբեռը:", pronunciation: "դո՛նդե պուե՛դո ռեկոխե՛ռ մի էկիպա՛խե" },
      { id: "a4", spanish: "Mi maleta se ha perdido.", armenian: "Իմ ճամպրուկը կորել է:", pronunciation: "մի մալե՛տա սե ա պեռդի՛դո" },
      { id: "a5", spanish: "Vengo de turismo por una semana.", armenian: "Եկել եմ որպես զբոսաշրջիկ մեկ շաբաթով:", pronunciation: "բե՛նգո դե տուռի՛սմո պոռ ունա սեմա՛նա" }
    ],
    dialogue: [
      { id: "ad1", speaker: "spaniard", speakerNameArm: "Աշխատակից", spanish: "Buenas tardes. ¿Me permite su pasaporte, por favor?", armenian: "Բարի օր: Կարո՞ղ եմ տեսնել Ձեր անձնագիրը, խնդրում եմ:" },
      { id: "ad2", speaker: "tourist", speakerNameArm: "Զբոսաշրջիկ", spanish: "Sí, claro. Aquí tiene mi pasaporte.", armenian: "Այո, իհարկե: Ահա իմ անձնագիրը:" },
      { id: "ad3", speaker: "spaniard", speakerNameArm: "Աշխատակից", spanish: "¿Cuál es el motivo de su viaje a España?", armenian: "Ո՞րն է Ձեր ճանապարհորդության նպատակը Իսպանիա:" },
      { id: "ad4", speaker: "tourist", speakerNameArm: "Զբոսաշրջիկ", spanish: "Vengo de vacaciones para visitar Madrid.", armenian: "Արձակուրդի եմ եկել Մադրիդ այցելելու համար:" },
      { id: "ad5", speaker: "spaniard", speakerNameArm: "Աշխատակից", spanish: "Perfecto. Que tenga una feliz estancia.", armenian: "Հիանալի է: Հաճելի ժամանց եմ մաղթում:" }
    ],
    quiz: [
      {
        id: "aq1",
        situationArm: "Անձնագրային հսկողության աշխատակիցը հարցնում է Ձեր այցի նպատակը: Ի՞նչ պատասխանել:",
        options: [
          "Quiero un café con leche, por favor.",
          "Vengo de vacaciones por dos semanas.",
          "¿Dónde está la maleta roja?"
        ],
        correctIndex: 1,
        explanationArm: "«Vengo de vacaciones por dos semanas» նշանակում է «Եկել եմ արձակուրդի երկու շաբաթով», ինչը ճիշտ պատասխանն է:"
      },
      {
        id: "aq2",
        situationArm: "Դուք չեք կարողանում գտնել Ձեր նստեցման ելքը: Ինչպե՞ս հարցնել օդանավակայանում:",
        options: [
          "¿Dónde está la puerta de embarque?",
          "La cuenta, por favor.",
          "Tengo una reserva en el hotel."
        ],
        correctIndex: 0,
        explanationArm: "«¿Dónde está la puerta de embarque?» հարցնում է նստեցման ելքի տեղը:"
      }
    ],
    wordScramble: [
      {
        id: "aws1",
        armenian: "Ահա իմ անձնագիրը, խնդրում եմ",
        correctSpanish: "Aquí tiene mi pasaporte por favor",
        scrambledWords: ["mi", "pasaporte", "Aquí", "tiene", "favor", "por"]
      }
    ],
    errorFix: [
      {
        id: "aef1",
        armenian: "Որտե՞ղ է իմ ճամպրուկը:",
        wrongSpanish: "¿ Dónde es mi maleta ?",
        correctSpanish: "¿Dónde está mi maleta?",
        errorExplanationArm: "Իսպաներենում գտնվելու վայրի համար օգտագործվում է «estar» բայը (está), այլ ոչ թե «ser» բայը (es):"
      }
    ],
    roleplay: {
      startNodeId: "start",
      nodes: {
        "start": {
          id: "start",
          spaniardResponse: "¡Hola! Bienvenido a Barcelona. ¿Su pasaporte y visado, por favor?",
          spaniardRepArm: "Ողջույն: Բարի գալուստ Բարսելոնա: Ձեր անձնագիրը և վիզան, խնդրում եմ:",
          touristOptions: [
            { id: "op1", textSpanish: "Hola. Aquí tiene mis documentos.", textArm: "Ողջույն: Ահա իմ փաստաթղթերը:", nextNodeId: "q2", scoreGained: 10 },
            { id: "op2", textSpanish: "No entiendo español, adiós.", textArm: "Ես իսպաներեն չեմ հասկանում, հաջողություն:", nextNodeId: "fail", scoreGained: 2 }
          ]
        },
        "q2": {
          id: "q2",
          spaniardResponse: "Gracias. ¿Cuánto tiempo se va a quedar en España?",
          spaniardRepArm: "Շնորհակալություն: Որքա՞ն ժամանակ եք մնալու Իսպանիայում:",
          touristOptions: [
            { id: "op3", textSpanish: "Me quedo diez días en un hotel.", textArm: "Մնալու եմ տասը օր հյուրանոցում:", nextNodeId: "pass", scoreGained: 15 },
            { id: "op4", textSpanish: "Quiero comprar una manzana.", textArm: "Ես ուզում եմ խնձոր գնել:", nextNodeId: "confused", scoreGained: 5 }
          ]
        },
        "confused": {
          id: "confused",
          spaniardResponse: "¿Una manzana? Eh... está bien, pero ¿dónde se hospeda?",
          spaniardRepArm: "Խնձո՞ր: Էհ... լավ, բայց որտե՞ղ եք օթևանելու:",
          touristOptions: [
            { id: "op5", textSpanish: "Lo siento, en un hotel del centro.", textArm: "Ներողություն, կենտրոնի հյուրանոցում:", nextNodeId: "pass", scoreGained: 10 }
          ]
        },
        "fail": {
          id: "fail",
          spaniardResponse: "Por favor, espere en la línea de asistencia.",
          spaniardRepArm: "Խնդրում ենք սպասել աջակցության հերթում:",
          touristOptions: [
            { id: "op6", textSpanish: "Vale, gracias.", textArm: "Լավ, շնորհակալություն:", nextNodeId: "end_fail", isEnd: true, scoreGained: 5 }
          ]
        },
        "pass": {
          id: "pass",
          spaniardResponse: "Estupendo. Todo correcto. ¡Buen viaje!",
          spaniardRepArm: "Հիանալի է: Ամեն ինչ ճիշտ է: Բարի ճանապարհ:",
          touristOptions: [
            { id: "op7", textSpanish: "Muchas gracias, adiós.", textArm: "Շատ շնորհակալություն, հաջողություն:", nextNodeId: "end_success", isEnd: true, scoreGained: 20 }
          ]
        }
      }
    }
  },
  {
    id: 2,
    titleArm: "Օտել / Հյուրանոց",
    titleEsp: "El Hotel",
    icon: "Hotel",
    descriptionArm: "Ինչպես պատվիրել սենյակ, գրանցվել, հարցնել նախաճաշի ժամը և լրացուցիչ անկողնու մասին:",
    phrases: [
      { id: "h1", spanish: "Tengo una reserva a nombre de Armen.", armenian: "Ես ունեմ ամրագրում Արմենի անունով:", pronunciation: "տե՛նգո ունա ռեսե՛ռբա ա նո՛մբռե դե առմե՛ն" },
      { id: "h2", spanish: "¿Está incluido el desayuno?", armenian: "Նախաճաշը ներառվա՞ծ է:", pronunciation: "էստա՛ ինկլուի՛դո էլ դեսայո՛ւնո" },
      { id: "h3", spanish: "¿A qué hora es el check-out?", armenian: "Ո՞ր ժամին է դուրսգրումը (check-out):", pronunciation: "ա կե օ՛ռա էս էլ չեք-աո՛ւտ" },
      { id: "h4", spanish: "Necesito otra toalla, por favor.", armenian: "Ինձ ևս մեկ սրբիչ է պետք, խնդրում եմ:", pronunciation: "նեսեսի՛տո օ՛տրա տոա՛լյա պոռ ֆաբո՛ռ" },
      { id: "h5", spanish: "La llave de mi habitación no funciona.", armenian: "Իմ սենյակի բանալին չի աշխատում:", pronunciation: "լա լյա՛բե դե մի աբիտասյո՛ն նո ֆունսյո՛նա" }
    ],
    dialogue: [
      { id: "hd1", speaker: "spaniard", speakerNameArm: "Ադմինիստրատոր", spanish: "Hola, buenas tardes. ¿En qué puedo ayudarle?", armenian: "Ողջույն, բարի օր: Ինչո՞վ կարող եմ Ձեզ օգնել:" },
      { id: "hd2", speaker: "tourist", speakerNameArm: "Զբոսաշրջիկ", spanish: "Hola. Tengo una reserva para una habitación doble.", armenian: "Ողջույն: Ես ունեմ երկտեղանոց սենյակի ամրագրում:" },
      { id: "hd3", speaker: "spaniard", speakerNameArm: "Ադմինիստրատոր", spanish: "¿A qué nombre está la reserva, por favor?", armenian: "Ո՞ւմ անունով է ամրագրումը, խնդրում եմ:" },
      { id: "hd4", speaker: "tourist", speakerNameArm: "Զբոսաշրջիկ", spanish: "A nombre de Ani Tonoyan.", armenian: "Անի Տոնոյանի անունով:" },
      { id: "hd5", speaker: "spaniard", speakerNameArm: "Ադմինիստրատոր", spanish: "Sí, aquí está. Es la habitación 302. Aquí tiene su llave.", armenian: "Այո, այստեղ է: Դա 302 սենյակն է: Ահա Ձեր բանալին:" }
    ],
    quiz: [
      {
        id: "hq1",
        situationArm: "Ցանկանում եք հստակեցնել, թե արդյոք նախաճաշն ընդգրկված է արժեքի մեջ։ Ինչպե՞ս հարցնել:",
        options: [
          "¿Dónde venden el desayuno?",
          "¿Está incluido el desayuno?",
          "Quiero desayunar en el restaurante."
        ],
        correctIndex: 1,
        explanationArm: "«¿Está incluido el desayuno?» նշանակում է «Նախաճաշը ներառվա՞ծ է»:"
      }
    ],
    wordScramble: [
      {
        id: "hws1",
        armenian: "Ինձ պետք է մաքուր սրբիչ",
        correctSpanish: "Necesito una toalla limpia",
        scrambledWords: ["toalla", "limpia", "Necesito", "una"]
      }
    ],
    errorFix: [
      {
        id: "hef1",
        armenian: "Ես ունեմ ամրագրում:",
        wrongSpanish: "Yo tengo una reservar.",
        correctSpanish: "Tengo una reserva.",
        errorExplanationArm: "«Reservar»-ը բայ է (ամրագրել): Գոյականն է «una reserva»: «Yo» դերանունը կարելի է բաց թողնել:"
      }
    ],
    roleplay: {
      startNodeId: "start",
      nodes: {
        "start": {
          id: "start",
          spaniardResponse: "Buenas tardes, bienvenido al Hotel Sol. ¿Tiene una reserva?",
          spaniardRepArm: "Բարի օր, բարի գալուստ Սոլ հյուրանոց: Ամրագրում ունե՞ք:",
          touristOptions: [
            { id: "op1", textSpanish: "Sí, tengo una reserva a mi nombre.", textArm: "Այո, ունեմ ամրագրում իմ անունով:", nextNodeId: "ask_name", scoreGained: 10 },
            { id: "op2", textSpanish: "No, quiero una habitación libre hoy.", textArm: "Ոչ, այսօրվա համար ազատ սենյակ եմ ուզում:", nextNodeId: "no_rooms", scoreGained: 12 }
          ]
        },
        "ask_name": {
          id: "ask_name",
          spaniardResponse: "Perfecto. ¿Me dice su apellido y me da su pasaporte?",
          spaniardRepArm: "Հիանալի է: Կասե՞ք Ձեր ազգանունը և կտա՞ք Ձեր անձնագիրը:",
          touristOptions: [
            { id: "op3", textSpanish: "Aquí tiene mi pasaporte. Mi apellido es Smith.", textArm: "Ահա իմ անձնագիրը: Ազգանունս Սմիթ է:", nextNodeId: "give_key", scoreGained: 15 }
          ]
        },
        "no_rooms": {
          id: "no_rooms",
          spaniardResponse: "Lo siento, estamos completos hoy. ¿Quiere que busque otro hotel?",
          spaniardRepArm: "Ցավում եմ, այսօր բոլոր տեղերը զբաղված են: Կցանկանա՞ք, որ այլ հյուրանոց փնտրեմ Ձեզ համար:",
          touristOptions: [
            { id: "op4", textSpanish: "Sí, por favor, ayúdeme.", textArm: "Այո, խնդրում եմ, օգնեք ինձ:", nextNodeId: "end_fail", isEnd: true, scoreGained: 10 },
            { id: "op5", textSpanish: "No, gracias. Adiós.", textArm: "Ոչ, շնորհակալություն: Հաջողություն:", nextNodeId: "end_success", isEnd: true, scoreGained: 5 }
          ]
        },
        "give_key": {
          id: "give_key",
          spaniardResponse: "Gracias. Su habitación es la 104, en el primer piso. ¿Desea algo más?",
          spaniardRepArm: "Շնորհակալություն: Ձեր սենյակը 104-ն է, առաջին հարկում: Էլի ինչ-որ բան կցանկանա՞ք:",
          touristOptions: [
            { id: "op6", textSpanish: "¿A qué hora es el desayuno?", textArm: "Ո՞ր ժամին է նախաճաշը:", nextNodeId: "breakfast_time", scoreGained: 12 },
            { id: "op7", textSpanish: "Nada más, gracias. Buenas noches.", textArm: "Ոչինչ, շնորհակալություն: Բարի գիշեր:", nextNodeId: "end_success", isEnd: true, scoreGained: 10 }
          ]
        },
        "breakfast_time": {
          id: "breakfast_time",
          spaniardResponse: "El desayuno es de siete a diez de la mañana en la cafetería. ¡Que descanse!",
          spaniardRepArm: "Նախաճաշը առավոտյան յոթից տասն է սրճարանում: Հաճելի հանգիստ:",
          touristOptions: [
            { id: "op8", textSpanish: "Muchas gracias. Adiós.", textArm: "Շատ շնորհակալություն: Հաջողություն:", nextNodeId: "end_success", isEnd: true, scoreGained: 10 }
          ]
        }
      }
    }
  },
  {
    id: 3,
    titleArm: "Ռեստորան",
    titleEsp: "El Restaurante",
    icon: "Utensils",
    descriptionArm: "Ինչպես պատվիրել ուտեստներ, խնդրել մենյուն, հարցնել բաղադրիչները և խնդրել հաշիվը:",
    phrases: [
      { id: "r1", spanish: "Una mesa para dos personas, por favor.", armenian: "Սեղան երկու հոգու համար, խնդրում եմ:", pronunciation: "ունա մե՛սա պառա դոս պեռսո՛նաս պոռ ֆաբո՛ռ" },
      { id: "r2", spanish: "¿Me puede traer la carta, por favor?", armenian: "Կարո՞ղ եք ինձ բերել մենյուն, խնդրում եմ:", pronunciation: "մե պուե՛դե տռաե՛ռ լա կա՛ռտա պոռ ֆաբո՛ռ" },
      { id: "r3", spanish: "Para mí, la paella de marisco.", armenian: "Ինձ համար՝ ծովամթերքով պայելյա:", pronunciation: "պառա մի՛ լա պաե՛լյա դե մարի՛սկո" },
      { id: "r4", spanish: "Soy vegetariano, ¿hay platos sin carne?", armenian: "Ես բուսակեր եմ, մսից զուրկ ուտեստներ կա՞ն:", pronunciation: "սոյ բեխետարիա՛նո ¿այ պլա՛տոս սին կա՛ռնե?" },
      { id: "r5", spanish: "La cuenta, por favor.", armenian: "Հաշիվը, խնդրում եմ:", pronunciation: "լա կուե՛նտա պոռ ֆաբո՛ռ" }
    ],
    dialogue: [
      { id: "rd1", speaker: "spaniard", speakerNameArm: "Մատուցող", spanish: "Buenas noches. ¿Tienen una reserva?", armenian: "Բարի երեկո: Ամրագրում ունե՞ք:" },
      { id: "rd2", speaker: "tourist", speakerNameArm: "Զբոսաշրջիկ", spanish: "No, pero queremos una mesa al lado de la ventana.", armenian: "Ոչ, բայց ցանկանում ենք պատուհանի մոտ սեղան:" },
      { id: "rd3", speaker: "spaniard", speakerNameArm: "Մատուցող", spanish: "Claro, por aquí por favor. ¿Qué desean beber?", armenian: "Իհարկե, այս կողմով խնդրեմ: Ի՞նչ կցանկանաք խմել:" },
      { id: "rd4", speaker: "tourist", speakerNameArm: "Զբոսաշրջիկ", spanish: "Agua con gas y una copa de vino tinto.", armenian: "Գազավորված ջուր և մեկ բաժակ կարմիր գինի:" },
      { id: "rd5", speaker: "spaniard", speakerNameArm: "Մատուցող", spanish: "Muy bien. Enseguida se lo traigo.", armenian: "Շատ լավ: Հիմա կբերեմ:" }
    ],
    quiz: [
      {
        id: "rq1",
        situationArm: "Ճաշն ավարտել եք և ցանկանում եք վճարել: Ինչպե՞ս կանչել մատուցողին և խնդրել հաշիվը:",
        options: [
          "¡Hola! ¿Dónde estoy?",
          "La cuenta, por favor.",
          "Quiero ver la comida."
        ],
        correctIndex: 1,
        explanationArm: "«La cuenta, por favor» նշանակում է «Հաշիվը, խնդրում եմ»։"
      }
    ],
    wordScramble: [
      {
        id: "rws1",
        armenian: "Մեկ սեղան երկու հոգու համար, խնդրում եմ",
        correctSpanish: "Una mesa para dos por favor",
        scrambledWords: ["mesa", "para", "Una", "dos", "favor", "por"]
      }
    ],
    errorFix: [
      {
        id: "ref1",
        armenian: "Ես ուզում եմ ջուր։",
        wrongSpanish: "Yo gusto agua.",
        correctSpanish: "Quiero agua.",
        errorExplanationArm: "«Gusto»-ն նշանակում է «համ» կամ «հաճույք»: Ինչ-որ բան ուզելու համար օգտագործվում է «Querer» բայը՝ «Quiero»:"
      }
    ],
    roleplay: {
      startNodeId: "start",
      nodes: {
        "start": {
          id: "start",
          spaniardResponse: "Hola. ¿Mesa para cuántos?",
          spaniardRepArm: "Ողջույն: Սեղան քանի՞ հոգու համար:",
          touristOptions: [
            { id: "op1", textSpanish: "Una mesa para una persona, por favor.", textArm: "Մեկ սեղան մեկ հոգու համար, խնդրում եմ:", nextNodeId: "menu", scoreGained: 10 },
            { id: "op2", textSpanish: "Somos dos personas.", textArm: "Մենք երկու հոգի ենք:", nextNodeId: "menu", scoreGained: 10 }
          ]
        },
        "menu": {
          id: "menu",
          spaniardResponse: "Perfecto. Aquí tienen la carta. ¿Saben qué van a pedir?",
          spaniardRepArm: "Հիանալի է: Ահա մենյուն: Գիտե՞ք ինչ եք պատվիրելու:",
          touristOptions: [
            { id: "op3", textSpanish: "Para mí, paella de marisco.", textArm: "Ինձ համար՝ ծովամթերքով պայելյա:", nextNodeId: "drink", scoreGained: 15 },
            { id: "op4", textSpanish: "¿Tienen comida vegetariana?", textArm: "Ունե՞ք բուսակերների սնունդ:", nextNodeId: "veg_info", scoreGained: 15 }
          ]
        },
        "veg_info": {
          id: "veg_info",
          spaniardResponse: "Sí, tenemos ensalada mixta y gazpacho delicioso. ¿Qué prefiere?",
          spaniardRepArm: "Այո, ունենք խառը աղցան և համեղ գասպաչո: Ի՞նչ կնախընտրեք:",
          touristOptions: [
            { id: "op5", textSpanish: "Quiero el gazpacho, por favor.", textArm: "Գասպաչո եմ ուզում, խնդրում եմ:", nextNodeId: "drink", scoreGained: 10 }
          ]
        },
        "drink": {
          id: "drink",
          spaniardResponse: "¿Y para beber?",
          spaniardRepArm: "Իսկ խմելո՞ւ համար:",
          touristOptions: [
            { id: "op6", textSpanish: "Una copa de vino blanco.", textArm: "Մեկ բաժակ սպիտակ գինի:", nextNodeId: "end_serve", scoreGained: 12 },
            { id: "op7", textSpanish: "Agua fría, por favor.", textArm: "Սառը ջուր, խնդրում եմ:", nextNodeId: "end_serve", scoreGained: 10 }
          ]
        },
        "end_serve": {
          id: "end_serve",
          spaniardResponse: "Muy bien. Aquí tiene todo. ¡Buen provecho!",
          spaniardRepArm: "Շատ լավ: Ահա ամեն ինչ: Բարի ախորժակ:",
          touristOptions: [
            { id: "op8", textSpanish: "Gracias. La cuenta, por favor.", textArm: "Շնորհակալություն: Հաշիվը, խնդրում եմ:", nextNodeId: "end_success", isEnd: true, scoreGained: 15 }
          ]
        }
      }
    }
  },
  {
    id: 4,
    titleArm: "Կաֆե",
    titleEsp: "La Cafetería",
    icon: "Coffee",
    descriptionArm: "Ինչպես պատվիրել սուրճ, խմորեղեն, արագ նախաճաշ և հասկանալ իսպանական սուրճերի տեսակները:",
    phrases: [
      { id: "c1", spanish: "Un café con leche, por favor.", armenian: "Սուրճ կաթով, խնդրում եմ:", pronunciation: "ուն կաֆե՛ կոն լե՛չե պոռ ֆաբո՛ռ" },
      { id: "c2", spanish: "Un café solo y un cruasán.", armenian: "Սև սուրճ (էսպրեսո) և կրուասան:", pronunciation: "ուն կաֆե՛ սո՛լո ի ուն կռուասա՛ն" },
      { id: "c3", spanish: "¿Tienen zumo de naranja natural?", armenian: "Բնական նարնջի հյութ ունե՞ք:", pronunciation: "տիե՛նեն սո՛ւմո դե նառա՛նխա նատուռա՛լ" },
      { id: "c4", spanish: "¿Cuánto cuesta esta tarta?", armenian: "Ի՞նչ արժե այս տորթը:", pronunciation: "կուա՛նտո կուե՛ստա է՛ստա տա՛ռտա" },
      { id: "c5", spanish: "Para llevar, su favor.", armenian: "Տանելու համար (թարգմանաբար սխալ է, բայց օգտակար է սովորել ճիշտը՝ para llevar, por favor):", pronunciation: "պառա լյեբա՛ռ պոռ ֆաբո՛ռ" }
    ],
    dialogue: [
      { id: "cd1", speaker: "spaniard", speakerNameArm: "Բարիստա", spanish: "¡Buenas! ¿Qué le pongo?", armenian: "Ողջո՛ւյն: Ձեզ ի՞նչ առաջարկեմ:" },
      { id: "cd2", speaker: "tourist", speakerNameArm: "Զբոսաշրջիկ", spanish: "Hola. Quiero un café cortado y una tostada con tomate.", armenian: "Ողջույն: Ուզում եմ կորտադո սուրճ (քիչ կաթով) և տոստ լոլիկով:" },
      { id: "cd3", speaker: "spaniard", speakerNameArm: "Բարիստա", spanish: "¿El café con azúcar o sacarina?", armenian: "Սուրճը շաքարավազո՞վ, թե՞ քաղցրացուցիչով:" },
      { id: "cd4", speaker: "tourist", speakerNameArm: "Զբոսաշրջիկ", spanish: "Con azúcar, gracias. ¿Cuánto es?", armenian: "Շաքարավազով, շնորհակալություն: Ի՞նչ արժե:" },
      { id: "cd5", speaker: "spaniard", speakerNameArm: "Բարիստա", spanish: "Son tres euros con cincuenta céntimos.", armenian: "Երեք եվրո հիսուն ցենտ:" }
    ],
    quiz: [
      {
        id: "cq1",
        situationArm: "Իսպանիայում ուզում եք պատվիրել էսպրեսո սուրճ՝ առանց կաթի: Ինչպե՞ս ձևակերպել պատվերը:",
        options: [
          "Un café con leche, por favor.",
          "Un café solo, por favor.",
          "Un té negro, por favor."
        ],
        correctIndex: 1,
        explanationArm: "«Un café solo»-ն իսպանական մաքուր էսպրեսոն է:"
      }
    ],
    wordScramble: [
      {
        id: "cws1",
        armenian: "Խնդրում եմ բնական նարնջի հյութ",
        correctSpanish: "Zumo de naranja natural por favor",
        scrambledWords: ["Zumo", "naranja", "natural", "de", "favor", "por"]
      }
    ],
    errorFix: [
      {
        id: "cef1",
        armenian: "Սուրճ և կրուասան տանելու համար:",
        wrongSpanish: "Café con cruasán para llevar por gracia.",
        correctSpanish: "Café y cruasán para llevar, por favor.",
        errorExplanationArm: "«Կոն» նշանակում է «հետ/կաթով», պետք է օգտագործել «y» (և): «Por gracia»-ի փոխարեն ասում են «por favor» (խնդրում եմ):"
      }
    ],
    roleplay: {
      startNodeId: "start",
      nodes: {
        "start": {
          id: "start",
          spaniardResponse: "¡Hola! ¿Qué te pongo de desayunar?",
          spaniardRepArm: "Ողջույն: Ի՞նչ պատրաստեմ նախաճաշին:",
          touristOptions: [
            { id: "op1", textSpanish: "Hola. Un café con leche y un cruasán, por favor.", textArm: "Ողջույն: Կաթով սուրճ և կրուասան, խնդրում եմ:", nextNodeId: "sugar", scoreGained: 10 },
            { id: "op2", textSpanish: "Quiero un chocolate caliente y churros.", textArm: "Ուզում եմ տաք շոկոլադ և չուրոս:", nextNodeId: "sugar", scoreGained: 15 }
          ]
        },
        "sugar": {
          id: "sugar",
          spaniardResponse: "¿Quieres azúcar en el café o chocolate?",
          spaniardRepArm: "Սուրճի կամ շոկոլադի մեջ շաքարավազ ուզո՞ւմ ես:",
          touristOptions: [
            { id: "op3", textSpanish: "Sí, con azúcar, por favor.", textArm: "Այո, շաքարավազով, խնդրում եմ:", nextNodeId: "pay", scoreGained: 10 },
            { id: "op4", textSpanish: "No, sin azúcar, gracias.", textArm: "Ոչ, առանց շաքարավազի, շնորհակալություն:", nextNodeId: "pay", scoreGained: 10 }
          ]
        },
        "pay": {
          id: "pay",
          spaniardResponse: "Aquí tienes. Son cuatro euros en total. ¿Pagas con tarjeta o en efectivo?",
          spaniardRepArm: "Ահա: Ընդհանուր չորս եվրո է: Վճարում եք քարտո՞վ, թե՞ կանխիկ:",
          touristOptions: [
            { id: "op5", textSpanish: "Con tarjeta, por favor.", textArm: "Քարտով, խնդրում եմ:", nextNodeId: "end_success", isEnd: true, scoreGained: 12 },
            { id: "op6", textSpanish: "En efectivo. Aquí tiene cinco euros.", textArm: "Կանխիկ: Ահա հինգ եվրո:", nextNodeId: "change", scoreGained: 12 }
          ]
        },
        "change": {
          id: "change",
          spaniardResponse: "Tu cambio: un euro. ¡Muchas gracias, buen día!",
          spaniardRepArm: "Ձեր մանրը՝ մեկ եվրո: Շատ շնորհակալություն, բարի օր:",
          touristOptions: [
            { id: "op7", textSpanish: "Gracias, adiós.", textArm: "Շնորհակալություն, հաջողություն:", nextNodeId: "end_success", isEnd: true, scoreGained: 10 }
          ]
        }
      }
    }
  },
  {
    id: 5,
    titleArm: "Հագուստի խանութ",
    titleEsp: "La Tienda de Ropa",
    icon: "ShoppingBag",
    descriptionArm: "Ինչպես հարցնել չափսը, գույնը, փորձասենյակի տեղը և զեղչերը:",
    phrases: [
      { id: "s1", spanish: "¿Tienen esta camiseta en la talla M?", armenian: "Այս շապիկից M չափսն ունե՞ք:", pronunciation: "տիե՛նեն է՛ստա կամիսե՛տա էն լա տա՛լյա է՛մե" },
      { id: "s2", spanish: "¿Dónde están los probadores?", armenian: "Որտե՞ղ են հանդերձարանները / փորձասենյակները:", pronunciation: "դո՛նդե էստա՛ն լոս պռոբադո՛ռես" },
      { id: "s3", spanish: "Me queda demasiado grande.", armenian: "Ինձ վրա չափազանց մեծ է:", pronunciation: "մե կե՛դա դեմասյա՛դո գռա՛նդե" },
      { id: "s4", spanish: "¿Hay descuento para estos pantalones?", armenian: "Այս տաբատի համար զեղչ կա՞:", pronunciation: "այ դեսկուե՛նտո պառա է՛ստոս պանտալո՛նես" },
      { id: "s5", spanish: "Quiero devolver este jersey.", armenian: "Ես ուզում եմ վերադարձնել այս սվիտերը:", pronunciation: "կիե՛ռո դեբոլբե՛ռ է՛ստե խե՛ռսեյ" }
    ],
    dialogue: [
      { id: "sd1", speaker: "spaniard", speakerNameArm: "Վաճառող", spanish: "¡Hola! ¿Buscas alguna talla en especial?", armenian: "Ողջո՛ւյն: Կոնկրետ չա՞փս ես փնտրում:" },
      { id: "sd2", speaker: "tourist", speakerNameArm: "Զբոսաշրջիկ", spanish: "Sí, necesito estos pantalones en la talla cuarenta.", armenian: "Այո, ինձ պետք է այս տաբատը 40 չափսով:" },
      { id: "sd3", speaker: "spaniard", speakerNameArm: "Վաճառող", spanish: "Voy a buscar. Sí, tenemos. ¿Quieres probártelos?", armenian: "Փնտրեմ: Այո, ունենք: Ցանկանո՞ւմ եք փորձել:" },
      { id: "sd4", speaker: "tourist", speakerNameArm: "Զբոսաշրջիկ", spanish: "Sí, gracias. ¿Dónde están los probadores?", armenian: "Այո, շնորհակալություն: Որտե՞ղ են հանդերձարանները:" },
      { id: "sd5", speaker: "spaniard", speakerNameArm: "Վաճառող", spanish: "Están al fondo, a la derecha.", armenian: "Վերջում են, դեպի աջ:" }
    ],
    quiz: [
      {
        id: "sq1",
        situationArm: "Հագուստի խանութում ցանկանում եք հարցնել, թե որտեղ է հանդերձարանը (fitting room)։ Ինչպե՞ս կհարցնեք:",
        options: [
          "¿Dónde está el baño?",
          "¿Dónde están los probadores?",
          "¿Dónde pago el dinero?"
        ],
        correctIndex: 1,
        explanationArm: "«¿Dónde están los probadores?» նշանակում է «Որտե՞ղ են հանդերձարանները»:"
      }
    ],
    wordScramble: [
      {
        id: "sws1",
        armenian: "Ինձ պետք է ավելի փոքր չափս",
        correctSpanish: "Necesito una talla más pequeña",
        scrambledWords: ["más", "Necesito", "talla", "pequeña", "una"]
      }
    ],
    errorFix: [
      {
        id: "sef2",
        armenian: "Այս շապիկը շատ թանկ է:",
        wrongSpanish: "Esta camisa es muy caro.",
        correctSpanish: "Esta camisa es muy cara.",
        errorExplanationArm: "Քանի որ «la camisa»-ն իգական սեռի է, ածականը նույնպես պետք է լինի իգական սեռի՝ «cara», այլ ոչ թե «caro»:"
      }
    ],
    roleplay: {
      startNodeId: "start",
      nodes: {
        "start": {
          id: "start",
          spaniardResponse: "¡Hola! ¿Necesitas ayuda con alguna prenda?",
          spaniardRepArm: "Ողջո՜ւյն: Օգնության կարիք ունե՞ք որևէ հագուստ ընտրելիս:",
          touristOptions: [
            { id: "op1", textSpanish: "Hola. Busco una chaqueta negra.", textArm: "Ողջույն: Փնտրում եմ սև բաճկոն:", nextNodeId: "jacket_color", scoreGained: 10 },
            { id: "op2", textSpanish: "No, gracias. Solo estoy mirando.", textArm: "Ոչ, շնորհակալություն: Ուղղակի նայում եմ:", nextNodeId: "end_success", isEnd: true, scoreGained: 5 }
          ]
        },
        "jacket_color": {
          id: "jacket_color",
          spaniardResponse: "Tenemos esta de aquí. ¿Qué talla usas?",
          spaniardRepArm: "Ունենք ահա այս մեկը: Ի՞նչ չափս եք հագնում:",
          touristOptions: [
            { id: "op3", textSpanish: "Uso la talla M. ¿Puedo probármela?", textArm: "M չափս եմ հագնում: Կարո՞ղ եմ փորձել:", nextNodeId: "try_on", scoreGained: 15 }
          ]
        },
        "try_on": {
          id: "try_on",
          spaniardResponse: "¡Claro! Los probadores están al fondo. ... ¿Qué tal te queda?",
          spaniardRepArm: "Իհարկե: Փորձասենյակները վերջում են: ... Ինչպե՞ս է նստում Ձեզ վրա:",
          touristOptions: [
            { id: "op4", textSpanish: "Me queda perfecta. Me la llevo.", textArm: "Կատարյալ է նստում: Ես սա վերցնում եմ:", nextNodeId: "cashier", scoreGained: 15 },
            { id: "op5", textSpanish: "Es muy grande. ¿Tienen una talla S?", textArm: "Շատ մեծ է: S չափսն ունե՞ք:", nextNodeId: "check_s", scoreGained: 12 }
          ]
        },
        "check_s": {
          id: "check_s",
          spaniardResponse: "Lo siento, la talla S está agotada. ¿Quieres ver otra chaqueta?",
          spaniardRepArm: "Ցավում եմ, S չափսը սպառվել է: Կցանկանա՞ք այլ բաճկոն նայել:",
          touristOptions: [
            { id: "op6", textSpanish: "No, gracias. Adiós.", textArm: "Ոչ, շնորհակալություն: Հաջողություն:", nextNodeId: "end_success", isEnd: true, scoreGained: 5 }
          ]
        },
        "cashier": {
          id: "cashier",
          spaniardResponse: "¡Excelente elección! Pase por caja para pagar.",
          spaniardRepArm: "Հիանալի ընտրություն: Անցեք դրամարկղ վճարելու համար:",
          touristOptions: [
            { id: "op7", textSpanish: "Gracias. ¿Se puede pagar con móvil?", textArm: "Շնորհակալություն: Կարո՞ղ եմ հեռախոսով վճարել:", nextNodeId: "end_success", isEnd: true, scoreGained: 10 }
          ]
        }
      }
    }
  },
  {
    id: 6,
    titleArm: "Սուպերմարկետ",
    titleEsp: "El Supermercado",
    icon: "ShoppingBag",
    descriptionArm: "Ինչպես գտնել մթերքները (միրգ, կաթ, ջուր), հարցնել սայլակի տեղը և կշռել մրգերը:",
    phrases: [
      { id: "sm1", spanish: "¿Dónde puedo encontrar el aceite de oliva?", armenian: "Որտե՞ղ կարող եմ գտնել ձիթապտղի յուղը:", pronunciation: "դո՛նդե պուե՛դո էնկոնտռա՛ռ էլ ասե՛յտե դե օլի՛բա" },
      { id: "sm2", spanish: "Necesito un carro de la compra.", armenian: "Ինձ գնումների սայլակ է պետք:", pronunciation: "նեսեսի՛տո ուն կա՛ռո դե լա կո՛մպռա" },
      { id: "sm3", spanish: "¿Tengo que pesar la fruta aquí?", armenian: "Միրգը պե՞տք է այստեղ կշռեմ:", pronunciation: "տե՛նգո կե պեսա՛ռ լա ֆռո՛ւտա ակի՛" },
      { id: "sm4", spanish: "¿Dónde están las bolsas plásticas?", armenian: "Որտե՞ղ են պլաստիկ տոպրակները:", pronunciation: "դո՛նդե էստա՛ն լաս բո՛լսաս պլա՛ստիկաս" },
      { id: "sm5", spanish: "Quiero pagar en efectivo.", armenian: "Ուզում եմ կանխիկ վճարել:", pronunciation: "կիե՛ռո պագա՛ռ էն էֆեկտի՛բո" }
    ],
    dialogue: [
      { id: "smd1", speaker: "spaniard", speakerNameArm: "Աշխատակից", spanish: "Hola. ¿Busca algún producto?", armenian: "Ողջույն: Ինչ-որ ապրա՞նք եք փնտրում:" },
      { id: "smd2", speaker: "tourist", speakerNameArm: "Զբոսաշրջիկ", spanish: "Sí, por favor. ¿Dónde está la leche fresca?", armenian: "Այո, խնդրում եմ: Որտե՞ղ է թարմ կաթը:" },
      { id: "smd3", speaker: "spaniard", speakerNameArm: "Աշխատակից", spanish: "Está en el pasillo cuatro, al lado de los yogures.", armenian: "Չորրորդ միջանցքում է, յոգուրտների կողքին:" },
      { id: "smd4", speaker: "tourist", speakerNameArm: "Զբոսաշրջիկ", spanish: "Muchas gracias. ¿Y para pesar las manzanas?", armenian: "Շատ շնորհակալություն: Իսկ խնձորները կշռելո՞ւ համար:" },
      { id: "smd5", speaker: "spaniard", speakerNameArm: "Աշխատակից", spanish: "Hay una báscula automática al final del pasillo.", armenian: "Միջանցքի վերջում կա ավտոմատ կշեռք:" }
    ],
    quiz: [
      {
        id: "smq1",
        situationArm: "Սուպերմարկետում հարցնում եք, թե որտեղ է ձիթապտղի ձեթը: Ի՞նչ կասեք:",
        options: [
          "¿Dónde está el baño?",
          "¿Dónde está el aceite de oliva?",
          "Quiero comprar una mesa."
        ],
        correctIndex: 1,
        explanationArm: "«¿Dónde está el aceite de oliva?» նշանակում է «Որտե՞ղ է ձիթապտղի յուղը»:"
      }
    ],
    wordScramble: [
      {
        id: "smws1",
        armenian: "Ինձ գնումների տոպրակ է պետք",
        correctSpanish: "Necesito una bolsa de plástico",
        scrambledWords: ["plástico", "Necesito", "una", "bolsa", "de"]
      }
    ],
    errorFix: [
      {
        id: "smef1",
        armenian: "Որտե՞ղ է թարմ կաթը:",
        wrongSpanish: "¿ Dónde están la leche fresca ?",
        correctSpanish: "¿Dónde está la leche fresca?",
        errorExplanationArm: "Քանի որ «la leche» (կաթ) եզակի թիվ է, պետք է օգտագործել «está» (եզակի), այլ ոչ թե «están» (հոգնակի):"
      }
    ],
    roleplay: {
      startNodeId: "start",
      nodes: {
        "start": {
          id: "start",
          spaniardResponse: "Buenas tardes. ¿Trae sus propias bolsas o necesita una?",
          spaniardRepArm: "Բարի օր: Ձեր սեփական տոպրակները բերե՞լ եք, թե՞ Ձեզ տոպրակ է պետք:",
          touristOptions: [
            { id: "op1", textSpanish: "Necesito dos bolsas, por favor.", textArm: "Երկու տոպրակ է պետք, խնդրում եմ:", nextNodeId: "how_pay", scoreGained: 10 },
            { id: "op2", textSpanish: "No, tengo mi bolsa aquí.", textArm: "Ոչ, իմ տոպրակն այստեղ է:", nextNodeId: "how_pay", scoreGained: 10 }
          ]
        },
        "how_pay": {
          id: "how_pay",
          spaniardResponse: "Estupendo. Son doce euros con cuarenta céntimos. ¿Cómo va a pagar?",
          spaniardRepArm: "Հիանալի է: 12 եվրո 40 ցենտ է: Ինչպե՞ս եք վճարելու:",
          touristOptions: [
            { id: "op3", textSpanish: "Quiero pagar con tarjeta de crédito.", textArm: "Ցանկանում եմ վճարել վարկային քարտով:", nextNodeId: "receipt", scoreGained: 12 },
            { id: "op4", textSpanish: "Tengo efectivo, aquí están veinte euros.", textArm: "Կանխիկ ունեմ, ահա քսան եվրո:", nextNodeId: "receipt", scoreGained: 12 }
          ]
        },
        "receipt": {
          id: "receipt",
          spaniardResponse: "Perfecto. ¿Quiere el ticket de compra?",
          spaniardRepArm: "Հիանալի է: Գնումների հսկիչ կտրոնը (չեկը) ուզո՞ւմ եք:",
          touristOptions: [
            { id: "op5", textSpanish: "Sí, deme el ticket, por favor.", textArm: "Այո, տվեք կտրոնը, խնդրում եմ:", nextNodeId: "end_success", isEnd: true, scoreGained: 10 },
            { id: "op6", textSpanish: "No, gracias, no hace falta.", textArm: "Ոչ, շնորհակալություն, պետք չէ:", nextNodeId: "end_success", isEnd: true, scoreGained: 10 }
          ]
        }
      }
    }
  },
  {
    id: 7,
    titleArm: "Տրանսպորտ / Մետրո / Ավտոբուս",
    titleEsp: "El Transporte",
    icon: "Bus",
    descriptionArm: "Ինչպես գնել տոմս, հարցնել կանգառի տեղը և հասկանալ, թե ուր է գնում ավտոբուսը:",
    phrases: [
      { id: "t1", spanish: "¿Dónde puedo comprar un billete de metro?", armenian: "Որտե՞ղ կարող եմ մետրոյի տոմս գնել:", pronunciation: "դո՛նդե պուե՛դո կոմպռա՛ռ ուն բիլյե՛տե դե մե՛տռո" },
      { id: "t2", spanish: "¿Este autobús va al centro?", armenian: "Այս ավտոբուսը գնո՞ւմ է կենտրոն:", pronunciation: "է՛ստե աուտոբո՛ւս բա ալ սե՛նտռո" },
      { id: "t3", spanish: "¿Cuál es la próxima parada?", armenian: "Ո՞րն է հաջորդ կանգառը:", pronunciation: "կուա՛լ էս լա պռո՛քսիմա պառա՛դա" },
      { id: "t4", spanish: "¿Cuánto cuesta el billete de ida y vuelta?", armenian: "Ի՞նչ արժե երկկողմանի (գնալ-գալու) տոմսը:", pronunciation: "կուա՛նտո կուե՛ստա էլ բիլյե՛տե դե ի՛դա ի բուե՛լտա" },
      { id: "t5", spanish: "Quiero un billete sencillo, por favor.", armenian: "Մեկ ուղղությամբ տոմս եմ ուզում, խնդրում եմ:", pronunciation: "կիե՛ռո ուն բիլյե՛տե սենսի՛լյո պոռ ֆաբո՛ռ" }
    ],
    dialogue: [
      { id: "td1", speaker: "spaniard", speakerNameArm: "Գանձապահ", spanish: "Hola. ¿Qué billete desea?", armenian: "Ողջույն: Ի՞նչ տոմս եք ցանկանում:" },
      { id: "td2", speaker: "tourist", speakerNameArm: "Զբոսաշրջիկ", spanish: "Hola. Quiero un abono de diez viajes para la zona uno.", armenian: "Ողջույն: Ուզում եմ տասը ուղևորության տոմս առաջին գոտու համար:" },
      { id: "td3", speaker: "spaniard", speakerNameArm: "Գանձապահ", spanish: "Muy bien. Son once euros con veinte céntimos.", armenian: "Շատ լավ: 11 եվրո 20 ցենտ է:" },
      { id: "td4", speaker: "tourist", speakerNameArm: "Զբոսաշրջիկ", spanish: "¿Se puede pagar con tarjeta?", armenian: "Կարո՞ղ եմ քարտով վճարել:" },
      { id: "td5", speaker: "spaniard", speakerNameArm: "Գանձապահ", spanish: "Sí, por supuesto. Acerque la tarjeta al lector.", armenian: "Այո, իհարկե: Մոտեցրեք քարտը ընթերցող սարքին:" }
    ],
    quiz: [
      {
        id: "tq1",
        situationArm: "Ցանկանում եք իմանալ, թե արդյոք տվյալ ավտոբուսը գնում է քաղաքի կենտրոն: Ինչպե՞ս հարցնել վարորդին:",
        options: [
          "¿Este autobús va al aeropuerto?",
          "¿Este autobús va al centro?",
          "¿Dónde está el metro?"
        ],
        correctIndex: 1,
        explanationArm: "«¿Este autobús va al centro?» նշանակում է «Այս ավտոբուսը գնո՞ւմ է կենտրոն»:"
      }
    ],
    wordScramble: [
      {
        id: "tws1",
        armenian: "Մեկ երկկողմանի տոմս, խնդրում եմ",
        correctSpanish: "Un billete de ida y vuelta",
        scrambledWords: ["billete", "de", "Un", "ida", "vuelta", "y"]
      }
    ],
    errorFix: [
      {
        id: "tef1",
        armenian: "Որտե՞ղ կարող եմ գնել տոմսեր:",
        wrongSpanish: "¿ Dónde puedo comprar billeto ?",
        correctSpanish: "¿Dónde puedo comprar billetes?",
        errorExplanationArm: "«Billetes»-ը հոգնակի թիվ է (տոմսեր) կամ եզակիի դեպքում՝ «un billete»: «Billeto» բառը սխալ գրություն է:"
      }
    ],
    roleplay: {
      startNodeId: "start",
      nodes: {
        "start": {
          id: "start",
          spaniardResponse: "¡Hola! ¿A dónde quieres viajar hoy?",
          spaniardRepArm: "Ողջո՜ւյն: Այսօր ո՞ւր եք ցանկանում մեկնել:",
          touristOptions: [
            { id: "op1", textSpanish: "Hola. Quiero ir a la Sagrada Familia.", textArm: "Ողջույն: Ցանկանում եմ գնալ Սագրադա Ֆամիլիա (Սուրբ Ընտանիքի տաճար):", nextNodeId: "recommend_metro", scoreGained: 10 },
            { id: "op2", textSpanish: "Quiero ir al aeropuerto rápido.", textArm: "Ցանկանում եմ արագ գնալ օդանավակայան:", nextNodeId: "metro_taxi", scoreGained: 10 }
          ]
        },
        "recommend_metro": {
          id: "recommend_metro",
          spaniardResponse: "La mejor opción es tomar la línea dos del metro. ¿Tienes tarjeta de transporte?",
          spaniardRepArm: "Լավագույն տարբերակը մետրոյի երկրորդ գիծը նստելն է: Տրանսպորտային քարտ ունե՞ք:",
          touristOptions: [
            { id: "op3", textSpanish: "No, ¿dónde puedo comprar una?", textArm: "Ոչ, որտե՞ղ կարող եմ գնել այն:", nextNodeId: "buy_machine", scoreGained: 12 },
            { id: "op4", textSpanish: "Sí, ya tengo mi tarjeta de metro.", textArm: "Այո, արդեն ունեմ մետրոյի իմ քարտը:", nextNodeId: "how_go", scoreGained: 10 }
          ]
        },
        "buy_machine": {
          id: "buy_machine",
          spaniardResponse: "La puedes comprar en las máquinas rojas de la entrada. ¿Necesitas ayuda?",
          spaniardRepArm: "Կարող եք գնել մուտքի մոտ գտնվող կարմիր սարքերից: Օգնության կարիք ունե՞ք:",
          touristOptions: [
            { id: "op5", textSpanish: "No, gracias. Puedo hacerlo solo.", textArm: "Ոչ, շնորհակալություն: Ինքնուրույն կարող եմ անել:", nextNodeId: "end_success", isEnd: true, scoreGained: 10 },
            { id: "op6", textSpanish: "Sí, por favor, ayúdeme.", textArm: "Այո, խնդրում եմ, օգնեք ինձ:", nextNodeId: "end_success", isEnd: true, scoreGained: 10 }
          ]
        },
        "metro_taxi": {
          id: "metro_taxi",
          spaniardResponse: "Para ir rápido puedes tomar el taxi o el Aerobús. ¿Cuál prefieres?",
          spaniardRepArm: "Արագ գնալու համար կարող եք տաքսի կամ Աերոբուս նստել: Ո՞րն եք նախընտրում:",
          touristOptions: [
            { id: "op7", textSpanish: "Prefiero el Aerobús, es más barato.", textArm: "Նախընտրում եմ Աերոբուսը, այն ավելի էժան է:", nextNodeId: "aerobus_info", scoreGained: 12 }
          ]
        },
        "aerobus_info": {
          id: "aerobus_info",
          spaniardResponse: "Excelente. Sale cada diez minutos de Plaza Cataluña. ¡Buen viaje!",
          spaniardRepArm: "Հիանալի է: Այն մեկնում է յուրաքանչյուր 10 րոպեն մեկ Կատալոնիայի հրապարակից: Բարի ճանապարհ:",
          touristOptions: [
            { id: "op8", textSpanish: "Muchas gracias por la información.", textArm: "Շատ շնորհակալություն տեղեկատվության համար:", nextNodeId: "end_success", isEnd: true, scoreGained: 10 }
          ]
        },
        "how_go": {
          id: "how_go",
          spaniardResponse: "Perfecto. Pasa la tarjeta por el torno y sube al andén L2. ¡Hasta luego!",
          spaniardRepArm: "Հիանալի է: Քարտը մոտեցրեք պտուտադռնակին (turnstile) և բարձրացեք L2 պլատֆորմ: Առայժմ:",
          touristOptions: [
            { id: "op9", textSpanish: "Muchas gracias. Adiós.", textArm: "Շատ շնորհակալություն: Հաջողություն:", nextNodeId: "end_success", isEnd: true, scoreGained: 10 }
          ]
        }
      }
    }
  },
  {
    id: 8,
    titleArm: "Ինչպես հարցնել ճանապարհը",
    titleEsp: "Preguntar por la Dirección",
    icon: "Navigation",
    descriptionArm: "Ինչպես հարցնել փողոցը, հյուրանոցի գտնվելու վայրը, մոտակա մետրոն և հասկանալ պատասխանները:",
    phrases: [
      { id: "d1", spanish: "Perdone, ¿dónde está la Plaza Mayor?", armenian: "Ներեցեք, որտե՞ղ է Պլասա Մայորը (Գլխավոր հրապարակը):", pronunciation: "պեռդո՛նե ¿դո՛նդե էստա՛ լա պլա՛սա մայո՛ռ?" },
      { id: "d2", spanish: "Busco esta dirección, ¿me puede ayudar?", armenian: "Փնտրում եմ այս հասցեն, կարո՞ղ եք ինձ օգնել:", pronunciation: "բո՛ւսկո է՛ստա դիռեկսյո՛ն ¿մե պուե՛դե այուդա՛ռ?" },
      { id: "d3", spanish: "¿Está lejos de aquí?", armenian: "Այստեղից հեռո՞ւ է:", pronunciation: "¿էստա՛ լե՛խոս դե ակի՛?" },
      { id: "d4", spanish: "Gire a la derecha en la esquina.", armenian: "Թեքվեք աջ անկյունում (պատասխանի համար):", pronunciation: "խի՛ռե ա լա դեռե՛չա էն լա էսկի՛նա" },
      { id: "d5", spanish: "Siga todo recto hasta el semáforo.", armenian: "Գնացեք ուղիղ մինչև լուսացույցը (պատասխանի համար):", pronunciation: "սի՛գա տո՛դո ռե՛կտո աստա էլ սեմա՛ֆոռո" }
    ],
    dialogue: [
      { id: "dd1", speaker: "spaniard", speakerNameArm: "Անցորդ", spanish: "Hola. ¿Necesitas ayuda?", armenian: "Ողջույն: Օգնության կարիք ունե՞ք:" },
      { id: "dd2", speaker: "tourist", speakerNameArm: "Զբոսաշրջիկ", spanish: "Hola. Sí. Perdone, ¿dónde está la estación de tren más cercana?", armenian: "Ողջույն: Այո: Ներեցեք, որտե՞ղ է ամենամոտ երկաթուղային կայարանը:" },
      { id: "dd3", speaker: "spaniard", speakerNameArm: "Անցորդ", spanish: "Está muy cerca. Siga todo recto dos manzanas y gire a la izquierda.", armenian: "Շատ մոտ է: Գնացեք ուղիղ երկու թաղամաս և թեքվեք ձախ:" },
      { id: "dd4", speaker: "tourist", speakerNameArm: "Զբոսաշրջիկ", spanish: "¿Está a pie o debo tomar un taxi?", armenian: "Ոտքո՞վ է, թե՞ պետք է տաքսի նստեմ:" },
      { id: "dd5", speaker: "spaniard", speakerNameArm: "Անցորդ", spanish: "A pie, son solo cinco minutos. Es fácil.", armenian: "Ոտքով, ընդամենը հինգ րոպե է: Հեշտ է:" }
    ],
    quiz: [
      {
        id: "dq1",
        situationArm: "Անցորդը Ձեզ ասում է՝ «Gire a la izquierda»: Ի՞նչ է դա նշանակում:",
        options: [
          "Գնացեք ուղիղ:",
          "Թեքվեք ձախ:",
          "Թեքվեք աջ:"
        ],
        correctIndex: 1,
        explanationArm: "«Izquierda» նշանակում է «ձախ»: «Gire a la izquierda» նշանակում է «թեքվեք ձախ»:"
      }
    ],
    wordScramble: [
      {
        id: "dws1",
        armenian: "Ներեցեք, որտե՞ղ է կայարանը",
        correctSpanish: "Disculpe dónde está la estación",
        scrambledWords: ["estación", "dónde", "está", "Disculpe", "la"]
      }
    ],
    errorFix: [
      {
        id: "def2_1",
        armenian: "Մետրոն մոտ է այստեղից:",
        wrongSpanish: "El metro es cerca de aquí.",
        correctSpanish: "El metro está cerca de aquí.",
        errorExplanationArm: "«Cerca» (մոտ) բառի դեպքում օգտագործվում է «estar» բայը (está), քանի որ դա ժամանակավոր կամ տեղակայված վիճակ է, ոչ թե մշտական բնութագիր («ser» / «es»):"
      }
    ],
    roleplay: {
      startNodeId: "start",
      nodes: {
        "start": {
          id: "start",
          spaniardResponse: "¡Hola! Te veo un poco perdido con el mapa. ¿Buscas un sitio?",
          spaniardRepArm: "Ողջո՜ւյն: Քեզ մի քիչ մոլորված եմ տեսնում քարտեզով: Ինչ-որ տե՞ղ ես փնտրում:",
          touristOptions: [
            { id: "op1", textSpanish: "Hola, sí. Busco el museo del Prado.", textArm: "Ողջույն, այո: Փնտրում եմ Պրադո թանգարանը:", nextNodeId: "prado_way", scoreGained: 10 },
            { id: "op2", textSpanish: "Perdone, ¿dónde está el metro más cercano?", textArm: "Ներեցեք, որտե՞ղ է ամենամոտ մետրոն:", nextNodeId: "metro_way", scoreGained: 10 }
          ]
        },
        "prado_way": {
          id: "prado_way",
          spaniardResponse: "¡Ah, el Prado! Es fácil. Sigue todo recto por esta calle diez minutos. ¿Está lejos para ti?",
          spaniardRepArm: "Օհ, Պրադո՞ն: Հեշտ է: Այս փողոցով ուղիղ գնա տասը րոպե: Քեզ համար հեռո՞ւ է:",
          touristOptions: [
            { id: "op3", textSpanish: "No, diez minutos a pie está bien.", textArm: "Ոչ, տասը րոպե ոտքով լավ է:", nextNodeId: "end_success", isEnd: true, scoreGained: 12 },
            { id: "op4", textSpanish: "¿Hay un autobús para ir allí?", textArm: "Այնտեղ գնալու ավտոբուս կա՞:", nextNodeId: "bus_option", scoreGained: 12 }
          ]
        },
        "bus_option": {
          id: "bus_option",
          spaniardResponse: "Sí, el autobús número diez te deja en la puerta. La parada está allí enfrente.",
          spaniardRepArm: "Այո, տասը համարի ավտոբուսը Ձեզ հենց մուտքի մոտ կթողնի: Կանգառը դիմացն է:",
          touristOptions: [
            { id: "op5", textSpanish: "¡Genial! Muchas gracias por tu ayuda.", textArm: "Հիանալի է: Շատ շնորհակալություն օգնության համար:", nextNodeId: "end_success", isEnd: true, scoreGained: 15 }
          ]
        },
        "metro_way": {
          id: "metro_way",
          spaniardResponse: "Gira a la derecha en la esquina y camina cien metros. Hay una entrada de metro roja. ¿La ves?",
          spaniardRepArm: "Անկյունում թեքվիր աջ և քայլիր հարյուր մետր: Այնտեղ կարմիր մետրոյի մուտք կա: Տեսնո՞ւմ ես:",
          touristOptions: [
            { id: "op6", textSpanish: "Sí, la veo. Muchas gracias.", textArm: "Այո, տեսնում եմ: Շատ շնորհակալություն:", nextNodeId: "end_success", isEnd: true, scoreGained: 15 }
          ]
        }
      }
    }
  },
  {
    id: 9,
    titleArm: "Ծանոթություն և small talk",
    titleEsp: "Presentación y Small Talk",
    icon: "MessageSquare",
    descriptionArm: "Ինչպես ողջունել, ներկայանալ, ներողություն խնդրել և պարզ զրույց վարել տեղացիների հետ:",
    phrases: [
      { id: "st1", spanish: "Hola, me llamo Armen. ¿Y tú?", armenian: "Ողջույն, իմ անունը Արմեն է: Իսկ քո՞ւնը:", pronunciation: "օ՛լա մե լյա՛մո առմե՛ն ¿ի տու?" },
      { id: "st2", spanish: "Encantado de conocerle.", armenian: "Հաճելի է Ձեզ հետ ծանոթանալ:", pronunciation: "էնկանտա՛դո դե կոնոսե՛ռլե" },
      { id: "st3", spanish: "¿De dónde eres? - Soy de Armenia.", armenian: "Որտեղի՞ց ես: - Ես Հայաստանից եմ:", pronunciation: "¿դե դո՛նդե է՛ռես? սոյ դե առմե՛նիա" },
      { id: "st4", spanish: "Hablo un poco de español.", armenian: "Մի փոքր խոսում եմ իսպաներեն:", pronunciation: "ա՛բլո ուն պո՛կո դե էսպանյո՛լ" },
      { id: "st5", spanish: "Muchas gracias por tu amabilidad.", armenian: "Շատ շնորհակալություն քո բարության համար:", pronunciation: "մո՛ւչաս գռա՛սիաս պոռ տու ամաբիլիդա՛դ" }
    ],
    dialogue: [
      { id: "std1", speaker: "spaniard", speakerNameArm: "Իսպանացի", spanish: "¡Hola! Buenas tardes. ¿Cómo te llamas?", armenian: "Ողջո՛ւյն: Բարի օր: Ի՞նչ է անունդ:" },
      { id: "std2", speaker: "tourist", speakerNameArm: "Զբոսաշրջիկ", spanish: "Hola. Me llamo Gohar. ¿Y tú?", armenian: "Ողջույն: Անունս Գոհար է: Իսկ քո՞ւնը:" },
      { id: "std3", speaker: "spaniard", speakerNameArm: "Իսպանացի", spanish: "Me llamo Carlos. ¿De dónde eres, Gohar?", armenian: "Անունս Կառլոս է: Որտեղի՞ց ես, Գոհար:" },
      { id: "std4", speaker: "tourist", speakerNameArm: "Զբոսաշրջիկ", spanish: "Soy de Armenia, de Ereván. Es mi primera vez en España.", armenian: "Հայաստանից եմ, Երևանից: Առաջին անգամն է Իսպանիայում:" },
      { id: "std5", speaker: "spaniard", speakerNameArm: "Իսպանացի", spanish: "¡Oh, fantástico! Bienvenido. Tu español es muy bueno.", armenian: "Օհ, հիանալի՜ է: Բարի գալուստ: Քո իսպաներենը շատ լավն է:" }
    ],
    quiz: [
      {
        id: "stq1",
        situationArm: "Ինչ-որ մեկին ծանոթանալիս ցանկանում եք ասել՝ «Հաճելի է ծանոթանալ»։ Ինչպե՞ս կասեք իսպաներեն:",
        options: [
          "Muchas gracias.",
          "Encantado de conocerte.",
          "¿Cómo te llamas?"
        ],
        correctIndex: 1,
        explanationArm: "«Encantado de conocerte» (կամ «Encantada...» եթե խոսողը կին է) նշանակում է «Հաճելի է ծանոթանալ»:"
      }
    ],
    wordScramble: [
      {
        id: "stws1",
        armenian: "Ես Հայաստանից եմ",
        correctSpanish: "Yo soy de Armenia",
        scrambledWords: ["Armenia", "soy", "de", "Yo"]
      }
    ],
    errorFix: [
      {
        id: "stef1",
        armenian: "Իմ անունը Մարիա է:",
        wrongSpanish: "Me llama María.",
        correctSpanish: "Me llamo María.",
        errorExplanationArm: "«Me llamo»-ն նշանակում է «ես կոչվում եմ» (1-ին դեմք): «Me llama»-ն նշանակում է «նա ինձ կանչում է»:"
      }
    ],
    roleplay: {
      startNodeId: "start",
      nodes: {
        "start": {
          id: "start",
          spaniardResponse: "¡Hola! Soy Javier. ¿Cómo te llamas?",
          spaniardRepArm: "Ողջո՜ւյն: Ես Խավիերն եմ: Ի՞նչ է անունդ:",
          touristOptions: [
            { id: "op1", textSpanish: "Hola, me llamo Armen. Encantado.", textArm: "Ողջույն, իմ անունը Արմեն է: Հաճելի է:", nextNodeId: "where_from", scoreGained: 10 },
            { id: "op2", textSpanish: "Soy de Armenia. ¿Y tú?", textArm: "Ես Հայաստանից եմ: Իսկ դո՞ւ:", nextNodeId: "where_from_direct", scoreGained: 10 }
          ]
        },
        "where_from": {
          id: "where_from",
          spaniardResponse: "¡Igualmente! ¿De qué país eres, Armen?",
          spaniardRepArm: "Փոխադարձաբար: Ո՞ր երկրից ես, Արմեն:",
          touristOptions: [
            { id: "op3", textSpanish: "Soy de Armenia, de Ereván.", textArm: "Հայաստանից եմ, Երևանից:", nextNodeId: "like_spain", scoreGained: 12 }
          ]
        },
        "where_from_direct": {
          id: "where_from_direct",
          spaniardResponse: "¡Qué bien! Yo soy de Madrid. ¿Te gusta España?",
          spaniardRepArm: "Ինչ լավ է: Ես Մադրիդից եմ: Քեզ դո՞ւր է գալիս Իսպանիան:",
          touristOptions: [
            { id: "op4", textSpanish: "Sí, me encanta España, es hermosa.", textArm: "Այո, ես հիացած եմ Իսպանիայով, այն գեղեցիկ է:", nextNodeId: "end_success", isEnd: true, scoreGained: 15 }
          ]
        },
        "like_spain": {
          id: "like_spain",
          spaniardResponse: "¡Qué interesante! ¿Es tu primera vez aquí?",
          spaniardRepArm: "Ի՜նչ հետաքրքիր է: Առաջին անգա՞մդ է այստեղ:",
          touristOptions: [
            { id: "op5", textSpanish: "Sí, es mi primera vez. Me gusta mucho.", textArm: "Այո, իմ առաջին անգամն է: Ինձ շատ է դուր գալիս:", nextNodeId: "end_success", isEnd: true, scoreGained: 15 }
          ]
        }
      }
    }
  },
  {
    id: 10,
    titleArm: "Զբոսաշրջային վայրեր",
    titleEsp: "Lugares Turísticos",
    icon: "MapPin",
    descriptionArm: "Ինչպես հարցնել թանգարանի աշխատանքային ժամերը, լուսանկարելու թույլտվությունը և տեղեկատվական կենտրոնը:",
    phrases: [
      { id: "l1", spanish: "¿A qué hora abre el museo?", armenian: "Ո՞ր ժամին է բացվում թանգարանը:", pronunciation: "¿ա կե օ՛ռա ա՛բռե էլ մուզե՛ո?" },
      { id: "l2", spanish: "¿Se pueden hacer fotos aquí?", armenian: "Կարելի՞ է այստեղ լուսանկարել:", pronunciation: "¿սե պուե՛դեն ասե՛ռ ֆո՛տոս ակի՛?" },
      { id: "l3", spanish: "¿Dónde está la oficina de turismo?", armenian: "Որտե՞ղ է տուրիստական տեղեկատվական կենտրոնը:", pronunciation: "¿դո՛նդե էստա՛ լա օֆիսի՛նա դե տո՞ւռիսմո" },
      { id: "l4", spanish: "Quiero una audioguía en inglés.", armenian: "Ցանկանում եմ աուդիոգիդ անգլերենով:", pronunciation: "կիե՛ռո ունա աուդիոգի՛ա էն ինգլե՛ս" },
      { id: "l5", spanish: "La entrada para estudiantes, por favor.", armenian: "Ուսանողական տոմս, խնդրում եմ:", pronunciation: "լա էնտռա՛դա պառա էստուդիա՛նտես պոռ ֆաբո՛ռ" }
    ],
    dialogue: [
      { id: "ld1", speaker: "spaniard", speakerNameArm: "Գիդ / Աշխատակից", spanish: "Buenas tardes. Bienvenidos al museo Reina Sofía.", armenian: "Բարի օր: Բարի գալուստ Ռեյնա Սոֆիա թանգարան:" },
      { id: "ld2", speaker: "tourist", speakerNameArm: "Զբոսաշրջիկ", spanish: "Hola. ¿Cuánto cuesta la entrada general?", armenian: "Ողջույն: Ի՞նչ արժե ընդհանուր տոմսը:" },
      { id: "ld3", speaker: "spaniard", speakerNameArm: "Աշխատակից", spanish: "Cuesta ocho euros. Pero los estudiantes tienen descuento.", armenian: "Արժե ութ եվրո: Բայց ուսանողները զեղչ ունեն:" },
      { id: "ld4", speaker: "tourist", speakerNameArm: "Զբոսաշրջիկ", spanish: "Excelente. Soy estudiante, aquí tiene mi carnet.", armenian: "Հիանալի է: Ես ուսանող եմ, ահա իմ վկայականը:" },
      { id: "ld5", speaker: "spaniard", speakerNameArm: "Աշխատակից", spanish: "Muy bien, entonces son cuatro euros. ¡Disfrute de la visita!", armenian: "Շատ լավ, այդ դեպքում չորս եվրո է: Վայելեք այցը:" }
    ],
    quiz: [
      {
        id: "lq1",
        situationArm: "Ցանկանում եք հարցնել՝ արդյոք կարելի է նկարել տաճարի ներսում: Ինչպե՞ս հարցնել:",
        options: [
          "¿Puedo comer aquí?",
          "¿Se pueden hacer fotos?",
          "¿Dónde compro un mapa?"
        ],
        correctIndex: 1,
        explanationArm: "«¿Se pueden hacer fotos?» նշանակում է «Կարելի՞ է նկարել»:"
      }
    ],
    wordScramble: [
      {
        id: "lws1",
        armenian: "Որտե՞ղ է տուրիստական գրասենյակը",
        correctSpanish: "Dónde está la oficina de turismo",
        scrambledWords: ["turismo", "está", "oficina", "dónde", "la", "de"]
      }
    ],
    errorFix: [
      {
        id: "lef3",
        armenian: "Թանգարանը փակ է այսօր:",
        wrongSpanish: "El museo es cerrado hoy.",
        correctSpanish: "El museo está cerrado hoy.",
        errorExplanationArm: "Փակ լինելը ժամանակավոր վիճակ է, ուստի պետք է օգտագործել «estar» (está cerrada / cerrado), այլ ոչ թե «ser» (es):"
      }
    ],
    roleplay: {
      startNodeId: "start",
      nodes: {
        "start": {
          id: "start",
          spaniardResponse: "¡Hola! Bienvenidos al Palacio Real. ¿Tienen sus entradas listas?",
          spaniardRepArm: "Ողջո՜ւյն: Բարի գալուստ Արքայական պալատ: Ձեր տոմսերը պատրա՞ստ են:",
          touristOptions: [
            { id: "op1", textSpanish: "Sí, las tengo en mi móvil.", textArm: "Այո, դրանք հեռախոսիս մեջ են:", nextNodeId: "audioguide", scoreGained: 10 },
            { id: "op2", textSpanish: "No, ¿dónde puedo comprar las entradas?", textArm: "Ոչ, որտե՞ղ կարող եմ գնել տոմսերը:", nextNodeId: "ticket_office", scoreGained: 10 }
          ]
        },
        "ticket_office": {
          id: "ticket_office",
          spaniardResponse: "La taquilla está a la izquierda, detrás de la cola. Vuelva cuando las tenga.",
          spaniardRepArm: "Տոմսարկղը ձախ կողմում է, հերթի հետևում: Վերադարձեք, երբ տոմսերը կունենաք:",
          touristOptions: [
            { id: "op3", textSpanish: "Vale, iré allí ahora.", textArm: "Լավ, հիմա կգնամ այնտեղ:", nextNodeId: "end_fail", isEnd: true, scoreGained: 5 }
          ]
        },
        "audioguide": {
          id: "audioguide",
          spaniardResponse: "¡Perfecto! Puede pasar. ¿Desean alquilar una audioguía por tres euros?",
          spaniardRepArm: "Հիանալի է: Կարող եք անցնել: Ցանկանո՞ւմ եք վարձել աուդիոգիդ երեք եվրոյով:",
          touristOptions: [
            { id: "op4", textSpanish: "Sí, por favor, en inglés.", textArm: "Այո, խնդրում եմ, անգլերենով:", nextNodeId: "enjoy", scoreGained: 12 },
            { id: "op5", textSpanish: "No, gracias. Prefiero leer los carteles.", textArm: "Ոչ, շնորհակալություն: Նախընտրում եմ կարդալ ցուցանակները:", nextNodeId: "enjoy", scoreGained: 10 }
          ]
        },
        "enjoy": {
          id: "enjoy",
          spaniardResponse: "Excelente. Por favor, recuerden que no se permite usar flash. ¡Buen paseo!",
          spaniardRepArm: "Հիանալի է: Խնդրում ենք հիշել, որ լուսարձակ (flash) օգտագործել չի թույլատրվում: Հաճելի զբոսանք:",
          touristOptions: [
            { id: "op6", textSpanish: "Entendido, gracias. Adiós.", textArm: "Հասկանալի է, շնորհակալություն: Հաջողություն:", nextNodeId: "end_success", isEnd: true, scoreGained: 10 }
          ]
        }
      }
    }
  },
  {
    id: 11,
    titleArm: "Տոմսերի գնում",
    titleEsp: "Comprar Entradas",
    icon: "Ticket",
    descriptionArm: "Ինչպես տոմսեր գնել համերգների, ֆուտբոլային խաղերի կամ թանգարանների համար:",
    phrases: [
      { id: "b1", spanish: "Quiero comprar una entrada para el concierto.", armenian: "Ցանկանում եմ համերգի տոմս գնել:", pronunciation: "կիե՛ռո կոմպռա՛ռ ունա էնտռա՛դա պառա էլ կոնսիե՛ռտո" },
      { id: "b2", spanish: "¿Quedan entradas para este sábado?", armenian: "Այս շաբաթ օրվա համար տոմսեր մնացե՞լ են:", pronunciation: "կե՛դան էնտռա՛դաս պառա է՛ստե սա՛բադո" },
      { id: "b3", spanish: "¿Hay tarifa reducida para niños?", armenian: "Երեխաների համար զեղչված սակագին կա՞:", pronunciation: "այ տառի՛ֆա ռեդուսի՛դա պառա նի՛նյոս" },
      { id: "b4", spanish: "La función ya está agotada.", armenian: "Ներկայացման բոլոր տոմսերը սպառված են (պատասխանի համար):", pronunciation: "լա ֆունսյո՛ն յա էստա՛ ագոտա՛դա" },
      { id: "b5", spanish: "¿Puedo pagar online?", armenian: "Կարո՞ղ եմ օնլայն վճարել:", pronunciation: "պուե՛դո պագա՛ռ օնլա՛յն" }
    ],
    dialogue: [
      { id: "bd1", speaker: "spaniard", speakerNameArm: "Գանձապահ", spanish: "Hola. ¿Para qué evento quiere comprar entradas?", armenian: "Ողջույն: Ո՞ր միջոցառման համար եք ցանկանում տոմսեր գնել:" },
      { id: "bd2", speaker: "tourist", speakerNameArm: "Զբոսաշրջիկ", spanish: "Hola. Para el partido de fútbol del Barcelona de mañana.", armenian: "Ողջույն: Վաղվա Բարսելոնայի ֆուտբոլային խաղի համար:" },
      { id: "bd3", speaker: "spaniard", speakerNameArm: "Գանձապահ", spanish: "Solo quedan asientos en la planta alta. ¿Está bien?", armenian: "Միայն վերին հարկի նստատեղերն են մնացել: Լա՞վ է:" },
      { id: "bd4", speaker: "tourist", speakerNameArm: "Զբոսաշրջիկ", spanish: "Sí, perfecto. Quiero dos entradas, por favor.", armenian: "Այո, հիանալի է: Երկու տոմս եմ ուզում, խնդրում եմ:" },
      { id: "bd5", speaker: "spaniard", speakerNameArm: "Գանձապահ", spanish: "Muy bien. Son cincuenta euros en total.", armenian: "Շատ լավ: Ընդհանուր հիսուն եվրո է:" }
    ],
    quiz: [
      {
        id: "bq1",
        situationArm: "Տոմսարկղի աշխատակիցն ասում է՝ «La función está agotada»: Ի՞նչ է դա նշանակում:",
        options: [
          "Ներկայացումը շուտով կսկսվի:",
          "Տոմսերը սպառվել են:",
          "Տոմսարկղը փակ է:"
        ],
        correctIndex: 1,
        explanationArm: "«Agotada» նշանակում է սպառված, այսինքն՝ տոմսերն ամբողջությամբ վաճառվել են:"
      }
    ],
    wordScramble: [
      {
        id: "bws1",
        armenian: "Երկու տոմս երեխաների համար, խնդրում եմ",
        correctSpanish: "Dos entradas para niños por favor",
        scrambledWords: ["para", "niños", "entradas", "Dos", "favor", "por"]
      }
    ],
    errorFix: [
      {
        id: "bef4",
        armenian: "Ես ուզում եմ մեկ տոմս գնել:",
        wrongSpanish: "Quiero comprar un entrada.",
        correctSpanish: "Quiero comprar una entrada.",
        errorExplanationArm: "«Entrada» բառը իգական սեռի է (la entrada), ուստի անորոշ հոդը պետք է լինի «una», այլ ոչ թե «un»:"
      }
    ],
    roleplay: {
      startNodeId: "start",
      nodes: {
        "start": {
          id: "start",
          spaniardResponse: "¡Hola! ¿Para qué película de cine quieres tu entrada?",
          spaniardRepArm: "Ողջո՜ւյն: Կինոյի ո՞ր ֆիլմի համար եք ցանկանում տոմս գնել:",
          touristOptions: [
            { id: "op1", textSpanish: "Hola. Para la película de las ocho de la tarde.", textArm: "Ողջույն: Երեկոյան ժամը ութի ֆիլմի համար:", nextNodeId: "any_discount", scoreGained: 10 }
          ]
        },
        "any_discount": {
          id: "any_discount",
          spaniardResponse: "Perfecto. Son siete euros. ¿Tiene algún carnet de estudiante o carnet joven?",
          spaniardRepArm: "Հիանալի է: Յոթ եվրո է: Ուսանողական կամ երիտասարդական քարտ ունե՞ք:",
          touristOptions: [
            { id: "op2", textSpanish: "Sí, tengo un carnet de estudiante.", textArm: "Այո, ունեմ ուսանողական վկայական:", nextNodeId: "discount_applied", scoreGained: 12 },
            { id: "op3", textSpanish: "No, entrada general, por favor.", textArm: "Ոչ, սովորական տոմս, խնդրում եմ:", nextNodeId: "ready_ticket", scoreGained: 10 }
          ]
        },
        "discount_applied": {
          id: "discount_applied",
          spaniardResponse: "Excelente, tiene un descuento del veinte por ciento. Son cinco euros con sesenta.",
          spaniardRepArm: "Հիանալի է, ունեք քսան տոկոս զեղչ: Հինգ եվրո վաթսուն ցենտ է:",
          touristOptions: [
            { id: "op4", textSpanish: "Perfecto, pago con tarjeta.", textArm: "Հիանալի է, վճարում եմ քարտով:", nextNodeId: "end_success", isEnd: true, scoreGained: 10 }
          ]
        },
        "ready_ticket": {
          id: "ready_ticket",
          spaniardResponse: "Muy bien. Aquí tiene su billete para la sala seis. ¡Que disfrute de la película!",
          spaniardRepArm: "Շատ լավ: Ահա Ձեր տոմսը վեցերորդ դահլիճի համար: Վայելեք ֆիլմը:",
          touristOptions: [
            { id: "op5", textSpanish: "Muchas gracias, adiós.", textArm: "Շատ շնորհակալություն, հաջողություն:", nextNodeId: "end_success", isEnd: true, scoreGained: 10 }
          ]
        }
      }
    }
  },
  {
    id: 12,
    titleArm: "Կորած իրեր",
    titleEsp: "Objetos Perdidos",
    icon: "HelpCircle",
    descriptionArm: "Ինչպես հայտնել կորած հեռախոսի, պայուսակի, փաստաթղթերի մասին և դիմել ոստիկանություն:",
    phrases: [
      { id: "lp1", spanish: "He perdido mi pasaporte.", armenian: "Ես կորցրել եմ անձնագիրս:", pronunciation: "է պեռդի՛դո մի պասապո՛ռտե" },
      { id: "lp2", spanish: "He dejado mi móvil en el taxi.", armenian: "Ես թողել եմ հեռախոսս տաքսու մեջ:", pronunciation: "է դեխա՛դո մի մո՛բիլ էն էլ տա՛քսի" },
      { id: "lp3", spanish: "¿Dónde está la oficina de objetos perdidos?", armenian: "Որտե՞ղ է կորած իրերի բյուրոն (lost and found):", pronunciation: "դո՛նդե էստա՛ լա օֆիսի՛նա դե օբխե՛տոս պեռդի՛դոս" },
      { id: "lp4", spanish: "Necesito llamar a la embajada de Armenia.", armenian: "Ինձ անհրաժեշտ է զանգահարել Հայաստանի դեսպանատուն:", pronunciation: "նեսեսի՛տո լյամա՛ռ ա լա էմբախա՛դա դե առմե՛նիա" },
      { id: "lp5", spanish: "Mi cartera ha sido robada.", armenian: "Իմ դրամապանակը գողացել են:", pronunciation: "მი կարտե՛ռա ա սի՛դո ռոբա՛դա" }
    ],
    dialogue: [
      { id: "lpd1", speaker: "spaniard", speakerNameArm: "Ոստիկան", spanish: "Buenos días. ¿Qué ha pasado?", armenian: "Բարի օր: Ի՞նչ է պատահել:" },
      { id: "lpd2", speaker: "tourist", speakerNameArm: "Զբոսաշրջիկ", spanish: "Hola. He perdido mi bolso en el metro con todos mis documentos.", armenian: "Ողջույն: Կորցրել եմ պայուսակս մետրոյում՝ բոլոր փաստաթղթերովս:" },
      { id: "lpd3", speaker: "spaniard", speakerNameArm: "Ոստիկան", spanish: "¿Cómo es el bolso? ¿De qué color?", armenian: "Ինչպիսի՞ն է պայուսակը: Ի՞նչ գույնի:" },
      { id: "lpd4", speaker: "tourist", speakerNameArm: "Զբոսաշրջիկ", spanish: "Es una mochila negra pequeña de cuero.", armenian: "Դա սև, կաշվե փոքրիկ մեջքապայուսակ է:" },
      { id: "lpd5", speaker: "spaniard", speakerNameArm: "Ոստիկան", spanish: "Bien, rellene este formulario por favor. Si lo encontramos, le llamaremos.", armenian: "Լավ, լրացրեք այս ձևաթուղթը, խնդրում եմ: Եթե գտնենք, կզանգահարենք Ձեզ:" }
    ],
    quiz: [
      {
        id: "lpq1",
        situationArm: "Դուք պատահաբար կորցրել եք Ձեր անձնագիրը: Ինչպե՞ս հայտնել այդ մասին ոստիկանությանը:",
        options: [
          "Quiero un billete de tren.",
          "He perdido mi pasaporte.",
          "Tengo calor."
        ],
        correctIndex: 1,
        explanationArm: "«He perdido mi pasaporte» նշանակում է «Ես կորցրել եմ իմ անձնագիրը»:"
      }
    ],
    wordScramble: [
      {
        id: "lpws1",
        armenian: "Ես կորցրել եմ իմ հեռախոսը",
        correctSpanish: "He perdido mi teléfono móvil",
        scrambledWords: ["mi", "He", "perdido", "móvil", "teléfono"]
      }
    ],
    errorFix: [
      {
        id: "lpef1",
        armenian: "Ես թողեցի դրամապանակս տաքսու մեջ:",
        wrongSpanish: "Yo perder mi cartera en coche.",
        correctSpanish: "He dejado mi cartera en el taxi.",
        errorExplanationArm: "«Dejar» նշանակում է թողնել կամ մոռանալ ինչ-որ տեղ: Անցյալ կատարյալ ժամանակաձևով՝ «he dejado»: «En coche»-ի փոխարեն ավելի ճիշտ է «en el taxi» (տաքսու մեջ):"
      }
    ],
    roleplay: {
      startNodeId: "start",
      nodes: {
        "start": {
          id: "start",
          spaniardResponse: "Hola, buenas tardes. Oficina de objetos perdidos en Barcelona. ¿En qué puedo ayudarle?",
          spaniardRepArm: "Ողջույն, բարի օր: Բարսելոնայի կորած իրերի գրասենյակ: Ինչո՞վ կարող եմ Ձեզ օգնել:",
          touristOptions: [
            { id: "op1", textSpanish: "Hola. He perdido mi maleta roja hoy.", textArm: "Ողջույն: Այսօր կորցրել եմ իմ կարմիր ճամպրուկը:", nextNodeId: "where_lost", scoreGained: 10 }
          ]
        },
        "where_lost": {
          id: "where_lost",
          spaniardResponse: "¿En qué línea de autobús o metro la ha olvidado?",
          spaniardRepArm: "Ավտոբուսի կամ մետրոյի ո՞ր գծում եք այն մոռացել:",
          touristOptions: [
            { id: "op2", textSpanish: "La he dejado en el tren de cercanías.", textArm: "Այն թողել եմ արվարձանային գնացքում:", nextNodeId: "ask_form", scoreGained: 12 },
            { id: "op3", textSpanish: "He olvidado el nombre de la línea.", textArm: "Ես մոռացել եմ տրանսպորտի գծի անունը:", nextNodeId: "ask_form", scoreGained: 5 }
          ]
        },
        "ask_form": {
          id: "ask_form",
          spaniardResponse: "Entiendo. Por favor, deje su número de teléfono y rellene este papel.",
          spaniardRepArm: "Հասկանում եմ: Խնդրում եմ թողնել Ձեր հեռախոսահամարը և լրացնել այս թուղթը:",
          touristOptions: [
            { id: "op4", textSpanish: "Aquí tiene mi número. Muchas gracias.", textArm: "Ահա իմ համարը: Շատ շնորհակալություն:", nextNodeId: "end_success", isEnd: true, scoreGained: 10 }
          ]
        }
      }
    }
  }
];

export interface QuestStep {
  id: string;
  titleArm: string;
  narrativeArm: string;
  locationArm: string;
  icon: string;
  challengeArm: string;
  options: {
    textSpanish: string;
    textArm: string;
    isCorrect: boolean;
    energyImpact: number;
    budgetImpact: number;
    explanationArm: string;
    xpReward: number;
  }[];
}

export const questSteps: QuestStep[] = [
  {
    id: "airport",
    titleArm: "Քայլ 1: Ժամանում օդանավակայան",
    locationArm: "Բարսելոնայի օդանավակայան (El Prat)",
    icon: "Plane",
    narrativeArm: "Դուք նոր եք վայրէջք կատարել Իսպանիայում: Ձեզ անհրաժեշտ է անցնել սահմանային հսկողությունը, բայց աշխատակիցը հարցնում է Ձեր անձնագիրն ու այցի նպատակը:",
    challengeArm: "Ի՞նչ կասեք սահմանային հսկողության աշխատակցին` ցույց տալու Ձեր անձնագիրն ու նշելու, որ զբոսաշրջիկ եք:",
    options: [
      {
        textSpanish: "Aquí tiene mi pasaporte. Vengo de vacaciones.",
        textArm: "Ահա իմ անձնագիրը: Եկել եմ արձակուրդի:",
        isCorrect: true,
        energyImpact: 10,
        budgetImpact: 0,
        explanationArm: "Ճիշտ է: Սա հարգալից և ճշգրիտ պատասխան է, որը հաստատում է Ձեր տուրիստական նպատակը:",
        xpReward: 20
      },
      {
        textSpanish: "Quiero una cerveza fría rápido.",
        textArm: "Արագ ինձ մի հատ սառը գարեջուր տվեք:",
        isCorrect: false,
        energyImpact: -20,
        budgetImpact: 0,
        explanationArm: "Սխալ է և անտաշ! Օդանավակայանի աշխատակցին նման բան ասելը կարող է խնդիրներ ստեղծել Ձեր մուտքի համար:",
        xpReward: 5
      },
      {
        textSpanish: "Hola, de dónde es la playa bonita.",
        textArm: "Ողջույն, որտեղ է գտնվում գեղեցիկ լողափը:",
        isCorrect: false,
        energyImpact: -10,
        budgetImpact: 0,
        explanationArm: "Աստիճանաբար շեղվում եք թեմայից: Նախ պետք է փաստաթղթերը ցույց տալ:",
        xpReward: 8
      }
    ]
  },
  {
    id: "taxi_hotel",
    titleArm: "Քայլ 2: Գրանցում հյուրանոցում",
    locationArm: "Հյուրանոցի ընդունարան (Hotel Sol)",
    icon: "Hotel",
    narrativeArm: "Դուք հասել եք հյուրանոց: Ընդունարանի աշխատակցուհին ժպտում է և հարցնում, թե ինչպես կարող է օգնել Ձեզ:",
    challengeArm: "Ինչպե՞ս կհայտնեք, որ ունեք ամրագրում Ձեր անունով:",
    options: [
      {
        textSpanish: "Tengo una reserva a mi nombre.",
        textArm: "Ես ունեմ ամրագրում իմ անունով:",
        isCorrect: true,
        energyImpact: 15,
        budgetImpact: 0,
        explanationArm: "Հրաշալի է: «Tengo una reserva a mi nombre» նախադասությունը ճիշտ է ձևակերպված:",
        xpReward: 20
      },
      {
        textSpanish: "Quiero dormir en el baño ahora.",
        textArm: "Ես ուզում եմ հիմա քնել զուգարանում:",
        isCorrect: false,
        energyImpact: -15,
        budgetImpact: 0,
        explanationArm: "Շատ տարօրինակ խնդրանք է! Աշխատակիցը զարմացած նայում է Ձեզ:",
        xpReward: 5
      },
      {
        textSpanish: "La carta de comida por favor.",
        textArm: "Ուտելիքի մենյուն, խնդրում եմ:",
        isCorrect: false,
        energyImpact: -5,
        budgetImpact: 0,
        explanationArm: "Դուք նախ պետք է գրանցվեք սենյակում, նոր ուտելիք խնդրեք ընդունարանից:",
        xpReward: 8
      }
    ]
  },
  {
    id: "cafe",
    titleArm: "Քայլ 3: Ճաշելու ժամն է",
    locationArm: "Իսպանական կաֆետերիա (Cafetería Central)",
    icon: "Coffee",
    narrativeArm: "Ճամպրուկները սենյակում թողնելուց հետո դուրս եք գալիս ուտելու: Դուք ուզում եք իսպանական ավանդական չուրոսներ տաք շոկոլադով:",
    challengeArm: "Ինչպե՞ս պատվիրել չուրոս և տաք շոկոլադ իսպաներենով:",
    options: [
      {
        textSpanish: "Quiero un chocolate caliente con churros, por favor.",
        textArm: "Ուզում եմ տաք շոկոլադ չուրոսներով, խնդրում եմ:",
        isCorrect: true,
        energyImpact: 30, // Increases energy because food!
        budgetImpact: -6, // Costs money
        explanationArm: "Կատարյալ է: Սա հենց այն պատվերն է, որը Ձեզ ուժ կհաղորդի շարունակելու Ձեր օրը:",
        xpReward: 25
      },
      {
        textSpanish: "Agua de grifo barata de plástico.",
        textArm: "Թեթև ծորակի պլաստիկե ջուր ծորակից:",
        isCorrect: false,
        energyImpact: -10,
        budgetImpact: 0,
        explanationArm: "Մատուցողը չի հասկանում, և Դուք մնում եք քաղցած ու ուժասպառ:",
        xpReward: 5
      }
    ]
  },
  {
    id: "museum",
    titleArm: "Քայլ 4: Այցելություն թանգարան",
    locationArm: "Պրադո Թանգարան (Museo del Prado)",
    icon: "Map",
    narrativeArm: "Դուք հասել եք աշխարհահռչակ Պրադո թանգարան: Տոմսարկղի մոտ Ձեզ հարցնում են, թե ինչ տոմս եք ուզում:",
    challengeArm: "Ինչպե՞ս պատվիրել մեկ ուսանողական տոմս (քանի որ ուսանողները մեծ զեղչ ունեն):",
    options: [
      {
        textSpanish: "Una entrada para estudiante, por favor.",
        textArm: "Մեկ ուսանողական տոմս, խնդրում եմ:",
        isCorrect: true,
        energyImpact: -5,
        budgetImpact: -7, // Discounted ticket
        explanationArm: "Բրավո՛: «Entrada para estudiante»-ն թույլ կտա Ձեզ տնտեսել Ձեր բյուջեն և վայելել արվեստը:",
        xpReward: 20
      },
      {
        textSpanish: "Quiero comprar todo el museo hoy.",
        textArm: "Այսօր ուզում եմ գնել ամբողջ թանգարանը:",
        isCorrect: false,
        energyImpact: -10,
        budgetImpact: 0,
        explanationArm: "Կատակը լավն է, բայց տոմսարկղի աշխատակիցը լուրջ է տրամադրված և սպասում է իրական պատասխանի:",
        xpReward: 8
      }
    ]
  },
  {
    id: "shop",
    titleArm: "Քայլ 5: Գնումներ հուշանվերների համար",
    locationArm: "Հագուստի և հուշանվերների խանութ",
    icon: "ShoppingBag",
    narrativeArm: "Ցանկանում եք գնել իսպանական գեղեցիկ շապիկ, բայց այն, ինչ տեսնում եք, շատ մեծ է Ձեր վրա:",
    challengeArm: "Ինչպե՞ս հարցնել վաճառողին, թե արդյոք նրանք ունեն ավելի փոքր չափս (talla pequeña):",
    options: [
      {
        textSpanish: "¿Tienen una talla más pequeña de esta camiseta?",
        textArm: "Այս շապիկից ավելի փոքր չափսն ունե՞ք:",
        isCorrect: true,
        energyImpact: 5,
        budgetImpact: -15, // Clothes buying
        explanationArm: "Ճիշտ է: «Talla más pequeña» նշանակում է «ավելի փոքր չափս»:",
        xpReward: 25
      },
      {
        textSpanish: "Esta camiseta es muy fea y mala.",
        textArm: "Այս շապիկը շատ տգեղ է ու վատը:",
        isCorrect: false,
        energyImpact: -15,
        budgetImpact: 0,
        explanationArm: "Կոպիտ ձևակերպում է: Վաճառողը կարող է վիրավորվել:",
        xpReward: 5
      }
    ]
  },
  {
    id: "bus",
    titleArm: "Քայլ 6: Վերադարձ հյուրանոց ավտոբուսով",
    locationArm: "Ավտոբուսի կանգառ",
    icon: "Bus",
    narrativeArm: "Օրն ավարտվում է, Դուք հոգնել եք և ուզում եք ավտոբուսով գնալ հյուրանոց, բայց համոզված չեք, թե արդյոք այս ավտոբուսը գնում է կենտրոն:",
    challengeArm: "Ինչպե՞ս հարցնել վարորդին` արդյոք ավտոբուսը գնում է դեպի կենտրոն:",
    options: [
      {
        textSpanish: "¿Este autobús va al centro?",
        textArm: "Այս ավտոբուսը գնո՞ւմ է կենտրոն:",
        isCorrect: true,
        energyImpact: 10,
        budgetImpact: -2,
        explanationArm: "Գերազանց է: Վարորդը հաստատում է, Դուք հաջողությամբ նստում եք և վերադառնում հյուրանոց:",
        xpReward: 20
      },
      {
        textSpanish: "¿Dónde está mi cama cómoda?",
        textArm: "Որտե՞ղ է իմ հարմարավետ անկողինը:",
        isCorrect: false,
        energyImpact: -10,
        budgetImpact: 0,
        explanationArm: "Վարորդը չգիտի, թե որտեղ է Ձեր անկողինը, և ապշած նայում է Ձեզ:",
        xpReward: 5
      }
    ]
  }
];
