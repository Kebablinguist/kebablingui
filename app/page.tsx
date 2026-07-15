// @ts-nocheck
'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Volume2, Mic, Play, Pause, RotateCcw, Check, MessageCircle, BookOpen, Award, Square, Trophy } from 'lucide-react';

const SpanishLearningApp = () => {
  const [activeTab, setActiveTab] = useState('phrases'); // phrases, chat, progress, achievements
  const [selectedScenario, setSelectedScenario] = useState(null);
  const [phraseProgress, setPhraseProgress] = useState({});
  const [currentPhraseIndex, setCurrentPhraseIndex] = useState(0);
  const [practiceMode, setPracticeMode] = useState('category-select'); // 'category-select' or 'practicing'
  const [practiceStrategy, setPracticeStrategy] = useState('smart'); // 'smart', 'random', or 'sequential'
  const [selectedCategory, setSelectedCategory] = useState(null); // Track which category user selected
  const [isRecording, setIsRecording] = useState(false);
  const [audioBlob, setAudioBlob] = useState(null);
  const [isPlayingRecording, setIsPlayingRecording] = useState(false);
  const [playingPhrase, setPlayingPhrase] = useState(null);
  const [conversationRecordings, setConversationRecordings] = useState([]);
  const [isAIResponding, setIsAIResponding] = useState(false);
  const [progressView, setProgressView] = useState('main'); // main, practice-count, vocabulary, alphabet, pronouns, numbers, verbs, time, food, family, body, colors
  const [revealedResponses, setRevealedResponses] = useState({}); // Track which vocab responses are revealed
  const [showPhraseAnswer, setShowPhraseAnswer] = useState(false); // Show answer in practice mode
  const [revealedAlphabet, setRevealedAlphabet] = useState({}); // Track which alphabet cards are revealed
  const [revealedPronouns, setRevealedPronouns] = useState({}); // Track which pronoun cards are revealed
  const [revealedNumbers, setRevealedNumbers] = useState({}); // Track which number cards are revealed
  const [revealedVerbs, setRevealedVerbs] = useState({}); // Track which verb cards are revealed
  const [revealedTime, setRevealedTime] = useState({}); // Track which time cards are revealed
  const [revealedFood, setRevealedFood] = useState({}); // Track which food cards are revealed
  const [revealedFamily, setRevealedFamily] = useState({}); // Track which family cards are revealed
  const [revealedBody, setRevealedBody] = useState({}); // Track which body cards are revealed
  const [revealedColors, setRevealedColors] = useState({}); // Track which color cards are revealed
  
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);
  const recordedAudioRef = useRef(null);
  const conversationEndRef = useRef(null);

  // Spanish alphabet with pronunciation and examples
  const alphabet = [
    { letter: 'A', name: 'a', pronunciation: 'ah', example: 'agua (water)', examplePronunciation: 'AH-gwah' },
    { letter: 'B', name: 'be', pronunciation: 'beh', example: 'bien (good)', examplePronunciation: 'bee-EN' },
    { letter: 'C', name: 'ce', pronunciation: 'seh', example: 'casa (house)', examplePronunciation: 'KAH-sah' },
    { letter: 'D', name: 'de', pronunciation: 'deh', example: 'día (day)', examplePronunciation: 'DEE-ah' },
    { letter: 'E', name: 'e', pronunciation: 'eh', example: 'español (Spanish)', examplePronunciation: 'es-pahn-YOHL' },
    { letter: 'F', name: 'efe', pronunciation: 'EH-feh', example: 'familia (family)', examplePronunciation: 'fah-MEE-lee-ah' },
    { letter: 'G', name: 'ge', pronunciation: 'heh', example: 'gato (cat)', examplePronunciation: 'GAH-toh' },
    { letter: 'H', name: 'hache', pronunciation: 'AH-cheh', example: 'hola (hello)', examplePronunciation: 'OH-lah' },
    { letter: 'I', name: 'i', pronunciation: 'ee', example: 'isla (island)', examplePronunciation: 'EES-lah' },
    { letter: 'J', name: 'jota', pronunciation: 'HOH-tah', example: 'jugo (juice)', examplePronunciation: 'HOO-goh' },
    { letter: 'K', name: 'ka', pronunciation: 'kah', example: 'kilo (kilo)', examplePronunciation: 'KEE-loh' },
    { letter: 'L', name: 'ele', pronunciation: 'EH-leh', example: 'libro (book)', examplePronunciation: 'LEE-broh' },
    { letter: 'M', name: 'eme', pronunciation: 'EH-meh', example: 'mesa (table)', examplePronunciation: 'MEH-sah' },
    { letter: 'N', name: 'ene', pronunciation: 'EH-neh', example: 'noche (night)', examplePronunciation: 'NOH-cheh' },
    { letter: 'Ñ', name: 'eñe', pronunciation: 'EH-nyeh', example: 'mañana (tomorrow)', examplePronunciation: 'mahn-YAH-nah' },
    { letter: 'O', name: 'o', pronunciation: 'oh', example: 'ojo (eye)', examplePronunciation: 'OH-hoh' },
    { letter: 'P', name: 'pe', pronunciation: 'peh', example: 'perro (dog)', examplePronunciation: 'PEH-rroh' },
    { letter: 'Q', name: 'cu', pronunciation: 'koo', example: 'queso (cheese)', examplePronunciation: 'KEH-soh' },
    { letter: 'R', name: 'ere', pronunciation: 'EH-reh', example: 'rosa (rose)', examplePronunciation: 'ROH-sah' },
    { letter: 'S', name: 'ese', pronunciation: 'EH-seh', example: 'sol (sun)', examplePronunciation: 'sohl' },
    { letter: 'T', name: 'te', pronunciation: 'teh', example: 'tiempo (time)', examplePronunciation: 'tee-EM-poh' },
    { letter: 'U', name: 'u', pronunciation: 'oo', example: 'uva (grape)', examplePronunciation: 'OO-vah' },
    { letter: 'V', name: 've', pronunciation: 'veh', example: 'vino (wine)', examplePronunciation: 'VEE-noh' },
    { letter: 'W', name: 'doble ve', pronunciation: 'DOH-bleh veh', example: 'wifi (wifi)', examplePronunciation: 'WEE-fee' },
    { letter: 'X', name: 'equis', pronunciation: 'EH-kees', example: 'taxi (taxi)', examplePronunciation: 'TAHK-see' },
    { letter: 'Y', name: 'ye', pronunciation: 'yeh', example: 'yo (I)', examplePronunciation: 'yoh' },
    { letter: 'Z', name: 'zeta', pronunciation: 'SEH-tah', example: 'zapato (shoe)', examplePronunciation: 'sah-PAH-toh' }
  ];

  // Spanish numbers system
  const numbers = [
    // Basic Numbers 0-20
    { number: '0', spanish: 'cero', pronunciation: 'SEH-roh', category: 'basic', example: 'Tengo cero euros', exampleEnglish: 'I have zero euros' },
    { number: '1', spanish: 'uno', pronunciation: 'OO-noh', category: 'basic', example: 'Uno, por favor', exampleEnglish: 'One, please' },
    { number: '2', spanish: 'dos', pronunciation: 'dohs', category: 'basic', example: 'Dos cafés', exampleEnglish: 'Two coffees' },
    { number: '3', spanish: 'tres', pronunciation: 'trehs', category: 'basic', example: 'Son las tres', exampleEnglish: 'It\'s three o\'clock' },
    { number: '4', spanish: 'cuatro', pronunciation: 'KWAH-troh', category: 'basic', example: 'Cuatro personas', exampleEnglish: 'Four people' },
    { number: '5', spanish: 'cinco', pronunciation: 'SEEN-koh', category: 'basic', example: 'Cinco minutos', exampleEnglish: 'Five minutes' },
    { number: '6', spanish: 'seis', pronunciation: 'sehs', category: 'basic', example: 'Seis días', exampleEnglish: 'Six days' },
    { number: '7', spanish: 'siete', pronunciation: 'see-EH-teh', category: 'basic', example: 'Siete horas', exampleEnglish: 'Seven hours' },
    { number: '8', spanish: 'ocho', pronunciation: 'OH-choh', category: 'basic', example: 'Ocho euros', exampleEnglish: 'Eight euros' },
    { number: '9', spanish: 'nueve', pronunciation: 'noo-EH-veh', category: 'basic', example: 'Nueve semanas', exampleEnglish: 'Nine weeks' },
    { number: '10', spanish: 'diez', pronunciation: 'dee-EHS', category: 'basic', example: 'Diez años', exampleEnglish: 'Ten years' },
    { number: '11', spanish: 'once', pronunciation: 'OHN-seh', category: 'basic', example: 'Son las once', exampleEnglish: 'It\'s eleven o\'clock' },
    { number: '12', spanish: 'doce', pronunciation: 'DOH-seh', category: 'basic', example: 'Doce meses', exampleEnglish: 'Twelve months' },
    { number: '13', spanish: 'trece', pronunciation: 'TREH-seh', category: 'basic', example: 'Trece estudiantes', exampleEnglish: 'Thirteen students' },
    { number: '14', spanish: 'catorce', pronunciation: 'kah-TOHR-seh', category: 'basic', example: 'Catorce días', exampleEnglish: 'Fourteen days' },
    { number: '15', spanish: 'quince', pronunciation: 'KEEN-seh', category: 'basic', example: 'Quince euros', exampleEnglish: 'Fifteen euros' },
    { number: '16', spanish: 'dieciséis', pronunciation: 'dee-eh-see-SEHS', category: 'basic', example: 'Dieciséis años', exampleEnglish: 'Sixteen years' },
    { number: '17', spanish: 'diecisiete', pronunciation: 'dee-eh-see-see-EH-teh', category: 'basic', example: 'Diecisiete libros', exampleEnglish: 'Seventeen books' },
    { number: '18', spanish: 'dieciocho', pronunciation: 'dee-eh-see-OH-choh', category: 'basic', example: 'Dieciocho horas', exampleEnglish: 'Eighteen hours' },
    { number: '19', spanish: 'diecinueve', pronunciation: 'dee-eh-see-noo-EH-veh', category: 'basic', example: 'Diecinueve personas', exampleEnglish: 'Nineteen people' },
    { number: '20', spanish: 'veinte', pronunciation: 'VEHN-teh', category: 'basic', example: 'Veinte euros', exampleEnglish: 'Twenty euros' },
    
    // Tens 30-90
    { number: '30', spanish: 'treinta', pronunciation: 'TREHN-tah', category: 'tens', example: 'Treinta minutos', exampleEnglish: 'Thirty minutes' },
    { number: '40', spanish: 'cuarenta', pronunciation: 'kwah-REN-tah', category: 'tens', example: 'Cuarenta años', exampleEnglish: 'Forty years' },
    { number: '50', spanish: 'cincuenta', pronunciation: 'seen-KWEN-tah', category: 'tens', example: 'Cincuenta euros', exampleEnglish: 'Fifty euros' },
    { number: '60', spanish: 'sesenta', pronunciation: 'seh-SEN-tah', category: 'tens', example: 'Sesenta segundos', exampleEnglish: 'Sixty seconds' },
    { number: '70', spanish: 'setenta', pronunciation: 'seh-TEN-tah', category: 'tens', example: 'Setenta kilómetros', exampleEnglish: 'Seventy kilometers' },
    { number: '80', spanish: 'ochenta', pronunciation: 'oh-CHEN-tah', category: 'tens', example: 'Ochenta personas', exampleEnglish: 'Eighty people' },
    { number: '90', spanish: 'noventa', pronunciation: 'noh-VEN-tah', category: 'tens', example: 'Noventa días', exampleEnglish: 'Ninety days' },
    
    // Hundreds and Large Numbers
    { number: '100', spanish: 'cien', pronunciation: 'see-EN', category: 'large', example: 'Cien euros', exampleEnglish: 'One hundred euros' },
    { number: '200', spanish: 'doscientos', pronunciation: 'dohs-see-EN-tohs', category: 'large', example: 'Doscientos años', exampleEnglish: 'Two hundred years' },
    { number: '500', spanish: 'quinientos', pronunciation: 'kee-nee-EN-tohs', category: 'large', example: 'Quinientos euros', exampleEnglish: 'Five hundred euros' },
    { number: '1000', spanish: 'mil', pronunciation: 'meel', category: 'large', example: 'Mil personas', exampleEnglish: 'One thousand people' },
    { number: '1,000,000', spanish: 'un millón', pronunciation: 'oon mee-YOHN', category: 'large', example: 'Un millón de gracias', exampleEnglish: 'A million thanks' }
  ];

  // Common Spanish verbs with present tense conjugations
  const verbs = [
    // AR Verbs
    {
      infinitive: 'hablar',
      english: 'to speak',
      pronunciation: 'ah-BLAHR',
      type: 'AR',
      conjugations: {
        yo: 'hablo',
        tu: 'hablas',
        el: 'habla',
        nosotros: 'hablamos',
        vosotros: 'habláis',
        ellos: 'hablan'
      },
      example: 'Yo hablo español',
      exampleEnglish: 'I speak Spanish',
      examplePronunciation: 'yoh AH-bloh es-pahn-YOHL'
    },
    {
      infinitive: 'trabajar',
      english: 'to work',
      pronunciation: 'trah-bah-HAHR',
      type: 'AR',
      conjugations: {
        yo: 'trabajo',
        tu: 'trabajas',
        el: 'trabaja',
        nosotros: 'trabajamos',
        vosotros: 'trabajáis',
        ellos: 'trabajan'
      },
      example: 'Ella trabaja aquí',
      exampleEnglish: 'She works here',
      examplePronunciation: 'EH-yah trah-BAH-hah ah-KEE'
    },
    {
      infinitive: 'estudiar',
      english: 'to study',
      pronunciation: 'es-too-dee-AHR',
      type: 'AR',
      conjugations: {
        yo: 'estudio',
        tu: 'estudias',
        el: 'estudia',
        nosotros: 'estudiamos',
        vosotros: 'estudiáis',
        ellos: 'estudian'
      },
      example: 'Tú estudias mucho',
      exampleEnglish: 'You study a lot',
      examplePronunciation: 'too es-TOO-dee-ahs MOO-choh'
    },
    {
      infinitive: 'bailar',
      english: 'to dance',
      pronunciation: 'bye-LAHR',
      type: 'AR',
      conjugations: {
        yo: 'bailo',
        tu: 'bailas',
        el: 'baila',
        nosotros: 'bailamos',
        vosotros: 'bailáis',
        ellos: 'bailan'
      },
      example: 'Nosotros bailamos salsa',
      exampleEnglish: 'We dance salsa',
      examplePronunciation: 'noh-SOH-trohs bye-LAH-mohs SAHL-sah'
    },
    {
      infinitive: 'comprar',
      english: 'to buy',
      pronunciation: 'kohm-PRAHR',
      type: 'AR',
      conjugations: {
        yo: 'compro',
        tu: 'compras',
        el: 'compra',
        nosotros: 'compramos',
        vosotros: 'compráis',
        ellos: 'compran'
      },
      example: 'Yo compro pan',
      exampleEnglish: 'I buy bread',
      examplePronunciation: 'yoh KOHM-proh pahn'
    },
    
    // ER Verbs
    {
      infinitive: 'comer',
      english: 'to eat',
      pronunciation: 'koh-MEHR',
      type: 'ER',
      conjugations: {
        yo: 'como',
        tu: 'comes',
        el: 'come',
        nosotros: 'comemos',
        vosotros: 'coméis',
        ellos: 'comen'
      },
      example: 'Ellos comen paella',
      exampleEnglish: 'They eat paella',
      examplePronunciation: 'EH-yohs KOH-men pah-EH-yah'
    },
    {
      infinitive: 'beber',
      english: 'to drink',
      pronunciation: 'beh-BEHR',
      type: 'ER',
      conjugations: {
        yo: 'bebo',
        tu: 'bebes',
        el: 'bebe',
        nosotros: 'bebemos',
        vosotros: 'bebéis',
        ellos: 'beben'
      },
      example: 'Yo bebo agua',
      exampleEnglish: 'I drink water',
      examplePronunciation: 'yoh BEH-boh AH-gwah'
    },
    {
      infinitive: 'leer',
      english: 'to read',
      pronunciation: 'leh-EHR',
      type: 'ER',
      conjugations: {
        yo: 'leo',
        tu: 'lees',
        el: 'lee',
        nosotros: 'leemos',
        vosotros: 'leéis',
        ellos: 'leen'
      },
      example: 'Tú lees libros',
      exampleEnglish: 'You read books',
      examplePronunciation: 'too LEH-es LEE-brohs'
    },
    {
      infinitive: 'correr',
      english: 'to run',
      pronunciation: 'koh-REHR',
      type: 'ER',
      conjugations: {
        yo: 'corro',
        tu: 'corres',
        el: 'corre',
        nosotros: 'corremos',
        vosotros: 'corréis',
        ellos: 'corren'
      },
      example: 'Él corre rápido',
      exampleEnglish: 'He runs fast',
      examplePronunciation: 'ehl KOH-rreh RAH-pee-doh'
    },
    {
      infinitive: 'aprender',
      english: 'to learn',
      pronunciation: 'ah-pren-DEHR',
      type: 'ER',
      conjugations: {
        yo: 'aprendo',
        tu: 'aprendes',
        el: 'aprende',
        nosotros: 'aprendemos',
        vosotros: 'aprendéis',
        ellos: 'aprenden'
      },
      example: 'Nosotros aprendemos español',
      exampleEnglish: 'We learn Spanish',
      examplePronunciation: 'noh-SOH-trohs ah-pren-DEH-mohs es-pahn-YOHL'
    },
    
    // IR Verbs
    {
      infinitive: 'vivir',
      english: 'to live',
      pronunciation: 'vee-VEER',
      type: 'IR',
      conjugations: {
        yo: 'vivo',
        tu: 'vives',
        el: 'vive',
        nosotros: 'vivimos',
        vosotros: 'vivís',
        ellos: 'viven'
      },
      example: 'Yo vivo en Madrid',
      exampleEnglish: 'I live in Madrid',
      examplePronunciation: 'yoh VEE-voh en mah-DREED'
    },
    {
      infinitive: 'escribir',
      english: 'to write',
      pronunciation: 'es-kree-BEER',
      type: 'IR',
      conjugations: {
        yo: 'escribo',
        tu: 'escribes',
        el: 'escribe',
        nosotros: 'escribimos',
        vosotros: 'escribís',
        ellos: 'escriben'
      },
      example: 'Ella escribe poemas',
      exampleEnglish: 'She writes poems',
      examplePronunciation: 'EH-yah es-KREE-beh poh-EH-mahs'
    },
    {
      infinitive: 'abrir',
      english: 'to open',
      pronunciation: 'ah-BREER',
      type: 'IR',
      conjugations: {
        yo: 'abro',
        tu: 'abres',
        el: 'abre',
        nosotros: 'abrimos',
        vosotros: 'abrís',
        ellos: 'abren'
      },
      example: 'Tú abres la puerta',
      exampleEnglish: 'You open the door',
      examplePronunciation: 'too AH-bres lah PWEHR-tah'
    },
    {
      infinitive: 'recibir',
      english: 'to receive',
      pronunciation: 'reh-see-BEER',
      type: 'IR',
      conjugations: {
        yo: 'recibo',
        tu: 'recibes',
        el: 'recibe',
        nosotros: 'recibimos',
        vosotros: 'recibís',
        ellos: 'reciben'
      },
      example: 'Ellos reciben regalos',
      exampleEnglish: 'They receive gifts',
      examplePronunciation: 'EH-yohs reh-SEE-ben reh-GAH-lohs'
    },
    {
      infinitive: 'decidir',
      english: 'to decide',
      pronunciation: 'deh-see-DEER',
      type: 'IR',
      conjugations: {
        yo: 'decido',
        tu: 'decides',
        el: 'decide',
        nosotros: 'decidimos',
        vosotros: 'decidís',
        ellos: 'deciden'
      },
      example: 'Nosotros decidimos juntos',
      exampleEnglish: 'We decide together',
      examplePronunciation: 'noh-SOH-trohs deh-see-DEE-mohs HOON-tohs'
    }
  ];

  // Days, Months, Seasons, and Time Questions
  const timeVocabulary = {
    days: [
      { spanish: 'lunes', english: 'Monday', pronunciation: 'LOO-nes' },
      { spanish: 'martes', english: 'Tuesday', pronunciation: 'MAHR-tes' },
      { spanish: 'miércoles', english: 'Wednesday', pronunciation: 'mee-EHR-koh-les' },
      { spanish: 'jueves', english: 'Thursday', pronunciation: 'HWEH-ves' },
      { spanish: 'viernes', english: 'Friday', pronunciation: 'vee-EHR-nes' },
      { spanish: 'sábado', english: 'Saturday', pronunciation: 'SAH-bah-doh' },
      { spanish: 'domingo', english: 'Sunday', pronunciation: 'doh-MEEN-goh' }
    ],
    months: [
      { spanish: 'enero', english: 'January', pronunciation: 'eh-NEH-roh' },
      { spanish: 'febrero', english: 'February', pronunciation: 'feh-BREH-roh' },
      { spanish: 'marzo', english: 'March', pronunciation: 'MAHR-soh' },
      { spanish: 'abril', english: 'April', pronunciation: 'ah-BREEL' },
      { spanish: 'mayo', english: 'May', pronunciation: 'MAH-yoh' },
      { spanish: 'junio', english: 'June', pronunciation: 'HOO-nee-oh' },
      { spanish: 'julio', english: 'July', pronunciation: 'HOO-lee-oh' },
      { spanish: 'agosto', english: 'August', pronunciation: 'ah-GOHS-toh' },
      { spanish: 'septiembre', english: 'September', pronunciation: 'sep-tee-EM-breh' },
      { spanish: 'octubre', english: 'October', pronunciation: 'ok-TOO-breh' },
      { spanish: 'noviembre', english: 'November', pronunciation: 'noh-vee-EM-breh' },
      { spanish: 'diciembre', english: 'December', pronunciation: 'dee-see-EM-breh' }
    ],
    seasons: [
      { spanish: 'primavera', english: 'spring', pronunciation: 'pree-mah-VEH-rah', example: 'Me gusta la primavera', exampleEnglish: 'I like spring' },
      { spanish: 'verano', english: 'summer', pronunciation: 'veh-RAH-noh', example: 'El verano es caluroso', exampleEnglish: 'Summer is hot' },
      { spanish: 'otoño', english: 'autumn/fall', pronunciation: 'oh-TOH-nyoh', example: 'En otoño caen las hojas', exampleEnglish: 'In autumn the leaves fall' },
      { spanish: 'invierno', english: 'winter', pronunciation: 'een-vee-EHR-noh', example: 'Hace frío en invierno', exampleEnglish: 'It\'s cold in winter' }
    ],
    questions: [
      { 
        spanish: '¿Qué día es hoy?', 
        english: 'What day is it today?', 
        pronunciation: 'keh DEE-ah es oy',
        answer: 'Hoy es lunes',
        answerEnglish: 'Today is Monday',
        answerPronunciation: 'oy es LOO-nes'
      },
      { 
        spanish: '¿Qué fecha es hoy?', 
        english: 'What\'s the date today?', 
        pronunciation: 'keh FEH-chah es oy',
        answer: 'Hoy es el 7 de mayo',
        answerEnglish: 'Today is May 7th',
        answerPronunciation: 'oy es el see-EH-teh deh MAH-yoh'
      },
      { 
        spanish: '¿En qué mes estamos?', 
        english: 'What month are we in?', 
        pronunciation: 'en keh mes es-TAH-mohs',
        answer: 'Estamos en mayo',
        answerEnglish: 'We are in May',
        answerPronunciation: 'es-TAH-mohs en MAH-yoh'
      },
      { 
        spanish: '¿Cuándo es tu cumpleaños?', 
        english: 'When is your birthday?', 
        pronunciation: 'KWAHN-doh es too koom-pleh-AHN-yohs',
        answer: 'Mi cumpleaños es el 15 de junio',
        answerEnglish: 'My birthday is June 15th',
        answerPronunciation: 'mee koom-pleh-AHN-yohs es el KEEN-seh deh HOO-nee-oh'
      },
      { 
        spanish: '¿Qué estación del año es?', 
        english: 'What season is it?', 
        pronunciation: 'keh es-tah-see-OHN del AHN-yoh es',
        answer: 'Es primavera',
        answerEnglish: 'It\'s spring',
        answerPronunciation: 'es pree-mah-VEH-rah'
      },
      { 
        spanish: '¿Cuándo empieza el verano?', 
        english: 'When does summer start?', 
        pronunciation: 'KWAHN-doh em-pee-EH-sah el veh-RAH-noh',
        answer: 'El verano empieza en junio',
        answerEnglish: 'Summer starts in June',
        answerPronunciation: 'el veh-RAH-noh em-pee-EH-sah en HOO-nee-oh'
      },
      { 
        spanish: '¿Qué día viene después del lunes?', 
        english: 'What day comes after Monday?', 
        pronunciation: 'keh DEE-ah vee-EH-neh des-PWES del LOO-nes',
        answer: 'El martes viene después del lunes',
        answerEnglish: 'Tuesday comes after Monday',
        answerPronunciation: 'el MAHR-tes vee-EH-neh des-PWES del LOO-nes'
      },
      { 
        spanish: '¿Trabajas los fines de semana?', 
        english: 'Do you work on weekends?', 
        pronunciation: 'trah-BAH-hahs lohs FEE-nes deh seh-MAH-nah',
        answer: 'No, no trabajo los fines de semana',
        answerEnglish: 'No, I don\'t work on weekends',
        answerPronunciation: 'noh, noh trah-BAH-hoh lohs FEE-nes deh seh-MAH-nah'
      },
      { 
        spanish: '¿Cuál es tu mes favorito?', 
        english: 'What\'s your favorite month?', 
        pronunciation: 'kwahl es too mes fah-voh-REE-toh',
        answer: 'Mi mes favorito es diciembre',
        answerEnglish: 'My favorite month is December',
        answerPronunciation: 'mee mes fah-voh-REE-toh es dee-see-EM-breh'
      },
      { 
        spanish: '¿Cuántos días tiene una semana?', 
        english: 'How many days does a week have?', 
        pronunciation: 'KWAHN-tohs DEE-ahs tee-EH-neh OO-nah seh-MAH-nah',
        answer: 'Una semana tiene siete días',
        answerEnglish: 'A week has seven days',
        answerPronunciation: 'OO-nah seh-MAH-nah tee-EH-neh see-EH-teh DEE-ahs'
      }
    ]
  };

  // Food & Drinks Vocabulary with Ordering Questions
  const foodVocabulary = {
    drinks: [
      { spanish: 'agua', english: 'water', pronunciation: 'AH-gwah', category: 'drinks' },
      { spanish: 'café', english: 'coffee', pronunciation: 'kah-FEH', category: 'drinks' },
      { spanish: 'té', english: 'tea', pronunciation: 'teh', category: 'drinks' },
      { spanish: 'leche', english: 'milk', pronunciation: 'LEH-cheh', category: 'drinks' },
      { spanish: 'jugo', english: 'juice', pronunciation: 'HOO-goh', category: 'drinks' },
      { spanish: 'vino', english: 'wine', pronunciation: 'VEE-noh', category: 'drinks' },
      { spanish: 'cerveza', english: 'beer', pronunciation: 'sehr-VEH-sah', category: 'drinks' },
      { spanish: 'refresco', english: 'soda', pronunciation: 'reh-FRES-koh', category: 'drinks' }
    ],
    meals: [
      { spanish: 'desayuno', english: 'breakfast', pronunciation: 'deh-sah-YOO-noh', category: 'meals' },
      { spanish: 'almuerzo', english: 'lunch', pronunciation: 'ahl-MWEHR-soh', category: 'meals' },
      { spanish: 'cena', english: 'dinner', pronunciation: 'SEH-nah', category: 'meals' },
      { spanish: 'merienda', english: 'snack', pronunciation: 'meh-ree-EN-dah', category: 'meals' }
    ],
    foods: [
      { spanish: 'pan', english: 'bread', pronunciation: 'pahn', category: 'basics' },
      { spanish: 'arroz', english: 'rice', pronunciation: 'ah-RROHS', category: 'basics' },
      { spanish: 'pasta', english: 'pasta', pronunciation: 'PAHS-tah', category: 'basics' },
      { spanish: 'carne', english: 'meat', pronunciation: 'KAHR-neh', category: 'protein' },
      { spanish: 'pollo', english: 'chicken', pronunciation: 'POH-yoh', category: 'protein' },
      { spanish: 'pescado', english: 'fish', pronunciation: 'pes-KAH-doh', category: 'protein' },
      { spanish: 'huevos', english: 'eggs', pronunciation: 'WEH-vohs', category: 'protein' },
      { spanish: 'queso', english: 'cheese', pronunciation: 'KEH-soh', category: 'dairy' },
      { spanish: 'ensalada', english: 'salad', pronunciation: 'en-sah-LAH-dah', category: 'vegetables' },
      { spanish: 'verduras', english: 'vegetables', pronunciation: 'vehr-DOO-rahs', category: 'vegetables' },
      { spanish: 'frutas', english: 'fruits', pronunciation: 'FROO-tahs', category: 'fruits' },
      { spanish: 'manzana', english: 'apple', pronunciation: 'mahn-SAH-nah', category: 'fruits' },
      { spanish: 'plátano', english: 'banana', pronunciation: 'PLAH-tah-noh', category: 'fruits' },
      { spanish: 'naranja', english: 'orange', pronunciation: 'nah-RAHN-hah', category: 'fruits' },
      { spanish: 'sopa', english: 'soup', pronunciation: 'SOH-pah', category: 'dishes' },
      { spanish: 'pizza', english: 'pizza', pronunciation: 'PEET-sah', category: 'dishes' },
      { spanish: 'hamburguesa', english: 'hamburger', pronunciation: 'ahm-boor-GEH-sah', category: 'dishes' },
      { spanish: 'postre', english: 'dessert', pronunciation: 'POHS-treh', category: 'dessert' },
      { spanish: 'helado', english: 'ice cream', pronunciation: 'eh-LAH-doh', category: 'dessert' }
    ],
    orderingPhrases: [
      {
        spanish: '¿Qué desea ordenar?',
        english: 'What would you like to order?',
        pronunciation: 'keh deh-SEH-ah ohr-deh-NAHR',
        answer: 'Quiero una pizza, por favor',
        answerEnglish: 'I want a pizza, please',
        answerPronunciation: 'kee-EH-roh OO-nah PEET-sah pohr fah-VOHR'
      },
      {
        spanish: '¿Qué quiere de beber?',
        english: 'What would you like to drink?',
        pronunciation: 'keh kee-EH-reh deh beh-BEHR',
        answer: 'Un café con leche, por favor',
        answerEnglish: 'A coffee with milk, please',
        answerPronunciation: 'oon kah-FEH kohn LEH-cheh pohr fah-VOHR'
      },
      {
        spanish: '¿Para comer aquí o para llevar?',
        english: 'For here or to go?',
        pronunciation: 'PAH-rah koh-MEHR ah-KEE oh PAH-rah yeh-VAHR',
        answer: 'Para comer aquí',
        answerEnglish: 'For here',
        answerPronunciation: 'PAH-rah koh-MEHR ah-KEE'
      },
      {
        spanish: '¿Tiene menú vegetariano?',
        english: 'Do you have a vegetarian menu?',
        pronunciation: 'tee-EH-neh meh-NOO veh-heh-tah-ree-AH-noh',
        answer: 'Sí, tenemos varias opciones',
        answerEnglish: 'Yes, we have several options',
        answerPronunciation: 'see teh-NEH-mohs VAH-ree-ahs ohp-see-OH-nes'
      },
      {
        spanish: '¿Cuál es el plato del día?',
        english: 'What\'s the dish of the day?',
        pronunciation: 'kwahl es el PLAH-toh del DEE-ah',
        answer: 'El plato del día es paella',
        answerEnglish: 'The dish of the day is paella',
        answerPronunciation: 'el PLAH-toh del DEE-ah es pah-EH-yah'
      },
      {
        spanish: 'Me gustaría pedir...',
        english: 'I would like to order...',
        pronunciation: 'meh goos-tah-REE-ah peh-DEER',
        answer: 'Me gustaría pedir la ensalada',
        answerEnglish: 'I would like to order the salad',
        answerPronunciation: 'meh goos-tah-REE-ah peh-DEER lah en-sah-LAH-dah'
      },
      {
        spanish: '¿Qué lleva este plato?',
        english: 'What does this dish have?',
        pronunciation: 'keh YEH-vah ES-teh PLAH-toh',
        answer: 'Lleva pollo, arroz y verduras',
        answerEnglish: 'It has chicken, rice and vegetables',
        answerPronunciation: 'YEH-vah POH-yoh ah-RROHS ee vehr-DOO-rahs'
      },
      {
        spanish: '¿Está picante?',
        english: 'Is it spicy?',
        pronunciation: 'es-TAH pee-KAHN-teh',
        answer: 'Sí, es un poco picante',
        answerEnglish: 'Yes, it\'s a bit spicy',
        answerPronunciation: 'see es oon POH-koh pee-KAHN-teh'
      },
      {
        spanish: 'La cuenta, por favor',
        english: 'The bill, please',
        pronunciation: 'lah KWEN-tah pohr fah-VOHR',
        answer: 'Enseguida se la traigo',
        answerEnglish: 'I\'ll bring it right away',
        answerPronunciation: 'en-seh-GEE-dah seh lah TRAH-ee-goh'
      },
      {
        spanish: '¿Aceptan tarjeta de crédito?',
        english: 'Do you accept credit card?',
        pronunciation: 'ah-SEP-tahn tahr-HEH-tah deh KREH-dee-toh',
        answer: 'Sí, aceptamos tarjeta',
        answerEnglish: 'Yes, we accept card',
        answerPronunciation: 'see ah-sep-TAH-mohs tahr-HEH-tah'
      }
    ]
  };

  // Family & Relationships Vocabulary
  const familyVocabulary = {
    immediateFamily: [
      { spanish: 'padre', english: 'father', pronunciation: 'PAH-dreh', alternate: 'papá (dad)', alternatePronunciation: 'pah-PAH' },
      { spanish: 'madre', english: 'mother', pronunciation: 'MAH-dreh', alternate: 'mamá (mom)', alternatePronunciation: 'mah-MAH' },
      { spanish: 'hermano', english: 'brother', pronunciation: 'ehr-MAH-noh' },
      { spanish: 'hermana', english: 'sister', pronunciation: 'ehr-MAH-nah' },
      { spanish: 'hijo', english: 'son', pronunciation: 'EE-hoh' },
      { spanish: 'hija', english: 'daughter', pronunciation: 'EE-hah' },
      { spanish: 'esposo', english: 'husband', pronunciation: 'es-POH-soh', alternate: 'marido', alternatePronunciation: 'mah-REE-doh' },
      { spanish: 'esposa', english: 'wife', pronunciation: 'es-POH-sah', alternate: 'mujer', alternatePronunciation: 'moo-HEHR' }
    ],
    extendedFamily: [
      { spanish: 'abuelo', english: 'grandfather', pronunciation: 'ah-BWEH-loh' },
      { spanish: 'abuela', english: 'grandmother', pronunciation: 'ah-BWEH-lah' },
      { spanish: 'tío', english: 'uncle', pronunciation: 'TEE-oh' },
      { spanish: 'tía', english: 'aunt', pronunciation: 'TEE-ah' },
      { spanish: 'primo', english: 'cousin (male)', pronunciation: 'PREE-moh' },
      { spanish: 'prima', english: 'cousin (female)', pronunciation: 'PREE-mah' },
      { spanish: 'sobrino', english: 'nephew', pronunciation: 'soh-BREE-noh' },
      { spanish: 'sobrina', english: 'niece', pronunciation: 'soh-BREE-nah' },
      { spanish: 'nieto', english: 'grandson', pronunciation: 'nee-EH-toh' },
      { spanish: 'nieta', english: 'granddaughter', pronunciation: 'nee-EH-tah' }
    ],
    relationships: [
      { spanish: 'novio', english: 'boyfriend', pronunciation: 'NOH-vee-oh' },
      { spanish: 'novia', english: 'girlfriend', pronunciation: 'NOH-vee-ah' },
      { spanish: 'prometido', english: 'fiancé', pronunciation: 'proh-meh-TEE-doh' },
      { spanish: 'prometida', english: 'fiancée', pronunciation: 'proh-meh-TEE-dah' },
      { spanish: 'amigo', english: 'friend (male)', pronunciation: 'ah-MEE-goh' },
      { spanish: 'amiga', english: 'friend (female)', pronunciation: 'ah-MEE-gah' },
      { spanish: 'mejor amigo', english: 'best friend (male)', pronunciation: 'meh-HOHR ah-MEE-goh' },
      { spanish: 'mejor amiga', english: 'best friend (female)', pronunciation: 'meh-HOHR ah-MEE-gah' },
      { spanish: 'pareja', english: 'partner/couple', pronunciation: 'pah-REH-hah' },
      { spanish: 'vecino', english: 'neighbor (male)', pronunciation: 'veh-SEE-noh' },
      { spanish: 'vecina', english: 'neighbor (female)', pronunciation: 'veh-SEE-nah' }
    ],
    phrases: [
      {
        spanish: '¿Cuántos hermanos tienes?',
        english: 'How many siblings do you have?',
        pronunciation: 'KWAHN-tohs ehr-MAH-nohs tee-EH-nes',
        answer: 'Tengo dos hermanos',
        answerEnglish: 'I have two siblings',
        answerPronunciation: 'TEN-goh dohs ehr-MAH-nohs'
      },
      {
        spanish: '¿Cómo se llama tu madre?',
        english: 'What is your mother\'s name?',
        pronunciation: 'KOH-moh seh YAH-mah too MAH-dreh',
        answer: 'Mi madre se llama María',
        answerEnglish: 'My mother\'s name is María',
        answerPronunciation: 'mee MAH-dreh seh YAH-mah mah-REE-ah'
      },
      {
        spanish: '¿Tienes familia aquí?',
        english: 'Do you have family here?',
        pronunciation: 'tee-EH-nes fah-MEE-lee-ah ah-KEE',
        answer: 'Sí, vivo con mi familia',
        answerEnglish: 'Yes, I live with my family',
        answerPronunciation: 'see VEE-voh kohn mee fah-MEE-lee-ah'
      },
      {
        spanish: '¿Estás casado/casada?',
        english: 'Are you married?',
        pronunciation: 'es-TAHS kah-SAH-doh/kah-SAH-dah',
        answer: 'Sí, estoy casado / No, soy soltero',
        answerEnglish: 'Yes, I\'m married / No, I\'m single',
        answerPronunciation: 'see es-TOY kah-SAH-doh / noh soy sohl-TEH-roh'
      },
      {
        spanish: '¿Tienes hijos?',
        english: 'Do you have children?',
        pronunciation: 'tee-EH-nes EE-hohs',
        answer: 'Sí, tengo un hijo y una hija',
        answerEnglish: 'Yes, I have a son and a daughter',
        answerPronunciation: 'see TEN-goh oon EE-hoh ee OO-nah EE-hah'
      },
      {
        spanish: 'Te presento a mi familia',
        english: 'Let me introduce you to my family',
        pronunciation: 'teh preh-SEN-toh ah mee fah-MEE-lee-ah',
        answer: 'Mucho gusto en conocerlos',
        answerEnglish: 'Nice to meet you all',
        answerPronunciation: 'MOO-choh GOOS-toh en koh-noh-SEHR-lohs'
      },
      {
        spanish: '¿Vives con tus padres?',
        english: 'Do you live with your parents?',
        pronunciation: 'VEE-ves kohn toos PAH-dres',
        answer: 'Sí, vivo con mis padres / No, vivo solo',
        answerEnglish: 'Yes, I live with my parents / No, I live alone',
        answerPronunciation: 'see VEE-voh kohn mees PAH-dres / noh VEE-voh SOH-loh'
      },
      {
        spanish: 'Mi hermana es mayor que yo',
        english: 'My sister is older than me',
        pronunciation: 'mee ehr-MAH-nah es mah-YOHR keh yoh',
        answer: '¿Cuántos años tiene?',
        answerEnglish: 'How old is she?',
        answerPronunciation: 'KWAHN-tohs AHN-yohs tee-EH-neh'
      },
      {
        spanish: '¿A qué se dedica tu padre?',
        english: 'What does your father do?',
        pronunciation: 'ah keh seh deh-DEE-kah too PAH-dreh',
        answer: 'Mi padre es médico',
        answerEnglish: 'My father is a doctor',
        answerPronunciation: 'mee PAH-dreh es MEH-dee-koh'
      },
      {
        spanish: 'Quiero mucho a mi familia',
        english: 'I love my family very much',
        pronunciation: 'kee-EH-roh MOO-choh ah mee fah-MEE-lee-ah',
        answer: 'La familia es muy importante',
        answerEnglish: 'Family is very important',
        answerPronunciation: 'lah fah-MEE-lee-ah es moo-ee eem-pohr-TAHN-teh'
      }
    ]
  };

  // Body Parts Vocabulary with Health Phrases
  const bodyVocabulary = {
    head: [
      { spanish: 'cabeza', english: 'head', pronunciation: 'kah-BEH-sah' },
      { spanish: 'cara', english: 'face', pronunciation: 'KAH-rah' },
      { spanish: 'ojos', english: 'eyes', pronunciation: 'OH-hohs' },
      { spanish: 'nariz', english: 'nose', pronunciation: 'nah-REES' },
      { spanish: 'boca', english: 'mouth', pronunciation: 'BOH-kah' },
      { spanish: 'dientes', english: 'teeth', pronunciation: 'dee-EN-tes' },
      { spanish: 'lengua', english: 'tongue', pronunciation: 'LEN-gwah' },
      { spanish: 'orejas', english: 'ears', pronunciation: 'oh-REH-hahs' },
      { spanish: 'pelo', english: 'hair', pronunciation: 'PEH-loh' },
      { spanish: 'cuello', english: 'neck', pronunciation: 'KWEH-yoh' }
    ],
    torso: [
      { spanish: 'hombros', english: 'shoulders', pronunciation: 'OHM-brohs' },
      { spanish: 'pecho', english: 'chest', pronunciation: 'PEH-choh' },
      { spanish: 'espalda', english: 'back', pronunciation: 'es-PAHL-dah' },
      { spanish: 'estómago', english: 'stomach', pronunciation: 'es-TOH-mah-goh' },
      { spanish: 'barriga', english: 'belly', pronunciation: 'bah-RREE-gah' },
      { spanish: 'cintura', english: 'waist', pronunciation: 'seen-TOO-rah' },
      { spanish: 'corazón', english: 'heart', pronunciation: 'koh-rah-SOHN' }
    ],
    limbs: [
      { spanish: 'brazo', english: 'arm', pronunciation: 'BRAH-soh' },
      { spanish: 'codo', english: 'elbow', pronunciation: 'KOH-doh' },
      { spanish: 'mano', english: 'hand', pronunciation: 'MAH-noh' },
      { spanish: 'dedos', english: 'fingers', pronunciation: 'DEH-dohs' },
      { spanish: 'pierna', english: 'leg', pronunciation: 'pee-EHR-nah' },
      { spanish: 'rodilla', english: 'knee', pronunciation: 'roh-DEE-yah' },
      { spanish: 'pie', english: 'foot', pronunciation: 'pee-EH' },
      { spanish: 'dedos del pie', english: 'toes', pronunciation: 'DEH-dohs del pee-EH' }
    ],
    healthPhrases: [
      {
        spanish: '¿Cómo te sientes?',
        english: 'How do you feel?',
        pronunciation: 'KOH-moh teh see-EN-tes',
        answer: 'Me siento bien / Me siento mal',
        answerEnglish: 'I feel good / I feel bad',
        answerPronunciation: 'meh see-EN-toh bee-EN / meh see-EN-toh mahl'
      },
      {
        spanish: '¿Qué te duele?',
        english: 'What hurts?',
        pronunciation: 'keh teh DWEH-leh',
        answer: 'Me duele la cabeza',
        answerEnglish: 'My head hurts',
        answerPronunciation: 'meh DWEH-leh lah kah-BEH-sah'
      },
      {
        spanish: 'Me duele el estómago',
        english: 'My stomach hurts',
        pronunciation: 'meh DWEH-leh el es-TOH-mah-goh',
        answer: '¿Necesitas ver un médico?',
        answerEnglish: 'Do you need to see a doctor?',
        answerPronunciation: 'neh-seh-SEE-tahs vehr oon MEH-dee-koh'
      },
      {
        spanish: 'Tengo dolor de cabeza',
        english: 'I have a headache',
        pronunciation: 'TEN-goh doh-LOHR deh kah-BEH-sah',
        answer: '¿Tomaste medicina?',
        answerEnglish: 'Did you take medicine?',
        answerPronunciation: 'toh-MAHS-teh meh-dee-SEE-nah'
      },
      {
        spanish: '¿Dónde te duele?',
        english: 'Where does it hurt?',
        pronunciation: 'DOHN-deh teh DWEH-leh',
        answer: 'Me duele aquí',
        answerEnglish: 'It hurts here',
        answerPronunciation: 'meh DWEH-leh ah-KEE'
      },
      {
        spanish: 'Tengo fiebre',
        english: 'I have a fever',
        pronunciation: 'TEN-goh fee-EH-breh',
        answer: 'Debes descansar',
        answerEnglish: 'You should rest',
        answerPronunciation: 'DEH-bes des-kahn-SAHR'
      },
      {
        spanish: 'Me corté el dedo',
        english: 'I cut my finger',
        pronunciation: 'meh kohr-TEH el DEH-doh',
        answer: '¿Necesitas una curita?',
        answerEnglish: 'Do you need a bandaid?',
        answerPronunciation: 'neh-seh-SEE-tahs OO-nah koo-REE-tah'
      },
      {
        spanish: 'Estoy cansado/cansada',
        english: 'I\'m tired',
        pronunciation: 'es-TOY kahn-SAH-doh/kahn-SAH-dah',
        answer: 'Ve a dormir',
        answerEnglish: 'Go to sleep',
        answerPronunciation: 'veh ah dohr-MEER'
      },
      {
        spanish: 'Tengo los ojos rojos',
        english: 'My eyes are red',
        pronunciation: 'TEN-goh lohs OH-hohs ROH-hohs',
        answer: 'Usa gotas para los ojos',
        answerEnglish: 'Use eye drops',
        answerPronunciation: 'OO-sah GOH-tahs PAH-rah lohs OH-hohs'
      },
      {
        spanish: '¿Estás herido/herida?',
        english: 'Are you hurt/injured?',
        pronunciation: 'es-TAHS eh-REE-doh/eh-REE-dah',
        answer: 'No, estoy bien',
        answerEnglish: 'No, I\'m fine',
        answerPronunciation: 'noh es-TOY bee-EN'
      }
    ]
  };

  // Colors Vocabulary with Examples
  const colorsVocabulary = {
    basicColors: [
      { spanish: 'rojo', english: 'red', pronunciation: 'ROH-hoh', hex: '#e74c3c', example: 'La manzana es roja', exampleEnglish: 'The apple is red' },
      { spanish: 'azul', english: 'blue', pronunciation: 'ah-SOOL', hex: '#3498db', example: 'El cielo es azul', exampleEnglish: 'The sky is blue' },
      { spanish: 'amarillo', english: 'yellow', pronunciation: 'ah-mah-REE-yoh', hex: '#f1c40f', example: 'El sol es amarillo', exampleEnglish: 'The sun is yellow' },
      { spanish: 'verde', english: 'green', pronunciation: 'VEHR-deh', hex: '#27ae60', example: 'La hierba es verde', exampleEnglish: 'The grass is green' },
      { spanish: 'naranja', english: 'orange', pronunciation: 'nah-RAHN-hah', hex: '#e67e22', example: 'La naranja es naranja', exampleEnglish: 'The orange is orange' },
      { spanish: 'morado', english: 'purple', pronunciation: 'moh-RAH-doh', hex: '#9b59b6', example: 'La uva es morada', exampleEnglish: 'The grape is purple' },
      { spanish: 'rosa', english: 'pink', pronunciation: 'ROH-sah', hex: '#fd79a8', example: 'La flor es rosa', exampleEnglish: 'The flower is pink' },
      { spanish: 'negro', english: 'black', pronunciation: 'NEH-groh', hex: '#2c3e50', example: 'El gato es negro', exampleEnglish: 'The cat is black' },
      { spanish: 'blanco', english: 'white', pronunciation: 'BLAHN-koh', hex: '#ecf0f1', example: 'La nieve es blanca', exampleEnglish: 'The snow is white' },
      { spanish: 'gris', english: 'gray', pronunciation: 'grees', hex: '#95a5a6', example: 'El elefante es gris', exampleEnglish: 'The elephant is gray' },
      { spanish: 'marrón', english: 'brown', pronunciation: 'mah-RROHN', hex: '#8b4513', example: 'El chocolate es marrón', exampleEnglish: 'The chocolate is brown' },
      { spanish: 'café', english: 'brown (alt)', pronunciation: 'kah-FEH', hex: '#6f4e37', example: 'La tierra es café', exampleEnglish: 'The soil is brown' }
    ],
    shades: [
      { spanish: 'claro', english: 'light', pronunciation: 'KLAH-roh', example: 'azul claro', exampleEnglish: 'light blue' },
      { spanish: 'oscuro', english: 'dark', pronunciation: 'ohs-KOO-roh', example: 'verde oscuro', exampleEnglish: 'dark green' },
      { spanish: 'brillante', english: 'bright', pronunciation: 'bree-YAHN-teh', example: 'rojo brillante', exampleEnglish: 'bright red' }
    ],
    phrases: [
      {
        spanish: '¿Cuál es tu color favorito?',
        english: 'What is your favorite color?',
        pronunciation: 'kwahl es too koh-LOHR fah-voh-REE-toh',
        answer: 'Mi color favorito es azul',
        answerEnglish: 'My favorite color is blue',
        answerPronunciation: 'mee koh-LOHR fah-voh-REE-toh es ah-SOOL'
      },
      {
        spanish: '¿De qué color es?',
        english: 'What color is it?',
        pronunciation: 'deh keh koh-LOHR es',
        answer: 'Es rojo',
        answerEnglish: 'It\'s red',
        answerPronunciation: 'es ROH-hoh'
      },
      {
        spanish: '¿Tienes esto en otro color?',
        english: 'Do you have this in another color?',
        pronunciation: 'tee-EH-nes ES-toh en OH-troh koh-LOHR',
        answer: 'Sí, lo tenemos en azul y verde',
        answerEnglish: 'Yes, we have it in blue and green',
        answerPronunciation: 'see loh teh-NEH-mohs en ah-SOOL ee VEHR-deh'
      },
      {
        spanish: 'Me gusta el color verde',
        english: 'I like the color green',
        pronunciation: 'meh GOOS-tah el koh-LOHR VEHR-deh',
        answer: 'El verde es bonito',
        answerEnglish: 'Green is pretty',
        answerPronunciation: 'el VEHR-deh es boh-NEE-toh'
      },
      {
        spanish: '¿Qué colores tiene?',
        english: 'What colors does it have?',
        pronunciation: 'keh koh-LOH-res tee-EH-neh',
        answer: 'Tiene rojo, azul y amarillo',
        answerEnglish: 'It has red, blue and yellow',
        answerPronunciation: 'tee-EH-neh ROH-hoh ah-SOOL ee ah-mah-REE-yoh'
      },
      {
        spanish: 'Prefiero colores oscuros',
        english: 'I prefer dark colors',
        pronunciation: 'preh-fee-EH-roh koh-LOH-res ohs-KOO-rohs',
        answer: 'El negro y el gris son oscuros',
        answerEnglish: 'Black and gray are dark',
        answerPronunciation: 'el NEH-groh ee el grees sohn ohs-KOO-rohs'
      },
      {
        spanish: 'Los colores del arcoíris',
        english: 'The colors of the rainbow',
        pronunciation: 'lohs koh-LOH-res del ahr-koh-EE-rees',
        answer: 'Rojo, naranja, amarillo, verde, azul, morado',
        answerEnglish: 'Red, orange, yellow, green, blue, purple',
        answerPronunciation: 'ROH-hoh nah-RAHN-hah ah-mah-REE-yoh VEHR-deh ah-SOOL moh-RAH-doh'
      }
    ]
  };

  // Spanish pronouns with examples and usage
  const pronouns = [
    { 
      spanish: 'Yo', 
      english: 'I', 
      pronunciation: 'yoh',
      type: 'Subject',
      example: 'Yo hablo español',
      exampleEnglish: 'I speak Spanish',
      examplePronunciation: 'yoh AH-bloh es-pahn-YOHL'
    },
    { 
      spanish: 'Tú', 
      english: 'You (informal)', 
      pronunciation: 'too',
      type: 'Subject',
      example: 'Tú eres amable',
      exampleEnglish: 'You are kind',
      examplePronunciation: 'too EH-res ah-MAH-bleh'
    },
    { 
      spanish: 'Él', 
      english: 'He', 
      pronunciation: 'ehl',
      type: 'Subject',
      example: 'Él trabaja aquí',
      exampleEnglish: 'He works here',
      examplePronunciation: 'ehl trah-BAH-hah ah-KEE'
    },
    { 
      spanish: 'Ella', 
      english: 'She', 
      pronunciation: 'EH-yah',
      type: 'Subject',
      example: 'Ella estudia mucho',
      exampleEnglish: 'She studies a lot',
      examplePronunciation: 'EH-yah es-TOO-dee-ah MOO-choh'
    },
    { 
      spanish: 'Usted', 
      english: 'You (formal)', 
      pronunciation: 'oo-STED',
      type: 'Subject',
      example: 'Usted es muy amable',
      exampleEnglish: 'You are very kind',
      examplePronunciation: 'oo-STED es moo-ee ah-MAH-bleh'
    },
    { 
      spanish: 'Nosotros', 
      english: 'We (masculine/mixed)', 
      pronunciation: 'noh-SOH-trohs',
      type: 'Subject',
      example: 'Nosotros vivimos en España',
      exampleEnglish: 'We live in Spain',
      examplePronunciation: 'noh-SOH-trohs vee-VEE-mohs en es-PAHN-yah'
    },
    { 
      spanish: 'Nosotras', 
      english: 'We (feminine)', 
      pronunciation: 'noh-SOH-trahs',
      type: 'Subject',
      example: 'Nosotras somos amigas',
      exampleEnglish: 'We are friends',
      examplePronunciation: 'noh-SOH-trahs SOH-mohs ah-MEE-gahs'
    },
    { 
      spanish: 'Vosotros', 
      english: 'You all (informal, Spain)', 
      pronunciation: 'voh-SOH-trohs',
      type: 'Subject',
      example: 'Vosotros sois de Madrid',
      exampleEnglish: 'You all are from Madrid',
      examplePronunciation: 'voh-SOH-trohs soh-ees deh mah-DREED'
    },
    { 
      spanish: 'Vosotras', 
      english: 'You all (informal feminine, Spain)', 
      pronunciation: 'voh-SOH-trahs',
      type: 'Subject',
      example: 'Vosotras cantáis bien',
      exampleEnglish: 'You all sing well',
      examplePronunciation: 'voh-SOH-trahs kahn-TAH-ees bee-EN'
    },
    { 
      spanish: 'Ellos', 
      english: 'They (masculine/mixed)', 
      pronunciation: 'EH-yohs',
      type: 'Subject',
      example: 'Ellos son estudiantes',
      exampleEnglish: 'They are students',
      examplePronunciation: 'EH-yohs sohn es-too-dee-AHN-tes'
    },
    { 
      spanish: 'Ellas', 
      english: 'They (feminine)', 
      pronunciation: 'EH-yahs',
      type: 'Subject',
      example: 'Ellas bailan juntas',
      exampleEnglish: 'They dance together',
      examplePronunciation: 'EH-yahs BYE-lahn HOON-tahs'
    },
    { 
      spanish: 'Ustedes', 
      english: 'You all (formal/Latin America)', 
      pronunciation: 'oo-STEH-des',
      type: 'Subject',
      example: 'Ustedes hablan español',
      exampleEnglish: 'You all speak Spanish',
      examplePronunciation: 'oo-STEH-des AH-blahn es-pahn-YOHL'
    },
    { 
      spanish: 'Me', 
      english: 'Me', 
      pronunciation: 'meh',
      type: 'Object',
      example: 'Me gusta bailar',
      exampleEnglish: 'I like to dance',
      examplePronunciation: 'meh GOOS-tah bye-LAHR'
    },
    { 
      spanish: 'Te', 
      english: 'You (informal object)', 
      pronunciation: 'teh',
      type: 'Object',
      example: 'Te veo mañana',
      exampleEnglish: 'I see you tomorrow',
      examplePronunciation: 'teh VEH-oh mahn-YAH-nah'
    },
    { 
      spanish: 'Le', 
      english: 'Him/Her/You (formal)', 
      pronunciation: 'leh',
      type: 'Object',
      example: 'Le doy el libro',
      exampleEnglish: 'I give him/her the book',
      examplePronunciation: 'leh doy ehl LEE-broh'
    },
    { 
      spanish: 'Nos', 
      english: 'Us', 
      pronunciation: 'nohs',
      type: 'Object',
      example: 'Nos encanta la música',
      exampleEnglish: 'We love music',
      examplePronunciation: 'nohs en-KAHN-tah lah MOO-see-kah'
    },
    { 
      spanish: 'Os', 
      english: 'You all (informal, Spain)', 
      pronunciation: 'ohs',
      type: 'Object',
      example: 'Os quiero mucho',
      exampleEnglish: 'I love you all',
      examplePronunciation: 'ohs kee-EH-roh MOO-choh'
    },
    { 
      spanish: 'Les', 
      english: 'Them/You all', 
      pronunciation: 'les',
      type: 'Object',
      example: 'Les escribo una carta',
      exampleEnglish: 'I write them a letter',
      examplePronunciation: 'les es-KREE-boh OO-nah KAHR-tah'
    },
    { 
      spanish: 'Mi', 
      english: 'My', 
      pronunciation: 'mee',
      type: 'Possessive',
      example: 'Mi casa es grande',
      exampleEnglish: 'My house is big',
      examplePronunciation: 'mee KAH-sah es GRAHN-deh'
    },
    { 
      spanish: 'Tu', 
      english: 'Your (informal)', 
      pronunciation: 'too',
      type: 'Possessive',
      example: 'Tu amigo es simpático',
      exampleEnglish: 'Your friend is nice',
      examplePronunciation: 'too ah-MEE-goh es seem-PAH-tee-koh'
    },
    { 
      spanish: 'Su', 
      english: 'His/Her/Your (formal)/Their', 
      pronunciation: 'soo',
      type: 'Possessive',
      example: 'Su perro es bonito',
      exampleEnglish: 'His/Her dog is pretty',
      examplePronunciation: 'soo PEH-rroh es boh-NEE-toh'
    },
    { 
      spanish: 'Nuestro', 
      english: 'Our (masculine)', 
      pronunciation: 'NWES-troh',
      type: 'Possessive',
      example: 'Nuestro coche es nuevo',
      exampleEnglish: 'Our car is new',
      examplePronunciation: 'NWES-troh KOH-cheh es NWEH-voh'
    },
    { 
      spanish: 'Nuestra', 
      english: 'Our (feminine)', 
      pronunciation: 'NWES-trah',
      type: 'Possessive',
      example: 'Nuestra familia es grande',
      exampleEnglish: 'Our family is big',
      examplePronunciation: 'NWES-trah fah-MEE-lee-ah es GRAHN-deh'
    },
    { 
      spanish: 'Vuestro', 
      english: 'Your (plural informal, Spain)', 
      pronunciation: 'VWES-troh',
      type: 'Possessive',
      example: 'Vuestro país es hermoso',
      exampleEnglish: 'Your country is beautiful',
      examplePronunciation: 'VWES-troh pah-EES es er-MOH-soh'
    }
  ];

  // 50 essential Spanish phrases for day-to-day life
  const phrases = [
    // Greetings & Introductions
    { spanish: "¿Cómo estás?", english: "How are you?", pronunciation: "KOH-moh es-TAHS", response: "Estoy bien, gracias / Muy bien", category: "greetings" },
    { spanish: "¿Cómo te llamas?", english: "What's your name?", pronunciation: "KOH-moh teh YAH-mahs", response: "Me llamo... / Soy...", category: "greetings" },
    { spanish: "¿De dónde eres?", english: "Where are you from?", pronunciation: "deh DOHN-deh EH-res", response: "Soy de... / Vengo de...", category: "greetings" },
    { spanish: "¿Qué tal?", english: "How's it going?", pronunciation: "keh TAHL", response: "Bien, ¿y tú? / Todo bien", category: "greetings" },
    { spanish: "Mucho gusto", english: "Nice to meet you", pronunciation: "MOO-choh GOOS-toh", response: "Igualmente / El gusto es mío", category: "greetings" },
    { spanish: "Buenos días", english: "Good morning", pronunciation: "BWEH-nohs DEE-ahs", response: "Buenos días / Hola", category: "greetings" },
    { spanish: "Buenas tardes", english: "Good afternoon", pronunciation: "BWEH-nahs TAHR-des", response: "Buenas tardes", category: "greetings" },
    { spanish: "Buenas noches", english: "Good evening/night", pronunciation: "BWEH-nahs NOH-ches", response: "Buenas noches", category: "greetings" },
    { spanish: "¿Cómo va todo?", english: "How's everything going?", pronunciation: "KOH-moh vah TOH-doh", response: "Todo bien / Muy bien", category: "greetings" },
    { spanish: "¿Qué hay de nuevo?", english: "What's new?", pronunciation: "keh eye deh NWEH-voh", response: "Nada nuevo / Muchas cosas", category: "greetings" },
    { spanish: "Encantado/Encantada", english: "Pleased to meet you", pronunciation: "en-kahn-TAH-doh/dah", response: "Igualmente / El placer es mío", category: "greetings" },
    { spanish: "¿Cómo has estado?", english: "How have you been?", pronunciation: "KOH-moh ahs es-TAH-doh", response: "He estado bien / Bastante bien", category: "greetings" },
    { spanish: "Hasta luego", english: "See you later", pronunciation: "AHS-tah LWEH-goh", response: "Hasta luego / Adiós", category: "greetings" },
    { spanish: "Nos vemos", english: "See you", pronunciation: "nohs VEH-mohs", response: "Nos vemos / Hasta pronto", category: "greetings" },
    { spanish: "Que tengas un buen día", english: "Have a good day", pronunciation: "keh TEN-gahs oon bwen DEE-ah", response: "Igualmente / Gracias", category: "greetings" },
    
    // Personal Information
    { spanish: "¿Cuántos años tienes?", english: "How old are you?", pronunciation: "KWAHN-tohs AHN-yohs tee-EH-nes", response: "Tengo... años", category: "personal" },
    { spanish: "¿Dónde vives?", english: "Where do you live?", pronunciation: "DOHN-deh VEE-ves", response: "Vivo en...", category: "personal" },
    { spanish: "¿Qué haces?", english: "What do you do?", pronunciation: "keh AH-ses", response: "Soy... / Trabajo en...", category: "personal" },
    { spanish: "¿Tienes familia aquí?", english: "Do you have family here?", pronunciation: "tee-EH-nes fah-MEE-lee-ah ah-KEE", response: "Sí, tengo... / No, vivo solo", category: "personal" },
    
    // Daily Conversation
    { spanish: "¿Qué estás haciendo?", english: "What are you doing?", pronunciation: "keh es-TAHS ah-see-EN-doh", response: "Estoy... / Nada especial", category: "questions" },
    { spanish: "¿Te gusta...?", english: "Do you like...?", pronunciation: "teh GOOS-tah", response: "Sí, me gusta / No, no me gusta", category: "questions" },
    { spanish: "¿Hablas español?", english: "Do you speak Spanish?", pronunciation: "AH-blahs es-pahn-YOHL", response: "Sí, un poco / Estoy aprendiendo", category: "questions" },
    { spanish: "¿Por qué?", english: "Why?", pronunciation: "pohr KEH", response: "Porque...", category: "questions" },
    { spanish: "¿Entiendes?", english: "Do you understand?", pronunciation: "en-tee-EN-des", response: "Sí, entiendo / No entiendo", category: "questions" },
    { spanish: "¿Qué significa...?", english: "What does... mean?", pronunciation: "keh sig-nee-FEE-kah", response: "Significa...", category: "questions" },
    { spanish: "¿Cuánto tiempo llevas aquí?", english: "How long have you been here?", pronunciation: "KWAHN-toh tee-EM-poh YEH-vahs ah-KEE", response: "Llevo... / Desde hace...", category: "questions" },
    { spanish: "¿Qué piensas?", english: "What do you think?", pronunciation: "keh pee-EN-sahs", response: "Pienso que... / Creo que...", category: "questions" },
    { spanish: "¿Puedo preguntar algo?", english: "Can I ask something?", pronunciation: "PWEH-doh preh-goon-TAHR AHL-goh", response: "Sí, claro / Por supuesto", category: "questions" },
    { spanish: "¿Sabes dónde...?", english: "Do you know where...?", pronunciation: "SAH-bes DOHN-deh", response: "Sí, está en... / No sé", category: "questions" },
    { spanish: "¿Conoces a...?", english: "Do you know...? (person)", pronunciation: "koh-NOH-ses ah", response: "Sí, lo/la conozco / No, no lo/la conozco", category: "questions" },
    { spanish: "¿Cuál prefieres?", english: "Which do you prefer?", pronunciation: "kwahl preh-fee-EH-res", response: "Prefiero... / Me gusta más...", category: "questions" },
    { spanish: "¿Dónde puedo...?", english: "Where can I...?", pronunciation: "DOHN-deh PWEH-doh", response: "Puedes... en... / Allí", category: "questions" },
    { spanish: "¿Cuándo terminas?", english: "When do you finish?", pronunciation: "KWAHN-doh tehr-MEE-nahs", response: "Termino a las... / En una hora", category: "questions" },
    { spanish: "¿Qué pasó?", english: "What happened?", pronunciation: "keh pah-SOH", response: "Pasó que... / Nada importante", category: "questions" },
    
    // Time & Scheduling
    { spanish: "¿Qué hora es?", english: "What time is it?", pronunciation: "keh OH-rah es", response: "Son las...", category: "time" },
    { spanish: "¿Cuándo es...?", english: "When is...?", pronunciation: "KWAHN-doh es", response: "Es el... / Mañana a las...", category: "time" },
    { spanish: "¿A qué hora...?", english: "At what time...?", pronunciation: "ah keh OH-rah", response: "A las...", category: "time" },
    { spanish: "¿Tienes tiempo?", english: "Do you have time?", pronunciation: "tee-EH-nes tee-EM-poh", response: "Sí, ahora sí / Lo siento, estoy ocupado", category: "time" },
    
    // Shopping & Money
    { spanish: "¿Cuánto cuesta?", english: "How much does it cost?", pronunciation: "KWAHN-toh KWES-tah", response: "Cuesta... / Son... euros", category: "shopping" },
    { spanish: "¿Tienes...?", english: "Do you have...?", pronunciation: "tee-EH-nes", response: "Sí, tengo / No, no tengo", category: "shopping" },
    { spanish: "¿Cuánto es en total?", english: "How much is it in total?", pronunciation: "KWAHN-toh es en toh-TAHL", response: "Son... en total", category: "shopping" },
    { spanish: "¿Aceptan tarjeta?", english: "Do you accept card?", pronunciation: "ah-SEP-tahn tahr-HEH-tah", response: "Sí, aceptamos / Solo efectivo", category: "shopping" },
    { spanish: "¿Hay descuento?", english: "Is there a discount?", pronunciation: "eye des-KWEN-toh", response: "Sí, hay... por ciento / No hay descuento", category: "shopping" },
    { spanish: "Es muy caro", english: "It's very expensive", pronunciation: "es moo-ee KAH-roh", response: "Es de buena calidad / Te hago precio", category: "shopping" },
    { spanish: "¿Lo tienen en otra talla?", english: "Do you have it in another size?", pronunciation: "loh tee-EH-nen en OH-trah TAH-yah", response: "Sí, ¿qué talla? / Déjame mirar", category: "shopping" },
    { spanish: "¿Puedo probármelo?", english: "Can I try it on?", pronunciation: "PWEH-doh proh-BAHR-meh-loh", response: "Claro / El probador está allí", category: "shopping" },
    { spanish: "Me lo llevo", english: "I'll take it", pronunciation: "meh loh YEH-voh", response: "Perfecto / ¿Algo más?", category: "shopping" },
    { spanish: "Solo estoy mirando", english: "I'm just looking", pronunciation: "SOH-loh es-TOY mee-RAHN-doh", response: "Vale / Si necesitas algo, dime", category: "shopping" },
    { spanish: "¿Está en oferta?", english: "Is it on sale?", pronunciation: "es-TAH en oh-FEHR-tah", response: "Sí, tiene... descuento / No", category: "shopping" },
    { spanish: "¿Tienen garantía?", english: "Do they have warranty?", pronunciation: "tee-EH-nen gah-rahn-TEE-ah", response: "Sí, un año / Treinta días", category: "shopping" },
    { spanish: "¿Puedo pagar en efectivo?", english: "Can I pay in cash?", pronunciation: "PWEH-doh pah-GAHR en eh-fek-TEE-voh", response: "Sí, claro / Por supuesto", category: "shopping" },
    
    // Directions & Location
    { spanish: "¿Dónde está...?", english: "Where is...?", pronunciation: "DOHN-deh es-TAH", response: "Está en... / A la derecha", category: "directions" },
    { spanish: "¿Cómo llego a...?", english: "How do I get to...?", pronunciation: "KOH-moh YEH-goh ah", response: "Sigue recto / Gira a la izquierda", category: "directions" },
    { spanish: "¿Está lejos?", english: "Is it far?", pronunciation: "es-TAH LEH-hohs", response: "No, está cerca / Sí, un poco lejos", category: "directions" },
    { spanish: "¿Puedes ayudarme?", english: "Can you help me?", pronunciation: "PWEH-des ah-yoo-DAHR-meh", response: "Sí, claro / Por supuesto", category: "directions" },
    { spanish: "¿A cuántas cuadras?", english: "How many blocks away?", pronunciation: "ah KWAHN-tahs KWAH-drahs", response: "A dos cuadras / A cinco minutos", category: "directions" },
    { spanish: "Sigue recto", english: "Go straight", pronunciation: "SEE-geh REK-toh", response: "Gracias / ¿Hasta dónde?", category: "directions" },
    { spanish: "Gira a la izquierda", english: "Turn left", pronunciation: "HEE-rah ah lah ees-kee-EHR-dah", response: "Entendido / ¿En qué calle?", category: "directions" },
    { spanish: "Gira a la derecha", english: "Turn right", pronunciation: "HEE-rah ah lah deh-REH-chah", response: "Vale / ¿Después de dónde?", category: "directions" },
    { spanish: "¿Hay un metro cerca?", english: "Is there a metro nearby?", pronunciation: "eye oon MEH-troh SEHR-kah", response: "Sí, a dos cuadras / No hay aquí", category: "directions" },
    { spanish: "¿Dónde está la parada de bus?", english: "Where is the bus stop?", pronunciation: "DOHN-deh es-TAH lah pah-RAH-dah deh boos", response: "Allí en la esquina / A la vuelta", category: "directions" },
    
    // Food & Restaurants
    { spanish: "¿Qué quieres?", english: "What do you want?", pronunciation: "keh kee-EH-res", response: "Quiero... / Me gustaría...", category: "food" },
    { spanish: "¿Qué recomiendas?", english: "What do you recommend?", pronunciation: "keh reh-koh-mee-EN-dahs", response: "Te recomiendo... / Prueba...", category: "food" },
    { spanish: "¿Tienes menú?", english: "Do you have a menu?", pronunciation: "tee-EH-nes meh-NOO", response: "Sí, aquí está / Un momento", category: "food" },
    { spanish: "La cuenta, por favor", english: "The bill, please", pronunciation: "lah KWEN-tah pohr fah-VOHR", response: "Enseguida / Aquí tiene", category: "food" },
    { spanish: "¿Qué tiene esto?", english: "What does this have?", pronunciation: "keh tee-EH-neh ES-toh", response: "Tiene... / Lleva...", category: "food" },
    { spanish: "Para llevar", english: "To go/takeaway", pronunciation: "PAH-rah yeh-VAHR", response: "Vale / Te lo preparo", category: "food" },
    { spanish: "Para comer aquí", english: "To eat here", pronunciation: "PAH-rah koh-MEHR ah-KEE", response: "Perfecto / ¿Mesa o barra?", category: "food" },
    { spanish: "¿Está incluida la propina?", english: "Is tip included?", pronunciation: "es-TAH een-kloo-EE-dah lah proh-PEE-nah", response: "Sí / No, es aparte", category: "food" },
    { spanish: "Está delicioso", english: "It's delicious", pronunciation: "es-TAH deh-lee-see-OH-soh", response: "Me alegro / Gracias", category: "food" },
    { spanish: "¿Tienen opciones vegetarianas?", english: "Do you have vegetarian options?", pronunciation: "tee-EH-nen ohp-see-OH-nes veh-heh-tah-ree-AH-nahs", response: "Sí, tenemos... / Te muestro", category: "food" },
    { spanish: "Tengo alergia a...", english: "I'm allergic to...", pronunciation: "TEN-goh ah-LEHR-hee-ah ah", response: "No lleva eso / Te busco algo", category: "food" },
    { spanish: "Un café, por favor", english: "A coffee, please", pronunciation: "oon kah-FEH pohr fah-VOHR", response: "Ahora mismo / ¿Solo o con leche?", category: "food" },
    { spanish: "Con hielo", english: "With ice", pronunciation: "kohn YEH-loh", response: "Vale / Ahora te lo traigo", category: "food" },
    { spanish: "Sin azúcar", english: "Without sugar", pronunciation: "seen ah-SOO-kahr", response: "Perfecto / Entendido", category: "food" },
    
    // Weather & Feelings
    { spanish: "¿Qué tiempo hace?", english: "What's the weather like?", pronunciation: "keh tee-EM-poh AH-seh", response: "Hace sol / Está lloviendo", category: "weather" },
    { spanish: "¿Cómo te sientes?", english: "How do you feel?", pronunciation: "KOH-moh teh see-EN-tes", response: "Me siento bien / Estoy cansado", category: "feelings" },
    { spanish: "¿Estás bien?", english: "Are you okay?", pronunciation: "es-TAHS bee-EN", response: "Sí, estoy bien / No me siento bien", category: "feelings" },
    { spanish: "¿Tienes frío?", english: "Are you cold?", pronunciation: "tee-EH-nes FREE-oh", response: "Sí, tengo frío / No, tengo calor", category: "feelings" },
    
    // Work & School
    { spanish: "¿Dónde trabajas?", english: "Where do you work?", pronunciation: "DOHN-deh trah-BAH-hahs", response: "Trabajo en... / Soy estudiante", category: "work" },
    { spanish: "¿A qué te dedicas?", english: "What do you do for work?", pronunciation: "ah keh teh deh-DEE-kahs", response: "Soy... / Me dedico a...", category: "work" },
    { spanish: "¿Estudias o trabajas?", english: "Do you study or work?", pronunciation: "es-TOO-dee-ahs oh trah-BAH-hahs", response: "Estudio... / Trabajo en...", category: "work" },
    
    // Hobbies & Interests
    { spanish: "¿Qué te gusta hacer?", english: "What do you like to do?", pronunciation: "keh teh GOOS-tah ah-SEHR", response: "Me gusta... / Disfruto...", category: "hobbies" },
    { spanish: "¿Tienes pasatiempos?", english: "Do you have hobbies?", pronunciation: "tee-EH-nes pah-sah-tee-EM-pohs", response: "Sí, me gusta... / Juego...", category: "hobbies" },
    { spanish: "¿Haces deporte?", english: "Do you play sports?", pronunciation: "AH-ses deh-POHR-teh", response: "Sí, juego... / No, no hago deporte", category: "hobbies" },
    
    // Social & Making Plans
    { spanish: "¿Quieres salir?", english: "Do you want to go out?", pronunciation: "kee-EH-res sah-LEER", response: "Sí, claro / No puedo hoy", category: "social" },
    { spanish: "¿Quedamos mañana?", english: "Shall we meet tomorrow?", pronunciation: "keh-DAH-mohs mahn-YAH-nah", response: "Sí, perfecto / No puedo mañana", category: "social" },
    { spanish: "¿Dónde nos vemos?", english: "Where shall we meet?", pronunciation: "DOHN-deh nohs VEH-mohs", response: "En... / Te recojo en...", category: "social" },
    
    // Common Phrases
    { spanish: "¿Cómo se dice...?", english: "How do you say...?", pronunciation: "KOH-moh seh DEE-seh", response: "Se dice...", category: "language" },
    { spanish: "No sé", english: "I don't know", pronunciation: "noh SEH", response: "Está bien / No importa", category: "language" },
    { spanish: "¿Me puedes repetir?", english: "Can you repeat?", pronunciation: "meh PWEH-des reh-peh-TEER", response: "Sí, claro / Otra vez...", category: "language" },
    { spanish: "Más despacio, por favor", english: "Slower, please", pronunciation: "mahs des-PAH-see-oh pohr fah-VOHR", response: "Sí, perdona / Claro", category: "language" },
    
    // Emergencies
    { spanish: "¡Ayuda!", english: "Help!", pronunciation: "ah-YOO-dah", response: "¿Qué pasó? / Tranquilo", category: "emergencies" },
    { spanish: "¡Socorro!", english: "Help! (urgent)", pronunciation: "soh-KOH-rroh", response: "Ya voy / ¿Estás bien?", category: "emergencies" },
    { spanish: "Necesito un médico", english: "I need a doctor", pronunciation: "neh-seh-SEE-toh oon MEH-dee-koh", response: "Voy a llamar / Hay uno cerca", category: "emergencies" },
    { spanish: "Llama a la policía", english: "Call the police", pronunciation: "YAH-mah ah lah poh-lee-SEE-ah", response: "Ahora mismo / Ya llamé", category: "emergencies" },
    { spanish: "Llama una ambulancia", english: "Call an ambulance", pronunciation: "YAH-mah OO-nah ahm-boo-LAHN-see-ah", response: "Enseguida / Ya viene", category: "emergencies" },
    { spanish: "Estoy perdido/perdida", english: "I'm lost", pronunciation: "es-TOY pehr-DEE-doh/dah", response: "¿Dónde quieres ir? / Te ayudo", category: "emergencies" },
    { spanish: "Me robaron", english: "I was robbed", pronunciation: "meh roh-BAH-rohn", response: "Llamo a la policía / ¿Qué te robaron?", category: "emergencies" },
    { spanish: "Tengo una emergencia", english: "I have an emergency", pronunciation: "TEN-goh OO-nah eh-mehr-HEN-see-ah", response: "¿Qué pasó? / Cálmate", category: "emergencies" },
    { spanish: "¡Fuego!", english: "Fire!", pronunciation: "FWEH-goh", response: "¡Llamo a bomberos! / ¡Sal de aquí!", category: "emergencies" },
    { spanish: "¡Cuidado!", english: "Watch out!", pronunciation: "kwee-DAH-doh", response: "¡Gracias! / ¿Qué pasa?", category: "emergencies" },
    { spanish: "Tuve un accidente", english: "I had an accident", pronunciation: "TOO-veh oon ahk-see-DEN-teh", response: "¿Estás herido? / Llamo ayuda", category: "emergencies" },
    { spanish: "Me duele mucho", english: "It hurts a lot", pronunciation: "meh DWEH-leh MOO-choh", response: "¿Dónde te duele? / Vamos al hospital", category: "emergencies" },
    { spanish: "No puedo respirar", english: "I can't breathe", pronunciation: "noh PWEH-doh res-pee-RAHR", response: "Llamo ambulancia / Siéntate", category: "emergencies" },
    { spanish: "¿Dónde está el hospital?", english: "Where is the hospital?", pronunciation: "DOHN-deh es-TAH el ohs-pee-TAHL", response: "Está en... / Te llevo", category: "emergencies" },
    { spanish: "Necesito ayuda urgente", english: "I need urgent help", pronunciation: "neh-seh-SEE-toh ah-YOO-dah oor-HEN-teh", response: "¿Qué necesitas? / Ahora te ayudo", category: "emergencies" }
  ];

  // Conversation scenarios for everyday situations
  const scenarios = [
    {
      id: 'cafe',
      title: 'En el Café',
      emoji: '☕',
      description: 'Order coffee and chat with the barista',
      systemPrompt: 'You are a friendly Spanish barista. Respond ONLY in Spanish, speaking naturally and conversationally. Keep responses to 2-3 sentences maximum. Use common café vocabulary. Be encouraging and patient with the learner.'
    },
    {
      id: 'market',
      title: 'En el Mercado',
      emoji: '🥖',
      description: 'Shop at a local market',
      systemPrompt: 'You are a market vendor in Spain. Speak ONLY Spanish. Help the learner practice asking about prices and items. Keep responses brief and natural, 2-3 sentences maximum.'
    },
    {
      id: 'restaurant',
      title: 'Restaurante',
      emoji: '🍽️',
      description: 'Order food at a restaurant',
      systemPrompt: 'You are a Spanish waiter/waitress. Speak ONLY Spanish. Help with ordering food and restaurant interactions. Be warm and patient. 2-3 sentences maximum per response.'
    },
    {
      id: 'directions',
      title: 'Direcciones',
      emoji: '🗺️',
      description: 'Ask for and give directions',
      systemPrompt: 'You are a helpful Spanish local giving directions. Speak ONLY Spanish. Use directional vocabulary and landmarks. Keep responses concise, 2-3 sentences maximum.'
    },
    {
      id: 'shopping',
      title: 'De Compras',
      emoji: '🛍️',
      description: 'Shopping at a store',
      systemPrompt: 'You are a store clerk in Spain. Speak ONLY Spanish. Help the learner with shopping vocabulary, sizes, prices, and making purchases. 2-3 sentences maximum.'
    },
    {
      id: 'hotel',
      title: 'En el Hotel',
      emoji: '🏨',
      description: 'Check in and ask about hotel services',
      systemPrompt: 'You are a hotel receptionist in Spain. Speak ONLY Spanish. Help with check-in, room questions, and hotel services. Be professional and helpful. 2-3 sentences maximum.'
    },
    {
      id: 'pharmacy',
      title: 'Farmacia',
      emoji: '💊',
      description: 'Get medicine and health advice',
      systemPrompt: 'You are a Spanish pharmacist. Speak ONLY Spanish. Help the learner ask about medications, symptoms, and health products. Be helpful and clear. 2-3 sentences maximum.'
    },
    {
      id: 'doctor',
      title: 'En el Médico',
      emoji: '⚕️',
      description: 'Describe symptoms at the doctor',
      systemPrompt: 'You are a Spanish doctor. Speak ONLY Spanish. Help the learner describe symptoms and understand medical advice. Be patient and clear. 2-3 sentences maximum.'
    },
    {
      id: 'bank',
      title: 'En el Banco',
      emoji: '🏦',
      description: 'Banking and money matters',
      systemPrompt: 'You are a bank teller in Spain. Speak ONLY Spanish. Help with account questions, transactions, and banking vocabulary. Be professional. 2-3 sentences maximum.'
    },
    {
      id: 'transportation',
      title: 'Transporte',
      emoji: '🚌',
      description: 'Using public transportation',
      systemPrompt: 'You are helping someone navigate Spanish public transport. Speak ONLY Spanish. Discuss buses, metro, tickets, and schedules. Keep it simple. 2-3 sentences maximum.'
    },
    {
      id: 'gym',
      title: 'En el Gimnasio',
      emoji: '💪',
      description: 'At the gym or fitness center',
      systemPrompt: 'You are a gym staff member in Spain. Speak ONLY Spanish. Help with gym membership, equipment, and fitness vocabulary. Be energetic and helpful. 2-3 sentences maximum.'
    },
    {
      id: 'workplace',
      title: 'En el Trabajo',
      emoji: '💼',
      description: 'Office and work conversations',
      systemPrompt: 'You are a Spanish coworker. Speak ONLY Spanish. Practice workplace vocabulary, meetings, projects, and professional conversations. 2-3 sentences maximum.'
    },
    {
      id: 'meeting',
      title: 'Conocer Gente',
      emoji: '👋',
      description: 'Meet new people and socialize',
      systemPrompt: 'You are a friendly Spanish speaker meeting someone new. Speak ONLY Spanish. Practice introductions and small talk naturally. Keep responses brief, 2-3 sentences.'
    },
    {
      id: 'party',
      title: 'En una Fiesta',
      emoji: '🎉',
      description: 'Socializing at a party',
      systemPrompt: 'You are at a party in Spain. Speak ONLY Spanish. Practice casual social conversation, making friends, and having fun. Be friendly and relaxed. 2-3 sentences maximum.'
    },
    {
      id: 'freeform',
      title: 'Conversación Libre',
      emoji: '💬',
      description: 'Open conversation practice',
      systemPrompt: 'You are a patient Spanish conversation partner. Speak ONLY Spanish. Adapt to the learner\'s level naturally. Keep responses conversational and brief, 2-3 sentences maximum.'
    },
    {
      id: 'airport',
      title: 'En el Aeropuerto',
      emoji: '✈️',
      description: 'Airport check-in and travel',
      systemPrompt: 'You are an airport staff member in Spain. Speak ONLY Spanish. Help with check-in, baggage, boarding, and travel questions. Be clear and professional. 2-3 sentences maximum.'
    },
    {
      id: 'taxi',
      title: 'En el Taxi',
      emoji: '🚕',
      description: 'Taking a taxi or rideshare',
      systemPrompt: 'You are a taxi driver in Spain. Speak ONLY Spanish. Help the learner give destinations, discuss routes, and make conversation. Be friendly. 2-3 sentences maximum.'
    },
    {
      id: 'hairdresser',
      title: 'Peluquería',
      emoji: '💇',
      description: 'At the hair salon',
      systemPrompt: 'You are a Spanish hairdresser. Speak ONLY Spanish. Discuss haircuts, styles, and salon services. Be friendly and helpful. 2-3 sentences maximum.'
    },
    {
      id: 'rental',
      title: 'Alquilar Piso',
      emoji: '🏠',
      description: 'Renting an apartment',
      systemPrompt: 'You are a Spanish landlord or rental agent. Speak ONLY Spanish. Discuss apartments, rent, amenities, and lease terms. Be professional. 2-3 sentences maximum.'
    },
    {
      id: 'mechanic',
      title: 'Taller Mecánico',
      emoji: '🔧',
      description: 'Car repairs and maintenance',
      systemPrompt: 'You are a mechanic in Spain. Speak ONLY Spanish. Help the learner describe car problems and understand repairs. Use simple car vocabulary. 2-3 sentences maximum.'
    },
    {
      id: 'postoffice',
      title: 'Correos',
      emoji: '📮',
      description: 'Post office and shipping',
      systemPrompt: 'You are a postal worker in Spain. Speak ONLY Spanish. Help with sending letters, packages, stamps, and postal services. Be helpful. 2-3 sentences maximum.'
    },
    {
      id: 'museum',
      title: 'En el Museo',
      emoji: '🎨',
      description: 'Visiting a museum',
      systemPrompt: 'You are a museum guide in Spain. Speak ONLY Spanish. Help with tickets, exhibits, and cultural information. Be knowledgeable and friendly. 2-3 sentences maximum.'
    },
    {
      id: 'beach',
      title: 'En la Playa',
      emoji: '🏖️',
      description: 'At the beach',
      systemPrompt: 'You are at a Spanish beach. Speak ONLY Spanish. Practice beach vocabulary, activities, and casual conversation. Be relaxed and friendly. 2-3 sentences maximum.'
    },
    {
      id: 'emergency',
      title: 'Emergencia',
      emoji: '🚨',
      description: 'Emergency situations',
      systemPrompt: 'You are helping in an emergency in Spain. Speak ONLY Spanish. Use clear, urgent language. Help the learner report problems and ask for help. 2-3 sentences maximum.'
    },
    {
      id: 'school',
      title: 'En la Escuela',
      emoji: '🎓',
      description: 'School and education',
      systemPrompt: 'You are a Spanish teacher or student. Speak ONLY Spanish. Discuss classes, homework, school activities, and learning. Be encouraging. 2-3 sentences maximum.'
    },
    {
      id: 'sports',
      title: 'Deportes',
      emoji: '⚽',
      description: 'Sports and games',
      systemPrompt: 'You are a Spanish sports fan. Speak ONLY Spanish. Talk about football, sports, teams, and games. Be enthusiastic. 2-3 sentences maximum.'
    },
    {
      id: 'weather',
      title: 'El Tiempo',
      emoji: '🌤️',
      description: 'Weather and plans',
      systemPrompt: 'You are talking about weather in Spain. Speak ONLY Spanish. Discuss weather, seasons, and how weather affects plans. Keep it conversational. 2-3 sentences maximum.'
    },
    {
      id: 'phone',
      title: 'Por Teléfono',
      emoji: '📞',
      description: 'Phone conversations',
      systemPrompt: 'You are speaking on the phone in Spanish. Speak ONLY Spanish. Practice making calls, taking messages, and phone etiquette. Be clear. 2-3 sentences maximum.'
    },
    {
      id: 'houseguest',
      title: 'Invitado en Casa',
      emoji: '🏡',
      description: 'Being a houseguest',
      systemPrompt: 'You are a Spanish host or houseguest. Speak ONLY Spanish. Practice hospitality, house rules, and polite conversation. Be warm and welcoming. 2-3 sentences maximum.'
    }
  ];

  // Load progress from storage
  useEffect(() => {
    const loadProgress = async () => {
      try {
        const result = await window.storage.get('phrase-progress');
        if (result) {
          setPhraseProgress(JSON.parse(result.value));
        }
      } catch (e) {
        console.log('No existing progress');
      }
    };
    loadProgress();
  }, []);

  // Save progress to storage
  const saveProgress = async (newProgress) => {
    try {
      await window.storage.set('phrase-progress', JSON.stringify(newProgress));
      setPhraseProgress(newProgress);
    } catch (e) {
      console.error('Failed to save progress:', e);
    }
  };

  // Mark phrase as practiced
  const markPhrasePracticed = (index) => {
    const newProgress = { 
      ...phraseProgress, 
      [index]: (phraseProgress[index] || 0) + 1 
    };
    saveProgress(newProgress);
  };

  // Smart phrase selection - prioritizes unpracticed or less-practiced phrases
  const getNextSmartPhrase = (filteredContent) => {
    // For phrase categories, use smart selection
    if (selectedCategory === 'all' || ['greetings', 'questions', 'shopping', 'directions', 'food', 'emergencies', 'time'].includes(selectedCategory)) {
      // Get indices for all phrases in filtered content
      const phraseIndices = filteredContent.map(phrase => 
        phrases.findIndex(p => p.spanish === phrase.spanish)
      );
      
      // Separate into unpracticed and practiced
      const unpracticed = phraseIndices.filter(idx => !phraseProgress[idx] || phraseProgress[idx] === 0);
      const practiced = phraseIndices.filter(idx => phraseProgress[idx] > 0);
      
      // Prioritize: unpracticed first, then least practiced
      if (unpracticed.length > 0) {
        // Pick random unpracticed phrase
        const randomIdx = Math.floor(Math.random() * unpracticed.length);
        return filteredContent.findIndex(phrase => 
          phrases.findIndex(p => p.spanish === phrase.spanish) === unpracticed[randomIdx]
        );
      } else if (practiced.length > 0) {
        // Sort by practice count (ascending) and pick from least practiced
        practiced.sort((a, b) => (phraseProgress[a] || 0) - (phraseProgress[b] || 0));
        // Pick from bottom 30% (least practiced)
        const bottomCount = Math.max(1, Math.ceil(practiced.length * 0.3));
        const leastPracticed = practiced.slice(0, bottomCount);
        const randomIdx = leastPracticed[Math.floor(Math.random() * leastPracticed.length)];
        return filteredContent.findIndex(phrase => 
          phrases.findIndex(p => p.spanish === phrase.spanish) === randomIdx
        );
      }
    }
    
    // For non-phrase categories, just use random
    return Math.floor(Math.random() * filteredContent.length);
  };

  // Text-to-speech for Spanish phrases
  const speakSpanish = (text, phraseId) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'es-ES';
      utterance.rate = 0.8;
      utterance.pitch = 1.0;
      
      setPlayingPhrase(phraseId);
      
      utterance.onend = () => {
        setPlayingPhrase(null);
      };
      
      window.speechSynthesis.speak(utterance);
    }
  };

  // Start recording user's voice
  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorderRef.current = new MediaRecorder(stream);
      audioChunksRef.current = [];

      mediaRecorderRef.current.ondataavailable = (event) => {
        audioChunksRef.current.push(event.data);
      };

      mediaRecorderRef.current.onstop = () => {
        const blob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        setAudioBlob(blob);
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorderRef.current.start();
      setIsRecording(true);
    } catch (error) {
      console.error('Error accessing microphone:', error);
      alert('Please allow microphone access to practice pronunciation');
    }
  };

  // Stop recording
  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  // Play recorded audio
  const playRecording = () => {
    if (audioBlob && recordedAudioRef.current) {
      recordedAudioRef.current.src = URL.createObjectURL(audioBlob);
      recordedAudioRef.current.play();
      setIsPlayingRecording(true);
      
      recordedAudioRef.current.onended = () => {
        setIsPlayingRecording(false);
      };
    }
  };

  // Clear recording
  const clearRecording = () => {
    setAudioBlob(null);
    setIsPlayingRecording(false);
  };

  // Next phrase
  const nextPhrase = () => {
    // Get filtered content based on category - needed for length
    const getContent = () => {
      switch(selectedCategory) {
        case 'all': return phrases;
        case 'greetings':
        case 'questions':
        case 'shopping':
        case 'directions':
        case 'food':
        case 'emergencies':
        case 'time':
          return phrases.filter(p => p.category === selectedCategory);
        case 'alphabet': return alphabet;
        case 'numbers': return numbers;
        case 'verbs': return verbs;
        case 'days-months': return [...timeVocabulary.days, ...timeVocabulary.months, ...timeVocabulary.seasons];
        case 'food-vocab': return [...foodVocabulary.drinks, ...foodVocabulary.meals, ...foodVocabulary.foods];
        case 'family': return [...familyVocabulary.immediateFamily, ...familyVocabulary.extendedFamily, ...familyVocabulary.relationships];
        case 'body': return [...bodyVocabulary.head, ...bodyVocabulary.torso, ...bodyVocabulary.limbs];
        case 'colors': return colorsVocabulary.basicColors;
        default: return phrases;
      }
    };

    const filteredContent = getContent();
    
    // Mark current phrase as practiced if user recorded
    if (audioBlob && selectedCategory && (selectedCategory === 'all' || phrases.some(p => p.category === selectedCategory))) {
      const currentPhrase = filteredContent[currentPhraseIndex];
      const globalIndex = phrases.findIndex(p => p.spanish === currentPhrase.spanish);
      if (globalIndex !== -1) {
        markPhrasePracticed(globalIndex);
      }
    }
    
    // Use smart selection to pick next phrase
    const nextIndex = practiceStrategy === 'smart' ? getNextSmartPhrase(filteredContent) : (currentPhraseIndex + 1) % filteredContent.length;
    setCurrentPhraseIndex(nextIndex);
    clearRecording();
    setShowPhraseAnswer(false);
  };

  // Skip to next phrase without recording
  const skipPhrase = () => {
    const getContent = () => {
      switch(selectedCategory) {
        case 'all': return phrases;
        case 'greetings':
        case 'questions':
        case 'shopping':
        case 'directions':
        case 'food':
        case 'emergencies':
        case 'time':
          return phrases.filter(p => p.category === selectedCategory);
        case 'alphabet': return alphabet;
        case 'numbers': return numbers;
        case 'verbs': return verbs;
        case 'days-months': return [...timeVocabulary.days, ...timeVocabulary.months, ...timeVocabulary.seasons];
        case 'food-vocab': return [...foodVocabulary.drinks, ...foodVocabulary.meals, ...foodVocabulary.foods];
        case 'family': return [...familyVocabulary.immediateFamily, ...familyVocabulary.extendedFamily, ...familyVocabulary.relationships];
        case 'body': return [...bodyVocabulary.head, ...bodyVocabulary.torso, ...bodyVocabulary.limbs];
        case 'colors': return colorsVocabulary.basicColors;
        default: return phrases;
      }
    };

    const filteredContent = getContent();
    
    // Use smart selection for skip as well
    const nextIndex = practiceStrategy === 'smart' ? getNextSmartPhrase(filteredContent) : (currentPhraseIndex + 1) % filteredContent.length;
    setCurrentPhraseIndex(nextIndex);
    clearRecording();
    setShowPhraseAnswer(false);
  };

  // Toggle response visibility in vocabulary
  const toggleResponse = (phraseIdx) => {
    setRevealedResponses(prev => ({
      ...prev,
      [phraseIdx]: !prev[phraseIdx]
    }));
  };

  // Toggle alphabet card visibility
  const toggleAlphabet = (letterIdx) => {
    setRevealedAlphabet(prev => ({
      ...prev,
      [letterIdx]: !prev[letterIdx]
    }));
  };

  // Toggle pronoun card visibility
  const togglePronoun = (pronounIdx) => {
    setRevealedPronouns(prev => ({
      ...prev,
      [pronounIdx]: !prev[pronounIdx]
    }));
  };

  // Toggle number card visibility
  const toggleNumber = (numberIdx) => {
    setRevealedNumbers(prev => ({
      ...prev,
      [numberIdx]: !prev[numberIdx]
    }));
  };

  // Toggle verb card visibility
  const toggleVerb = (verbIdx) => {
    setRevealedVerbs(prev => ({
      ...prev,
      [verbIdx]: !prev[verbIdx]
    }));
  };

  // Toggle time vocabulary card visibility
  const toggleTime = (timeIdx) => {
    setRevealedTime(prev => ({
      ...prev,
      [timeIdx]: !prev[timeIdx]
    }));
  };

  // Toggle food vocabulary card visibility
  const toggleFood = (foodIdx) => {
    setRevealedFood(prev => ({
      ...prev,
      [foodIdx]: !prev[foodIdx]
    }));
  };

  // Toggle family vocabulary card visibility
  const toggleFamily = (familyIdx) => {
    setRevealedFamily(prev => ({
      ...prev,
      [familyIdx]: !prev[familyIdx]
    }));
  };

  // Toggle body parts vocabulary card visibility
  const toggleBody = (bodyIdx) => {
    setRevealedBody(prev => ({
      ...prev,
      [bodyIdx]: !prev[bodyIdx]
    }));
  };

  // Toggle colors vocabulary card visibility
  const toggleColors = (colorIdx) => {
    setRevealedColors(prev => ({
      ...prev,
      [colorIdx]: !prev[colorIdx]
    }));
  };

  // Start conversation recording
  const startConversationRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorderRef.current = new MediaRecorder(stream);
      audioChunksRef.current = [];

      mediaRecorderRef.current.ondataavailable = (event) => {
        audioChunksRef.current.push(event.data);
      };

      mediaRecorderRef.current.onstop = async () => {
        const blob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        stream.getTracks().forEach(track => track.stop());
        
        // Add user recording to conversation
        const userMessage = {
          role: 'user',
          audioBlob: blob,
          timestamp: Date.now()
        };
        
        const updatedConversation = [...conversationRecordings, userMessage];
        setConversationRecordings(updatedConversation);
        
        // Get AI response
        await getAIResponse(updatedConversation);
      };

      mediaRecorderRef.current.start();
      setIsRecording(true);
    } catch (error) {
      console.error('Error accessing microphone:', error);
      alert('Please allow microphone access for voice conversations');
    }
  };

  // Get AI response to voice input
  const getAIResponse = async (conversation) => {
    setIsAIResponding(true);
    
    try {
      // Build conversation history for context
      const messages = conversation.slice(-4).map(msg => ({
        role: msg.role,
        content: msg.role === 'user' 
          ? '[User spoke in Spanish - continue the conversation naturally]'
          : msg.text || ''
      }));

      // Call Claude API
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1000,
          system: selectedScenario.systemPrompt,
          messages: [
            ...messages,
            {
              role: 'user',
              content: 'Respond to the learner in Spanish. Keep it brief and natural.'
            }
          ]
        })
      });

      const data = await response.json();
      const aiText = data.content[0].text;
      
      // Add AI response to conversation
      const aiMessage = {
        role: 'assistant',
        text: aiText,
        timestamp: Date.now()
      };
      
      setConversationRecordings([...conversation, aiMessage]);
      
      // Speak the response
      speakAIResponse(aiText);
    } catch (error) {
      console.error('AI response error:', error);
      setIsAIResponding(false);
    }
  };

  // Speak AI response
  const speakAIResponse = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'es-ES';
      utterance.rate = 0.85;
      
      utterance.onend = () => {
        setIsAIResponding(false);
      };
      
      window.speechSynthesis.speak(utterance);
    }
  };

  // Auto-scroll conversation
  useEffect(() => {
    conversationEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [conversationRecordings]);

  // Render phrases practice tab
  const renderPhrases = () => {
    // Category Selection View
    if (practiceMode === 'category-select') {
      const categories = [
        { id: 'all', name: 'All Phrases', icon: '📚', count: phrases.length, color: '#667eea' },
        { id: 'greetings', name: 'Greetings', icon: '👋', count: phrases.filter(p => p.category === 'greetings').length, color: '#f093fb' },
        { id: 'questions', name: 'Questions', icon: '❓', count: phrases.filter(p => p.category === 'questions').length, color: '#4facfe' },
        { id: 'shopping', name: 'Shopping', icon: '🛍️', count: phrases.filter(p => p.category === 'shopping').length, color: '#43e97b' },
        { id: 'directions', name: 'Directions', icon: '🗺️', count: phrases.filter(p => p.category === 'directions').length, color: '#fa709a' },
        { id: 'food', name: 'Food & Dining', icon: '🍽️', count: phrases.filter(p => p.category === 'food').length, color: '#fee140' },
        { id: 'emergencies', name: 'Emergencies', icon: '🚨', count: phrases.filter(p => p.category === 'emergencies').length, color: '#ff6b6b' },
        { id: 'time', name: 'Time & Dates', icon: '⏰', count: phrases.filter(p => p.category === 'time').length, color: '#a8edea' },
        { id: 'alphabet', name: 'Alphabet', icon: '🔤', count: alphabet.length, color: '#d299c2' },
        { id: 'numbers', name: 'Numbers', icon: '🔢', count: numbers.length, color: '#00b894' },
        { id: 'verbs', name: 'Common Verbs', icon: '🏃', count: verbs.length, color: '#e17055' },
        { id: 'days-months', name: 'Days & Months', icon: '📅', count: timeVocabulary.days.length + timeVocabulary.months.length + timeVocabulary.seasons.length, color: '#0984e3' },
        { id: 'food-vocab', name: 'Food Vocabulary', icon: '🍕', count: foodVocabulary.drinks.length + foodVocabulary.meals.length + foodVocabulary.foods.length, color: '#fd79a8' },
        { id: 'family', name: 'Family', icon: '👨‍👩‍👧‍👦', count: familyVocabulary.immediateFamily.length + familyVocabulary.extendedFamily.length + familyVocabulary.relationships.length, color: '#a29bfe' },
        { id: 'body', name: 'Body Parts', icon: '👤', count: bodyVocabulary.head.length + bodyVocabulary.torso.length + bodyVocabulary.limbs.length, color: '#00cec9' },
        { id: 'colors', name: 'Colors', icon: '🎨', count: colorsVocabulary.basicColors.length, color: '#fd79a8' }
      ];

      return (
        <div className="category-select-container">
          <h2 className="category-select-title">Choose a Topic to Practice</h2>
          <p className="category-select-subtitle">Select a category to start practicing</p>
          
          <div className="category-grid">
            {categories.map((cat) => (
              <button
                key={cat.id}
                className="category-select-card"
                onClick={() => {
                  setSelectedCategory(cat.id);
                  setPracticeMode('practicing');
                  setCurrentPhraseIndex(0);
                  setAudioBlob(null);
                  setShowPhraseAnswer(false);
                }}
              >
                <div className="category-icon-large">{cat.icon}</div>
                <div className="category-name-large">{cat.name}</div>
                <div className="category-count">{cat.count} items</div>
              </button>
            ))}
          </div>
        </div>
      );
    }

    // Get filtered content based on selected category
    const getFilteredContent = () => {
      switch(selectedCategory) {
        case 'all':
          return phrases;
        case 'greetings':
        case 'questions':
        case 'shopping':
        case 'directions':
        case 'food':
        case 'emergencies':
        case 'time':
          return phrases.filter(p => p.category === selectedCategory);
        case 'alphabet':
          return alphabet.map(a => ({ spanish: a.letter, english: a.example, pronunciation: a.examplePronunciation }));
        case 'numbers':
          return numbers.map(n => ({ spanish: n.spanish, english: n.example, pronunciation: n.examplePronunciation }));
        case 'verbs':
          return verbs.map(v => ({ spanish: v.example, english: v.exampleEnglish, pronunciation: v.examplePronunciation }));
        case 'days-months':
          return [
            ...timeVocabulary.days.map(d => ({ spanish: d.spanish, english: d.english, pronunciation: d.pronunciation })),
            ...timeVocabulary.months.map(m => ({ spanish: m.spanish, english: m.english, pronunciation: m.pronunciation })),
            ...timeVocabulary.seasons.map(s => ({ spanish: s.example, english: s.exampleEnglish, pronunciation: s.pronunciation }))
          ];
        case 'food-vocab':
          return [
            ...foodVocabulary.drinks.map(d => ({ spanish: d.spanish, english: d.english, pronunciation: d.pronunciation })),
            ...foodVocabulary.meals.map(m => ({ spanish: m.spanish, english: m.english, pronunciation: m.pronunciation })),
            ...foodVocabulary.foods.map(f => ({ spanish: f.spanish, english: f.english, pronunciation: f.pronunciation }))
          ];
        case 'family':
          return [
            ...familyVocabulary.immediateFamily.map(f => ({ spanish: f.spanish, english: f.english, pronunciation: f.pronunciation })),
            ...familyVocabulary.extendedFamily.map(f => ({ spanish: f.spanish, english: f.english, pronunciation: f.pronunciation })),
            ...familyVocabulary.relationships.map(r => ({ spanish: r.spanish, english: r.english, pronunciation: r.pronunciation }))
          ];
        case 'body':
          return [
            ...bodyVocabulary.head.map(b => ({ spanish: b.spanish, english: b.english, pronunciation: b.pronunciation })),
            ...bodyVocabulary.torso.map(b => ({ spanish: b.spanish, english: b.english, pronunciation: b.pronunciation })),
            ...bodyVocabulary.limbs.map(b => ({ spanish: b.spanish, english: b.english, pronunciation: b.pronunciation }))
          ];
        case 'colors':
          return colorsVocabulary.basicColors.map(c => ({ spanish: c.example, english: c.exampleEnglish, pronunciation: c.pronunciation }));
        default:
          return phrases;
      }
    };

    // Practice View
    const filteredPhrases = getFilteredContent();
    const currentPhrase = filteredPhrases[currentPhraseIndex];
    const practiceCount = phraseProgress[phrases.indexOf(currentPhrase)] || 0;

    return (
      <div className="practice-container">
        <div className="practice-header-with-back">
          <button 
            className="back-to-categories-btn"
            onClick={() => {
              setPracticeMode('category-select');
              setSelectedCategory(null);
              setCurrentPhraseIndex(0);
              setAudioBlob(null);
              setShowPhraseAnswer(false);
            }}
          >
            ← Back to Topics
          </button>
          <div className="practice-info-column">
            <div className="phrase-counter">
              Phrase {currentPhraseIndex + 1} of {filteredPhrases.length}
            </div>
            <div className="smart-mode-indicator">
              🧠 Smart Practice: Prioritizing unpracticed phrases
            </div>
          </div>
        </div>

        <div className="phrase-card-large">
          <div className="phrase-category">{currentPhrase.category}</div>
          
          <div className="phrase-main">
            <div className="phrase-spanish-large">{currentPhrase.spanish}</div>
            <div className="phrase-pronunciation-large">{currentPhrase.pronunciation}</div>
          </div>

          <div className="phrase-english-large">{currentPhrase.english}</div>

          <button 
            className="listen-btn"
            onClick={() => speakSpanish(currentPhrase.spanish, 'current-phrase')}
          >
            {playingPhrase === 'current-phrase' ? (
              <>
                <Pause size={24} />
                <span>Playing...</span>
              </>
            ) : (
              <>
                <Volume2 size={24} />
                <span>Listen to Spanish</span>
              </>
            )}
          </button>

          <div className="recording-section">
            <div className="recording-label">Now you try:</div>
            
            {!audioBlob ? (
              <button
                className={`record-btn ${isRecording ? 'recording' : ''}`}
                onClick={isRecording ? stopRecording : startRecording}
              >
                {isRecording ? (
                  <>
                    <Square size={28} />
                    <span>Stop Recording</span>
                    <div className="recording-pulse"></div>
                  </>
                ) : (
                  <>
                    <Mic size={28} />
                    <span>Hold & Speak</span>
                  </>
                )}
              </button>
            ) : (
              <div className="playback-controls">
                <button
                  className="playback-btn"
                  onClick={playRecording}
                  disabled={isPlayingRecording}
                >
                  {isPlayingRecording ? (
                    <>
                      <Pause size={24} />
                      <span>Playing Your Voice...</span>
                    </>
                  ) : (
                    <>
                      <Play size={24} />
                      <span>Listen to Yourself</span>
                    </>
                  )}
                </button>
                
                <div className="playback-actions">
                  <button className="retry-btn" onClick={clearRecording}>
                    <RotateCcw size={20} />
                    Try Again
                  </button>
                  
                  <button className="next-btn" onClick={nextPhrase}>
                    <Check size={20} />
                    Next Phrase
                  </button>
                </div>
              </div>
            )}
          </div>

          {practiceCount > 0 && (
            <div className="practice-count">
              ✨ Practiced {practiceCount} time{practiceCount !== 1 ? 's' : ''}
            </div>
          )}

          <div className="phrase-response-box">
            <div className="response-header">Common Response:</div>
            {!showPhraseAnswer ? (
              <button 
                className="reveal-answer-btn"
                onClick={() => setShowPhraseAnswer(true)}
              >
                👁️ Tap to reveal
              </button>
            ) : (
              <div className="response-revealed">
                <div className="response-text">{currentPhrase.response}</div>
                <button 
                  className="response-listen-btn"
                  onClick={() => speakSpanish(currentPhrase.response, 'response')}
                >
                  <Volume2 size={16} />
                </button>
              </div>
            )}
          </div>

          <button className="skip-phrase-btn" onClick={skipPhrase}>
            Skip this phrase →
          </button>
        </div>

        <audio ref={recordedAudioRef} />
      </div>
    );
  };

  // Render conversation practice tab
  const renderConversation = () => (
    <div className="conversation-container">
      {!selectedScenario ? (
        <div className="scenarios-grid">
          <div className="scenarios-intro">
            <h2>Choose a Scenario</h2>
            <p>Practice real conversations with AI - voice only!</p>
          </div>
          
          {scenarios.map((scenario) => (
            <button
              key={scenario.id}
              className="scenario-card"
              onClick={() => {
                setSelectedScenario(scenario);
                setConversationRecordings([{
                  role: 'assistant',
                  text: `¡Hola! ${scenario.description}`,
                  timestamp: Date.now()
                }]);
                
                // Speak greeting
                setTimeout(() => {
                  speakSpanish(`¡Hola! Bienvenido`, 'greeting');
                }, 500);
              }}
            >
              <div className="scenario-emoji">{scenario.emoji}</div>
              <div className="scenario-title">{scenario.title}</div>
              <div className="scenario-description">{scenario.description}</div>
            </button>
          ))}
        </div>
      ) : (
        <div className="conversation-active">
          <div className="conversation-header">
            <button
              className="back-btn"
              onClick={() => {
                setSelectedScenario(null);
                setConversationRecordings([]);
                window.speechSynthesis.cancel();
              }}
            >
              ← Back
            </button>
            <div className="conversation-title">
              {selectedScenario.emoji} {selectedScenario.title}
            </div>
          </div>

          <div className="conversation-messages">
            {conversationRecordings.map((msg, idx) => (
              <div
                key={idx}
                className={`conversation-message ${msg.role === 'user' ? 'user-msg' : 'ai-msg'}`}
              >
                {msg.role === 'user' ? (
                  <div className="user-voice-indicator">
                    <Mic size={20} />
                    <span>You spoke in Spanish</span>
                  </div>
                ) : (
                  <div className="ai-response">
                    <div className="ai-text">{msg.text}</div>
                    <button
                      className="replay-btn"
                      onClick={() => speakSpanish(msg.text, `msg-${idx}`)}
                    >
                      <Volume2 size={18} />
                    </button>
                  </div>
                )}
              </div>
            ))}
            
            {isAIResponding && (
              <div className="conversation-message ai-msg">
                <div className="ai-thinking">
                  <div className="thinking-dots">
                    <span></span><span></span><span></span>
                  </div>
                  <span>Thinking...</span>
                </div>
              </div>
            )}
            
            <div ref={conversationEndRef} />
          </div>

          <div className="conversation-controls">
            <button
              className={`voice-btn ${isRecording ? 'recording' : ''}`}
              onClick={isRecording ? stopRecording : startConversationRecording}
              disabled={isAIResponding}
            >
              {isRecording ? (
                <>
                  <Square size={32} />
                  <span>Stop</span>
                  <div className="voice-pulse"></div>
                </>
              ) : (
                <>
                  <Mic size={32} />
                  <span>Speak Spanish</span>
                </>
              )}
            </button>
            
            <div className="conversation-hint">
              Tap and speak in Spanish - the AI will respond!
            </div>
          </div>
        </div>
      )}
    </div>
  );

  // Render progress tab
  // Render Achievements tab
  const renderAchievements = () => {
    // Calculate stats
    const totalPracticed = Object.values(phraseProgress).reduce((sum, count) => sum + count, 0);
    const uniquePhrasesPracticed = Object.keys(phraseProgress).length;
    const conversationCount = conversationRecordings.length;
    
    // Define achievements
    const achievements = [
      {
        id: 'first_practice',
        title: 'First Steps',
        description: 'Practice your first phrase',
        icon: '🎯',
        unlocked: uniquePhrasesPracticed >= 1,
        color: '#667eea'
      },
      {
        id: 'practice_10',
        title: 'Getting Started',
        description: 'Practice 10 different phrases',
        icon: '📚',
        unlocked: uniquePhrasesPracticed >= 10,
        color: '#f093fb'
      },
      {
        id: 'practice_25',
        title: 'Dedicated Learner',
        description: 'Practice 25 different phrases',
        icon: '⭐',
        unlocked: uniquePhrasesPracticed >= 25,
        color: '#4facfe'
      },
      {
        id: 'practice_50',
        title: 'Phrase Master',
        description: 'Practice all 50 phrases',
        icon: '🏆',
        unlocked: uniquePhrasesPracticed >= 50,
        color: '#43e97b'
      },
      {
        id: 'repeat_10',
        title: 'Repetition Works',
        description: 'Practice 10 times total',
        icon: '🔁',
        unlocked: totalPracticed >= 10,
        color: '#fa709a'
      },
      {
        id: 'repeat_50',
        title: 'Practice Makes Perfect',
        description: 'Practice 50 times total',
        icon: '💪',
        unlocked: totalPracticed >= 50,
        color: '#fee140'
      },
      {
        id: 'repeat_100',
        title: 'Hundred Club',
        description: 'Practice 100 times total',
        icon: '💯',
        unlocked: totalPracticed >= 100,
        color: '#30cfd0'
      },
      {
        id: 'first_chat',
        title: 'Conversationalist',
        description: 'Complete your first AI conversation',
        icon: '💬',
        unlocked: conversationCount >= 1,
        color: '#a8edea'
      },
      {
        id: 'chat_5',
        title: 'Social Butterfly',
        description: 'Complete 5 AI conversations',
        icon: '🦋',
        unlocked: conversationCount >= 5,
        color: '#d299c2'
      },
      {
        id: 'chat_10',
        title: 'Chat Expert',
        description: 'Complete 10 AI conversations',
        icon: '🎭',
        unlocked: conversationCount >= 10,
        color: '#fbc2eb'
      }
    ];

    const unlockedCount = achievements.filter(a => a.unlocked).length;
    const progressPercent = Math.round((unlockedCount / achievements.length) * 100);

    return (
      <div className="achievements-container">
        <div className="achievements-header">
          <h2 className="achievements-title">Your Achievements</h2>
          <div className="achievements-stats-summary">
            <div className="stat-bubble">
              <div className="stat-value">{unlockedCount}/{achievements.length}</div>
              <div className="stat-label">Unlocked</div>
            </div>
            <div className="stat-bubble">
              <div className="stat-value">{progressPercent}%</div>
              <div className="stat-label">Complete</div>
            </div>
          </div>
        </div>

        <div className="achievements-stats">
          <div className="stat-card">
            <div className="stat-icon">🎯</div>
            <div className="stat-info">
              <div className="stat-number">{totalPracticed}</div>
              <div className="stat-text">Total Practices</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">📖</div>
            <div className="stat-info">
              <div className="stat-number">{uniquePhrasesPracticed}</div>
              <div className="stat-text">Unique Phrases</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">💬</div>
            <div className="stat-info">
              <div className="stat-number">{conversationCount}</div>
              <div className="stat-text">Conversations</div>
            </div>
          </div>
        </div>

        <div className="achievements-grid">
          {achievements.map((achievement) => (
            <div
              key={achievement.id}
              className={`achievement-card ${achievement.unlocked ? 'unlocked' : 'locked'}`}
              style={{
                borderLeft: achievement.unlocked ? `5px solid ${achievement.color}` : '5px solid #dfe6e9'
              }}
            >
              <div className="achievement-icon" style={{ opacity: achievement.unlocked ? 1 : 0.3 }}>
                {achievement.icon}
              </div>
              <div className="achievement-content">
                <div className="achievement-title">{achievement.title}</div>
                <div className="achievement-description">{achievement.description}</div>
                {achievement.unlocked && (
                  <div className="achievement-unlocked-badge">
                    <Check size={14} /> Unlocked!
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  // Render Progress tab
  const renderProgress = () => {
    const totalPractices = Object.values(phraseProgress).reduce((sum, count) => sum + count, 0);
    const phrasesStarted = Object.keys(phraseProgress).length;
    const conversationTurns = conversationRecordings.filter(m => m.role === 'user').length;

    // Main progress view with stats and navigation buttons
    if (progressView === 'main') {
      return (
        <div className="progress-view">
          <h2 className="progress-title">Your Collection</h2>

          <div className="progress-nav-buttons">
            <button 
              className="progress-nav-btn practice-count-btn"
              onClick={() => setProgressView('practice-count')}
            >
              <div className="nav-btn-icon">📊</div>
              <div className="nav-btn-text">
                <div className="nav-btn-title">Phrase Practice Count</div>
                <div className="nav-btn-subtitle">See how many times you practiced each phrase</div>
              </div>
            </button>

            <button 
              className="progress-nav-btn vocabulary-btn"
              onClick={() => setProgressView('vocabulary')}
            >
              <div className="nav-btn-icon">📖</div>
              <div className="nav-btn-text">
                <div className="nav-btn-title">Vocabulary Reference</div>
                <div className="nav-btn-subtitle">All phrases with responses you can hear</div>
              </div>
            </button>

            <button 
              className="progress-nav-btn alphabet-btn"
              onClick={() => setProgressView('alphabet')}
            >
              <div className="nav-btn-icon">🔤</div>
              <div className="nav-btn-text">
                <div className="nav-btn-title">Spanish Alphabet</div>
                <div className="nav-btn-subtitle">Learn letters with pronunciation and examples</div>
              </div>
            </button>

            <button 
              className="progress-nav-btn pronouns-btn"
              onClick={() => setProgressView('pronouns')}
            >
              <div className="nav-btn-icon">👥</div>
              <div className="nav-btn-text">
                <div className="nav-btn-title">Spanish Pronouns</div>
                <div className="nav-btn-subtitle">Master I, you, he, she, we, they and more</div>
              </div>
            </button>

            <button 
              className="progress-nav-btn numbers-btn"
              onClick={() => setProgressView('numbers')}
            >
              <div className="nav-btn-icon">🔢</div>
              <div className="nav-btn-text">
                <div className="nav-btn-title">Number System</div>
                <div className="nav-btn-subtitle">Count from 0 to 1,000,000 in Spanish</div>
              </div>
            </button>

            <button 
              className="progress-nav-btn verbs-btn"
              onClick={() => setProgressView('verbs')}
            >
              <div className="nav-btn-icon">🏃</div>
              <div className="nav-btn-text">
                <div className="nav-btn-title">Common Verbs</div>
                <div className="nav-btn-subtitle">Learn conjugations for AR, ER, IR verbs</div>
              </div>
            </button>

            <button 
              className="progress-nav-btn time-btn"
              onClick={() => setProgressView('time')}
            >
              <div className="nav-btn-icon">📅</div>
              <div className="nav-btn-text">
                <div className="nav-btn-title">Days, Months & Seasons</div>
                <div className="nav-btn-subtitle">Master dates, time, and seasonal vocabulary</div>
              </div>
            </button>

            <button 
              className="progress-nav-btn food-btn"
              onClick={() => setProgressView('food')}
            >
              <div className="nav-btn-icon">🍕</div>
              <div className="nav-btn-text">
                <div className="nav-btn-title">Food & Drinks</div>
                <div className="nav-btn-subtitle">Order meals and learn food vocabulary</div>
              </div>
            </button>

            <button 
              className="progress-nav-btn family-btn"
              onClick={() => setProgressView('family')}
            >
              <div className="nav-btn-icon">👨‍👩‍👧‍👦</div>
              <div className="nav-btn-text">
                <div className="nav-btn-title">Family & Relationships</div>
                <div className="nav-btn-subtitle">Learn family members and relationship terms</div>
              </div>
            </button>

            <button 
              className="progress-nav-btn body-btn"
              onClick={() => setProgressView('body')}
            >
              <div className="nav-btn-icon">👤</div>
              <div className="nav-btn-text">
                <div className="nav-btn-title">Body Parts & Health</div>
                <div className="nav-btn-subtitle">Learn body vocabulary and express pain</div>
              </div>
            </button>

            <button 
              className="progress-nav-btn colors-btn"
              onClick={() => setProgressView('colors')}
            >
              <div className="nav-btn-icon">🎨</div>
              <div className="nav-btn-text">
                <div className="nav-btn-title">Colors</div>
                <div className="nav-btn-subtitle">Learn colors with visual swatches and examples</div>
              </div>
            </button>
          </div>

          <button
            className="reset-progress-btn"
            onClick={async () => {
              if (confirm('Reset all progress? This cannot be undone.')) {
                await window.storage.delete('phrase-progress');
                setPhraseProgress({});
                setConversationRecordings([]);
              }
            }}
          >
            <RotateCcw size={18} />
            Reset Progress
          </button>
        </div>
      );
    }

    // Practice count view
    if (progressView === 'practice-count') {
      return (
        <div className="progress-view">
          <div className="progress-subview-header">
            <button 
              className="back-to-progress-btn"
              onClick={() => setProgressView('main')}
            >
              ← Back
            </button>
            <h2 className="progress-subtitle">Phrase Practice Count</h2>
          </div>

          <div className="phrases-progress-list">
            {phrases.map((phrase, idx) => {
              const count = phraseProgress[idx] || 0;
              return (
                <div key={idx} className="phrase-progress-item">
                  <div className="phrase-progress-text">
                    <div className="phrase-spanish-small">{phrase.spanish}</div>
                    <div className="phrase-english-small">{phrase.english}</div>
                  </div>
                  <div className="phrase-progress-count">
                    {count > 0 ? `${count}×` : '—'}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      );
    }

    // Vocabulary reference view
    if (progressView === 'vocabulary') {
      return (
        <div className="progress-view">
          <div className="progress-subview-header">
            <button 
              className="back-to-progress-btn"
              onClick={() => setProgressView('main')}
            >
              ← Back
            </button>
            <h2 className="progress-subtitle">Vocabulary Reference</h2>
          </div>

          <p className="vocab-subtitle">Tap any phrase to hear it spoken</p>

          <div className="vocabulary-section">
            {phrases.map((phrase, idx) => (
              <div key={idx} className="vocab-card">
                <button 
                  className="vocab-question"
                  onClick={() => speakSpanish(phrase.spanish, `vocab-q-${idx}`)}
                >
                  <div className="vocab-q-text">
                    <div className="vocab-q-spanish">{phrase.spanish}</div>
                    <div className="vocab-q-english">{phrase.english}</div>
                  </div>
                  <Volume2 size={20} className="vocab-icon" />
                </button>
                
                <div className="vocab-responses">
                  <div className="vocab-response-label">Common responses:</div>
                  
                  {!revealedResponses[idx] ? (
                    <button
                      className="reveal-responses-btn"
                      onClick={() => toggleResponse(idx)}
                    >
                      👁️ Tap to reveal answers
                    </button>
                  ) : (
                    <>
                      {phrase.response.split(' / ').map((resp, respIdx) => (
                        <button
                          key={respIdx}
                          className="vocab-response-btn"
                          onClick={() => speakSpanish(resp, `vocab-r-${idx}-${respIdx}`)}
                        >
                          <span>{resp}</span>
                          <Volume2 size={16} />
                        </button>
                      ))}
                      <button
                        className="hide-responses-btn"
                        onClick={() => toggleResponse(idx)}
                      >
                        Hide answers
                      </button>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    // Alphabet reference view
    if (progressView === 'alphabet') {
      return (
        <div className="progress-view">
          <div className="progress-subview-header">
            <button 
              className="back-to-progress-btn"
              onClick={() => setProgressView('main')}
            >
              ← Back
            </button>
            <h2 className="progress-subtitle">Spanish Alphabet</h2>
          </div>

          <p className="vocab-subtitle">Tap each letter to reveal pronunciation and examples</p>

          <div className="alphabet-grid">
            {alphabet.map((letter, idx) => (
              <div key={idx} className="alphabet-card">
                <button
                  className="alphabet-letter-btn"
                  onClick={() => speakSpanish(letter.name, `letter-${idx}`)}
                >
                  <div className="alphabet-letter">{letter.letter}</div>
                  <div className="alphabet-letter-name">{letter.name}</div>
                </button>

                {!revealedAlphabet[idx] ? (
                  <button
                    className="reveal-alphabet-btn"
                    onClick={() => toggleAlphabet(idx)}
                  >
                    👁️ Tap to reveal
                  </button>
                ) : (
                  <div className="alphabet-details">
                    <div className="alphabet-pronunciation">
                      <strong>Pronunciation:</strong> {letter.pronunciation}
                    </div>
                    <button
                      className="alphabet-example-btn"
                      onClick={() => {
                        const word = letter.example.split(' (')[0];
                        speakSpanish(word, `example-${idx}`);
                      }}
                    >
                      <div className="example-text">
                        <div className="example-word">{letter.example}</div>
                        <div className="example-pronunciation">{letter.examplePronunciation}</div>
                      </div>
                      <Volume2 size={18} />
                    </button>
                    <button
                      className="hide-alphabet-btn"
                      onClick={() => toggleAlphabet(idx)}
                    >
                      Hide
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      );
    }

    // Pronouns reference view
    if (progressView === 'pronouns') {
      const subjectPronouns = pronouns.filter(p => p.type === 'Subject');
      const objectPronouns = pronouns.filter(p => p.type === 'Object');
      const possessivePronouns = pronouns.filter(p => p.type === 'Possessive');

      return (
        <div className="progress-view">
          <div className="progress-subview-header">
            <button 
              className="back-to-progress-btn"
              onClick={() => setProgressView('main')}
            >
              ← Back
            </button>
            <h2 className="progress-subtitle">Spanish Pronouns</h2>
          </div>

          <p className="vocab-subtitle">Tap each pronoun to hear it, then reveal examples</p>

          {/* Subject Pronouns */}
          <div className="pronoun-section">
            <h3 className="pronoun-section-title">Subject Pronouns</h3>
            <div className="pronouns-grid">
              {subjectPronouns.map((pronoun, idx) => {
                const globalIdx = pronouns.findIndex(p => p === pronoun);
                return (
                  <div key={idx} className="pronoun-card">
                    <button
                      className="pronoun-header-btn"
                      onClick={() => speakSpanish(pronoun.spanish, `pronoun-${globalIdx}`)}
                    >
                      <div className="pronoun-spanish">{pronoun.spanish}</div>
                      <div className="pronoun-english">{pronoun.english}</div>
                      <Volume2 size={20} className="pronoun-icon" />
                    </button>

                    {!revealedPronouns[globalIdx] ? (
                      <button
                        className="reveal-pronoun-btn"
                        onClick={() => togglePronoun(globalIdx)}
                      >
                        👁️ Show example
                      </button>
                    ) : (
                      <div className="pronoun-details">
                        <div className="pronoun-pronunciation">
                          <strong>Sounds like:</strong> {pronoun.pronunciation}
                        </div>
                        <button
                          className="pronoun-example-btn"
                          onClick={() => speakSpanish(pronoun.example, `example-${globalIdx}`)}
                        >
                          <div className="pronoun-example-text">
                            <div className="pronoun-example-spanish">{pronoun.example}</div>
                            <div className="pronoun-example-english">{pronoun.exampleEnglish}</div>
                            <div className="pronoun-example-pronunciation">{pronoun.examplePronunciation}</div>
                          </div>
                          <Volume2 size={18} />
                        </button>
                        <button
                          className="hide-pronoun-btn"
                          onClick={() => togglePronoun(globalIdx)}
                        >
                          Hide
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Object Pronouns */}
          <div className="pronoun-section">
            <h3 className="pronoun-section-title">Object Pronouns</h3>
            <div className="pronouns-grid">
              {objectPronouns.map((pronoun, idx) => {
                const globalIdx = pronouns.findIndex(p => p === pronoun);
                return (
                  <div key={idx} className="pronoun-card">
                    <button
                      className="pronoun-header-btn"
                      onClick={() => speakSpanish(pronoun.spanish, `pronoun-${globalIdx}`)}
                    >
                      <div className="pronoun-spanish">{pronoun.spanish}</div>
                      <div className="pronoun-english">{pronoun.english}</div>
                      <Volume2 size={20} className="pronoun-icon" />
                    </button>

                    {!revealedPronouns[globalIdx] ? (
                      <button
                        className="reveal-pronoun-btn"
                        onClick={() => togglePronoun(globalIdx)}
                      >
                        👁️ Show example
                      </button>
                    ) : (
                      <div className="pronoun-details">
                        <div className="pronoun-pronunciation">
                          <strong>Sounds like:</strong> {pronoun.pronunciation}
                        </div>
                        <button
                          className="pronoun-example-btn"
                          onClick={() => speakSpanish(pronoun.example, `example-${globalIdx}`)}
                        >
                          <div className="pronoun-example-text">
                            <div className="pronoun-example-spanish">{pronoun.example}</div>
                            <div className="pronoun-example-english">{pronoun.exampleEnglish}</div>
                            <div className="pronoun-example-pronunciation">{pronoun.examplePronunciation}</div>
                          </div>
                          <Volume2 size={18} />
                        </button>
                        <button
                          className="hide-pronoun-btn"
                          onClick={() => togglePronoun(globalIdx)}
                        >
                          Hide
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Possessive Pronouns */}
          <div className="pronoun-section">
            <h3 className="pronoun-section-title">Possessive Pronouns</h3>
            <div className="pronouns-grid">
              {possessivePronouns.map((pronoun, idx) => {
                const globalIdx = pronouns.findIndex(p => p === pronoun);
                return (
                  <div key={idx} className="pronoun-card">
                    <button
                      className="pronoun-header-btn"
                      onClick={() => speakSpanish(pronoun.spanish, `pronoun-${globalIdx}`)}
                    >
                      <div className="pronoun-spanish">{pronoun.spanish}</div>
                      <div className="pronoun-english">{pronoun.english}</div>
                      <Volume2 size={20} className="pronoun-icon" />
                    </button>

                    {!revealedPronouns[globalIdx] ? (
                      <button
                        className="reveal-pronoun-btn"
                        onClick={() => togglePronoun(globalIdx)}
                      >
                        👁️ Show example
                      </button>
                    ) : (
                      <div className="pronoun-details">
                        <div className="pronoun-pronunciation">
                          <strong>Sounds like:</strong> {pronoun.pronunciation}
                        </div>
                        <button
                          className="pronoun-example-btn"
                          onClick={() => speakSpanish(pronoun.example, `example-${globalIdx}`)}
                        >
                          <div className="pronoun-example-text">
                            <div className="pronoun-example-spanish">{pronoun.example}</div>
                            <div className="pronoun-example-english">{pronoun.exampleEnglish}</div>
                            <div className="pronoun-example-pronunciation">{pronoun.examplePronunciation}</div>
                          </div>
                          <Volume2 size={18} />
                        </button>
                        <button
                          className="hide-pronoun-btn"
                          onClick={() => togglePronoun(globalIdx)}
                        >
                          Hide
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      );
    }

    // Numbers reference view
    if (progressView === 'numbers') {
      const basicNumbers = numbers.filter(n => n.category === 'basic');
      const tensNumbers = numbers.filter(n => n.category === 'tens');
      const largeNumbers = numbers.filter(n => n.category === 'large');

      return (
        <div className="progress-view">
          <div className="progress-subview-header">
            <button 
              className="back-to-progress-btn"
              onClick={() => setProgressView('main')}
            >
              ← Back
            </button>
            <h2 className="progress-subtitle">Spanish Numbers</h2>
          </div>

          <p className="vocab-subtitle">Tap each number to hear it, then reveal examples</p>

          {/* Basic Numbers 0-20 */}
          <div className="number-section">
            <h3 className="number-section-title">Basic Numbers (0-20)</h3>
            <div className="numbers-grid">
              {basicNumbers.map((num, idx) => {
                const globalIdx = numbers.findIndex(n => n === num);
                return (
                  <div key={idx} className="number-card">
                    <button
                      className="number-header-btn"
                      onClick={() => speakSpanish(num.spanish, `number-${globalIdx}`)}
                    >
                      <div className="number-digit">{num.number}</div>
                      <div className="number-spanish">{num.spanish}</div>
                      <Volume2 size={18} className="number-icon" />
                    </button>

                    {!revealedNumbers[globalIdx] ? (
                      <button
                        className="reveal-number-btn"
                        onClick={() => toggleNumber(globalIdx)}
                      >
                        👁️ Show example
                      </button>
                    ) : (
                      <div className="number-details">
                        <div className="number-pronunciation">
                          <strong>Pronunciation:</strong> {num.pronunciation}
                        </div>
                        <button
                          className="number-example-btn"
                          onClick={() => speakSpanish(num.example, `num-example-${globalIdx}`)}
                        >
                          <div className="number-example-text">
                            <div className="number-example-spanish">{num.example}</div>
                            <div className="number-example-english">{num.exampleEnglish}</div>
                          </div>
                          <Volume2 size={16} />
                        </button>
                        <button
                          className="hide-number-btn"
                          onClick={() => toggleNumber(globalIdx)}
                        >
                          Hide
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Tens 30-90 */}
          <div className="number-section">
            <h3 className="number-section-title">Tens (30-90)</h3>
            <div className="numbers-grid">
              {tensNumbers.map((num, idx) => {
                const globalIdx = numbers.findIndex(n => n === num);
                return (
                  <div key={idx} className="number-card">
                    <button
                      className="number-header-btn"
                      onClick={() => speakSpanish(num.spanish, `number-${globalIdx}`)}
                    >
                      <div className="number-digit">{num.number}</div>
                      <div className="number-spanish">{num.spanish}</div>
                      <Volume2 size={18} className="number-icon" />
                    </button>

                    {!revealedNumbers[globalIdx] ? (
                      <button
                        className="reveal-number-btn"
                        onClick={() => toggleNumber(globalIdx)}
                      >
                        👁️ Show example
                      </button>
                    ) : (
                      <div className="number-details">
                        <div className="number-pronunciation">
                          <strong>Pronunciation:</strong> {num.pronunciation}
                        </div>
                        <button
                          className="number-example-btn"
                          onClick={() => speakSpanish(num.example, `num-example-${globalIdx}`)}
                        >
                          <div className="number-example-text">
                            <div className="number-example-spanish">{num.example}</div>
                            <div className="number-example-english">{num.exampleEnglish}</div>
                          </div>
                          <Volume2 size={16} />
                        </button>
                        <button
                          className="hide-number-btn"
                          onClick={() => toggleNumber(globalIdx)}
                        >
                          Hide
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Large Numbers */}
          <div className="number-section">
            <h3 className="number-section-title">Large Numbers (100+)</h3>
            <div className="numbers-grid-large">
              {largeNumbers.map((num, idx) => {
                const globalIdx = numbers.findIndex(n => n === num);
                return (
                  <div key={idx} className="number-card">
                    <button
                      className="number-header-btn"
                      onClick={() => speakSpanish(num.spanish, `number-${globalIdx}`)}
                    >
                      <div className="number-digit-large">{num.number}</div>
                      <div className="number-spanish">{num.spanish}</div>
                      <Volume2 size={18} className="number-icon" />
                    </button>

                    {!revealedNumbers[globalIdx] ? (
                      <button
                        className="reveal-number-btn"
                        onClick={() => toggleNumber(globalIdx)}
                      >
                        👁️ Show example
                      </button>
                    ) : (
                      <div className="number-details">
                        <div className="number-pronunciation">
                          <strong>Pronunciation:</strong> {num.pronunciation}
                        </div>
                        <button
                          className="number-example-btn"
                          onClick={() => speakSpanish(num.example, `num-example-${globalIdx}`)}
                        >
                          <div className="number-example-text">
                            <div className="number-example-spanish">{num.example}</div>
                            <div className="number-example-english">{num.exampleEnglish}</div>
                          </div>
                          <Volume2 size={16} />
                        </button>
                        <button
                          className="hide-number-btn"
                          onClick={() => toggleNumber(globalIdx)}
                        >
                          Hide
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      );
    }

    // Verbs reference view
    if (progressView === 'verbs') {
      const arVerbs = verbs.filter(v => v.type === 'AR');
      const erVerbs = verbs.filter(v => v.type === 'ER');
      const irVerbs = verbs.filter(v => v.type === 'IR');

      return (
        <div className="progress-view">
          <div className="progress-subview-header">
            <button 
              className="back-to-progress-btn"
              onClick={() => setProgressView('main')}
            >
              ← Back
            </button>
            <h2 className="progress-subtitle">Spanish Verbs</h2>
          </div>

          <p className="vocab-subtitle">Tap each verb to hear it, then reveal conjugations</p>

          {/* AR Verbs */}
          <div className="verb-section">
            <h3 className="verb-section-title">-AR Verbs</h3>
            <div className="verbs-grid">
              {arVerbs.map((verb, idx) => {
                const globalIdx = verbs.findIndex(v => v === verb);
                return (
                  <div key={idx} className="verb-card">
                    <button
                      className="verb-header-btn"
                      onClick={() => speakSpanish(verb.infinitive, `verb-${globalIdx}`)}
                    >
                      <div className="verb-infinitive">{verb.infinitive}</div>
                      <div className="verb-english">{verb.english}</div>
                      <Volume2 size={18} className="verb-icon" />
                    </button>

                    {!revealedVerbs[globalIdx] ? (
                      <button
                        className="reveal-verb-btn"
                        onClick={() => toggleVerb(globalIdx)}
                      >
                        👁️ Show conjugations
                      </button>
                    ) : (
                      <div className="verb-details">
                        <div className="verb-pronunciation">
                          <strong>Pronunciation:</strong> {verb.pronunciation}
                        </div>
                        
                        <div className="conjugation-table">
                          <div className="conjugation-row">
                            <span className="pronoun-label">Yo</span>
                            <button 
                              className="conjugation-btn"
                              onClick={() => speakSpanish(verb.conjugations.yo, `conj-yo-${globalIdx}`)}
                            >
                              {verb.conjugations.yo}
                              <Volume2 size={14} />
                            </button>
                          </div>
                          <div className="conjugation-row">
                            <span className="pronoun-label">Tú</span>
                            <button 
                              className="conjugation-btn"
                              onClick={() => speakSpanish(verb.conjugations.tu, `conj-tu-${globalIdx}`)}
                            >
                              {verb.conjugations.tu}
                              <Volume2 size={14} />
                            </button>
                          </div>
                          <div className="conjugation-row">
                            <span className="pronoun-label">Él/Ella</span>
                            <button 
                              className="conjugation-btn"
                              onClick={() => speakSpanish(verb.conjugations.el, `conj-el-${globalIdx}`)}
                            >
                              {verb.conjugations.el}
                              <Volume2 size={14} />
                            </button>
                          </div>
                          <div className="conjugation-row">
                            <span className="pronoun-label">Nosotros</span>
                            <button 
                              className="conjugation-btn"
                              onClick={() => speakSpanish(verb.conjugations.nosotros, `conj-nos-${globalIdx}`)}
                            >
                              {verb.conjugations.nosotros}
                              <Volume2 size={14} />
                            </button>
                          </div>
                          <div className="conjugation-row">
                            <span className="pronoun-label">Vosotros</span>
                            <button 
                              className="conjugation-btn"
                              onClick={() => speakSpanish(verb.conjugations.vosotros, `conj-vos-${globalIdx}`)}
                            >
                              {verb.conjugations.vosotros}
                              <Volume2 size={14} />
                            </button>
                          </div>
                          <div className="conjugation-row">
                            <span className="pronoun-label">Ellos/Ellas</span>
                            <button 
                              className="conjugation-btn"
                              onClick={() => speakSpanish(verb.conjugations.ellos, `conj-ellos-${globalIdx}`)}
                            >
                              {verb.conjugations.ellos}
                              <Volume2 size={14} />
                            </button>
                          </div>
                        </div>

                        <button
                          className="verb-example-btn"
                          onClick={() => speakSpanish(verb.example, `verb-ex-${globalIdx}`)}
                        >
                          <div className="verb-example-text">
                            <div className="verb-example-spanish">{verb.example}</div>
                            <div className="verb-example-english">{verb.exampleEnglish}</div>
                          </div>
                          <Volume2 size={16} />
                        </button>

                        <button
                          className="hide-verb-btn"
                          onClick={() => toggleVerb(globalIdx)}
                        >
                          Hide conjugations
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* ER Verbs */}
          <div className="verb-section">
            <h3 className="verb-section-title">-ER Verbs</h3>
            <div className="verbs-grid">
              {erVerbs.map((verb, idx) => {
                const globalIdx = verbs.findIndex(v => v === verb);
                return (
                  <div key={idx} className="verb-card">
                    <button
                      className="verb-header-btn"
                      onClick={() => speakSpanish(verb.infinitive, `verb-${globalIdx}`)}
                    >
                      <div className="verb-infinitive">{verb.infinitive}</div>
                      <div className="verb-english">{verb.english}</div>
                      <Volume2 size={18} className="verb-icon" />
                    </button>

                    {!revealedVerbs[globalIdx] ? (
                      <button
                        className="reveal-verb-btn"
                        onClick={() => toggleVerb(globalIdx)}
                      >
                        👁️ Show conjugations
                      </button>
                    ) : (
                      <div className="verb-details">
                        <div className="verb-pronunciation">
                          <strong>Pronunciation:</strong> {verb.pronunciation}
                        </div>
                        
                        <div className="conjugation-table">
                          <div className="conjugation-row">
                            <span className="pronoun-label">Yo</span>
                            <button 
                              className="conjugation-btn"
                              onClick={() => speakSpanish(verb.conjugations.yo, `conj-yo-${globalIdx}`)}
                            >
                              {verb.conjugations.yo}
                              <Volume2 size={14} />
                            </button>
                          </div>
                          <div className="conjugation-row">
                            <span className="pronoun-label">Tú</span>
                            <button 
                              className="conjugation-btn"
                              onClick={() => speakSpanish(verb.conjugations.tu, `conj-tu-${globalIdx}`)}
                            >
                              {verb.conjugations.tu}
                              <Volume2 size={14} />
                            </button>
                          </div>
                          <div className="conjugation-row">
                            <span className="pronoun-label">Él/Ella</span>
                            <button 
                              className="conjugation-btn"
                              onClick={() => speakSpanish(verb.conjugations.el, `conj-el-${globalIdx}`)}
                            >
                              {verb.conjugations.el}
                              <Volume2 size={14} />
                            </button>
                          </div>
                          <div className="conjugation-row">
                            <span className="pronoun-label">Nosotros</span>
                            <button 
                              className="conjugation-btn"
                              onClick={() => speakSpanish(verb.conjugations.nosotros, `conj-nos-${globalIdx}`)}
                            >
                              {verb.conjugations.nosotros}
                              <Volume2 size={14} />
                            </button>
                          </div>
                          <div className="conjugation-row">
                            <span className="pronoun-label">Vosotros</span>
                            <button 
                              className="conjugation-btn"
                              onClick={() => speakSpanish(verb.conjugations.vosotros, `conj-vos-${globalIdx}`)}
                            >
                              {verb.conjugations.vosotros}
                              <Volume2 size={14} />
                            </button>
                          </div>
                          <div className="conjugation-row">
                            <span className="pronoun-label">Ellos/Ellas</span>
                            <button 
                              className="conjugation-btn"
                              onClick={() => speakSpanish(verb.conjugations.ellos, `conj-ellos-${globalIdx}`)}
                            >
                              {verb.conjugations.ellos}
                              <Volume2 size={14} />
                            </button>
                          </div>
                        </div>

                        <button
                          className="verb-example-btn"
                          onClick={() => speakSpanish(verb.example, `verb-ex-${globalIdx}`)}
                        >
                          <div className="verb-example-text">
                            <div className="verb-example-spanish">{verb.example}</div>
                            <div className="verb-example-english">{verb.exampleEnglish}</div>
                          </div>
                          <Volume2 size={16} />
                        </button>

                        <button
                          className="hide-verb-btn"
                          onClick={() => toggleVerb(globalIdx)}
                        >
                          Hide conjugations
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* IR Verbs */}
          <div className="verb-section">
            <h3 className="verb-section-title">-IR Verbs</h3>
            <div className="verbs-grid">
              {irVerbs.map((verb, idx) => {
                const globalIdx = verbs.findIndex(v => v === verb);
                return (
                  <div key={idx} className="verb-card">
                    <button
                      className="verb-header-btn"
                      onClick={() => speakSpanish(verb.infinitive, `verb-${globalIdx}`)}
                    >
                      <div className="verb-infinitive">{verb.infinitive}</div>
                      <div className="verb-english">{verb.english}</div>
                      <Volume2 size={18} className="verb-icon" />
                    </button>

                    {!revealedVerbs[globalIdx] ? (
                      <button
                        className="reveal-verb-btn"
                        onClick={() => toggleVerb(globalIdx)}
                      >
                        👁️ Show conjugations
                      </button>
                    ) : (
                      <div className="verb-details">
                        <div className="verb-pronunciation">
                          <strong>Pronunciation:</strong> {verb.pronunciation}
                        </div>
                        
                        <div className="conjugation-table">
                          <div className="conjugation-row">
                            <span className="pronoun-label">Yo</span>
                            <button 
                              className="conjugation-btn"
                              onClick={() => speakSpanish(verb.conjugations.yo, `conj-yo-${globalIdx}`)}
                            >
                              {verb.conjugations.yo}
                              <Volume2 size={14} />
                            </button>
                          </div>
                          <div className="conjugation-row">
                            <span className="pronoun-label">Tú</span>
                            <button 
                              className="conjugation-btn"
                              onClick={() => speakSpanish(verb.conjugations.tu, `conj-tu-${globalIdx}`)}
                            >
                              {verb.conjugations.tu}
                              <Volume2 size={14} />
                            </button>
                          </div>
                          <div className="conjugation-row">
                            <span className="pronoun-label">Él/Ella</span>
                            <button 
                              className="conjugation-btn"
                              onClick={() => speakSpanish(verb.conjugations.el, `conj-el-${globalIdx}`)}
                            >
                              {verb.conjugations.el}
                              <Volume2 size={14} />
                            </button>
                          </div>
                          <div className="conjugation-row">
                            <span className="pronoun-label">Nosotros</span>
                            <button 
                              className="conjugation-btn"
                              onClick={() => speakSpanish(verb.conjugations.nosotros, `conj-nos-${globalIdx}`)}
                            >
                              {verb.conjugations.nosotros}
                              <Volume2 size={14} />
                            </button>
                          </div>
                          <div className="conjugation-row">
                            <span className="pronoun-label">Vosotros</span>
                            <button 
                              className="conjugation-btn"
                              onClick={() => speakSpanish(verb.conjugations.vosotros, `conj-vos-${globalIdx}`)}
                            >
                              {verb.conjugations.vosotros}
                              <Volume2 size={14} />
                            </button>
                          </div>
                          <div className="conjugation-row">
                            <span className="pronoun-label">Ellos/Ellas</span>
                            <button 
                              className="conjugation-btn"
                              onClick={() => speakSpanish(verb.conjugations.ellos, `conj-ellos-${globalIdx}`)}
                            >
                              {verb.conjugations.ellos}
                              <Volume2 size={14} />
                            </button>
                          </div>
                        </div>

                        <button
                          className="verb-example-btn"
                          onClick={() => speakSpanish(verb.example, `verb-ex-${globalIdx}`)}
                        >
                          <div className="verb-example-text">
                            <div className="verb-example-spanish">{verb.example}</div>
                            <div className="verb-example-english">{verb.exampleEnglish}</div>
                          </div>
                          <Volume2 size={16} />
                        </button>

                        <button
                          className="hide-verb-btn"
                          onClick={() => toggleVerb(globalIdx)}
                        >
                          Hide conjugations
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      );
    }

    // Time vocabulary reference view (Days, Months, Seasons, Questions)
    if (progressView === 'time') {
      return (
        <div className="progress-view">
          <div className="progress-subview-header">
            <button 
              className="back-to-progress-btn"
              onClick={() => setProgressView('main')}
            >
              ← Back
            </button>
            <h2 className="progress-subtitle">Days, Months & Seasons</h2>
          </div>

          <p className="vocab-subtitle">Tap any word to hear pronunciation</p>

          {/* Days of the Week */}
          <div className="time-section">
            <h3 className="time-section-title">Days of the Week</h3>
            <div className="time-grid">
              {timeVocabulary.days.map((day, idx) => (
                <button
                  key={idx}
                  className="time-card day-card"
                  onClick={() => speakSpanish(day.spanish, `day-${idx}`)}
                >
                  <div className="time-spanish">{day.spanish}</div>
                  <div className="time-english">{day.english}</div>
                  <div className="time-pronunciation">{day.pronunciation}</div>
                  <Volume2 size={16} className="time-icon" />
                </button>
              ))}
            </div>
          </div>

          {/* Months */}
          <div className="time-section">
            <h3 className="time-section-title">Months of the Year</h3>
            <div className="time-grid-months">
              {timeVocabulary.months.map((month, idx) => (
                <button
                  key={idx}
                  className="time-card month-card"
                  onClick={() => speakSpanish(month.spanish, `month-${idx}`)}
                >
                  <div className="time-spanish">{month.spanish}</div>
                  <div className="time-english">{month.english}</div>
                  <div className="time-pronunciation">{month.pronunciation}</div>
                  <Volume2 size={16} className="time-icon" />
                </button>
              ))}
            </div>
          </div>

          {/* Seasons */}
          <div className="time-section">
            <h3 className="time-section-title">Seasons</h3>
            <div className="time-grid-seasons">
              {timeVocabulary.seasons.map((season, idx) => (
                <div key={idx} className="season-card">
                  <button
                    className="season-header-btn"
                    onClick={() => speakSpanish(season.spanish, `season-${idx}`)}
                  >
                    <div className="season-spanish">{season.spanish}</div>
                    <div className="season-english">{season.english}</div>
                    <Volume2 size={18} className="season-icon" />
                  </button>
                  <button
                    className="season-example-btn"
                    onClick={() => speakSpanish(season.example, `season-ex-${idx}`)}
                  >
                    <div className="season-example-text">
                      <div className="season-example-spanish">{season.example}</div>
                      <div className="season-example-english">{season.exampleEnglish}</div>
                    </div>
                    <Volume2 size={14} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Common Questions about Dates & Time */}
          <div className="time-section">
            <h3 className="time-section-title">Common Date & Time Questions</h3>
            <div className="questions-list">
              {timeVocabulary.questions.map((q, idx) => (
                <div key={idx} className="question-card">
                  <button
                    className="question-btn"
                    onClick={() => speakSpanish(q.spanish, `question-${idx}`)}
                  >
                    <div className="question-text">
                      <div className="question-spanish">{q.spanish}</div>
                      <div className="question-english">{q.english}</div>
                      <div className="question-pronunciation">{q.pronunciation}</div>
                    </div>
                    <Volume2 size={18} className="question-icon" />
                  </button>

                  {!revealedTime[idx] ? (
                    <button
                      className="reveal-answer-btn-time"
                      onClick={() => toggleTime(idx)}
                    >
                      👁️ Show answer
                    </button>
                  ) : (
                    <div className="answer-revealed">
                      <button
                        className="answer-btn"
                        onClick={() => speakSpanish(q.answer, `answer-${idx}`)}
                      >
                        <div className="answer-text">
                          <div className="answer-spanish">{q.answer}</div>
                          <div className="answer-english">{q.answerEnglish}</div>
                          <div className="answer-pronunciation">{q.answerPronunciation}</div>
                        </div>
                        <Volume2 size={16} />
                      </button>
                      <button
                        className="hide-answer-btn"
                        onClick={() => toggleTime(idx)}
                      >
                        Hide answer
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }

    // Food & Drinks vocabulary reference view
    if (progressView === 'food') {
      return (
        <div className="progress-view">
          <div className="progress-subview-header">
            <button 
              className="back-to-progress-btn"
              onClick={() => setProgressView('main')}
            >
              ← Back
            </button>
            <h2 className="progress-subtitle">Food & Drinks</h2>
          </div>

          <p className="vocab-subtitle">Tap any item to hear pronunciation</p>

          {/* Drinks */}
          <div className="food-section">
            <h3 className="food-section-title">Drinks (Bebidas)</h3>
            <div className="food-grid">
              {foodVocabulary.drinks.map((item, idx) => (
                <button
                  key={idx}
                  className="food-card drink-card"
                  onClick={() => speakSpanish(item.spanish, `drink-${idx}`)}
                >
                  <div className="food-spanish">{item.spanish}</div>
                  <div className="food-english">{item.english}</div>
                  <div className="food-pronunciation">{item.pronunciation}</div>
                  <Volume2 size={16} className="food-icon" />
                </button>
              ))}
            </div>
          </div>

          {/* Meals */}
          <div className="food-section">
            <h3 className="food-section-title">Meals (Comidas)</h3>
            <div className="food-grid-meals">
              {foodVocabulary.meals.map((item, idx) => (
                <button
                  key={idx}
                  className="food-card meal-card"
                  onClick={() => speakSpanish(item.spanish, `meal-${idx}`)}
                >
                  <div className="food-spanish">{item.spanish}</div>
                  <div className="food-english">{item.english}</div>
                  <div className="food-pronunciation">{item.pronunciation}</div>
                  <Volume2 size={16} className="food-icon" />
                </button>
              ))}
            </div>
          </div>

          {/* Foods */}
          <div className="food-section">
            <h3 className="food-section-title">Foods (Alimentos)</h3>
            <div className="food-grid">
              {foodVocabulary.foods.map((item, idx) => (
                <button
                  key={idx}
                  className="food-card food-item-card"
                  onClick={() => speakSpanish(item.spanish, `food-${idx}`)}
                >
                  <div className="food-spanish">{item.spanish}</div>
                  <div className="food-english">{item.english}</div>
                  <div className="food-pronunciation">{item.pronunciation}</div>
                  <Volume2 size={16} className="food-icon" />
                </button>
              ))}
            </div>
          </div>

          {/* Ordering Phrases */}
          <div className="food-section">
            <h3 className="food-section-title">Ordering at Restaurants</h3>
            <div className="ordering-list">
              {foodVocabulary.orderingPhrases.map((phrase, idx) => (
                <div key={idx} className="ordering-card">
                  <button
                    className="ordering-question-btn"
                    onClick={() => speakSpanish(phrase.spanish, `order-q-${idx}`)}
                  >
                    <div className="ordering-text">
                      <div className="ordering-spanish">{phrase.spanish}</div>
                      <div className="ordering-english">{phrase.english}</div>
                      <div className="ordering-pronunciation">{phrase.pronunciation}</div>
                    </div>
                    <Volume2 size={18} className="ordering-icon" />
                  </button>

                  {!revealedFood[idx] ? (
                    <button
                      className="reveal-ordering-btn"
                      onClick={() => toggleFood(idx)}
                    >
                      👁️ Show answer
                    </button>
                  ) : (
                    <div className="ordering-answer-revealed">
                      <button
                        className="ordering-answer-btn"
                        onClick={() => speakSpanish(phrase.answer, `order-a-${idx}`)}
                      >
                        <div className="ordering-answer-text">
                          <div className="ordering-answer-spanish">{phrase.answer}</div>
                          <div className="ordering-answer-english">{phrase.answerEnglish}</div>
                          <div className="ordering-answer-pronunciation">{phrase.answerPronunciation}</div>
                        </div>
                        <Volume2 size={16} />
                      </button>
                      <button
                        className="hide-ordering-btn"
                        onClick={() => toggleFood(idx)}
                      >
                        Hide answer
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }

    // Family & Relationships vocabulary reference view
    if (progressView === 'family') {
      return (
        <div className="progress-view">
          <div className="progress-subview-header">
            <button 
              className="back-to-progress-btn"
              onClick={() => setProgressView('main')}
            >
              ← Back
            </button>
            <h2 className="progress-subtitle">Family & Relationships</h2>
          </div>

          <p className="vocab-subtitle">Tap any family member to hear pronunciation</p>

          {/* Immediate Family */}
          <div className="family-section">
            <h3 className="family-section-title">Immediate Family (Familia Inmediata)</h3>
            <div className="family-grid">
              {familyVocabulary.immediateFamily.map((member, idx) => (
                <div key={idx} className="family-member-card">
                  <button
                    className="family-main-btn"
                    onClick={() => speakSpanish(member.spanish, `immediate-${idx}`)}
                  >
                    <div className="family-spanish">{member.spanish}</div>
                    <div className="family-english">{member.english}</div>
                    <div className="family-pronunciation">{member.pronunciation}</div>
                    <Volume2 size={16} className="family-icon" />
                  </button>
                  {member.alternate && (
                    <button
                      className="family-alternate-btn"
                      onClick={() => speakSpanish(member.alternate.split(' (')[0], `alt-${idx}`)}
                    >
                      <span>Also: {member.alternate}</span>
                      <Volume2 size={14} />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Extended Family */}
          <div className="family-section">
            <h3 className="family-section-title">Extended Family (Familia Extendida)</h3>
            <div className="family-grid">
              {familyVocabulary.extendedFamily.map((member, idx) => (
                <button
                  key={idx}
                  className="family-card extended-card"
                  onClick={() => speakSpanish(member.spanish, `extended-${idx}`)}
                >
                  <div className="family-spanish">{member.spanish}</div>
                  <div className="family-english">{member.english}</div>
                  <div className="family-pronunciation">{member.pronunciation}</div>
                  <Volume2 size={16} className="family-icon" />
                </button>
              ))}
            </div>
          </div>

          {/* Relationships */}
          <div className="family-section">
            <h3 className="family-section-title">Relationships (Relaciones)</h3>
            <div className="family-grid">
              {familyVocabulary.relationships.map((rel, idx) => (
                <button
                  key={idx}
                  className="family-card relationship-card"
                  onClick={() => speakSpanish(rel.spanish, `relationship-${idx}`)}
                >
                  <div className="family-spanish">{rel.spanish}</div>
                  <div className="family-english">{rel.english}</div>
                  <div className="family-pronunciation">{rel.pronunciation}</div>
                  <Volume2 size={16} className="family-icon" />
                </button>
              ))}
            </div>
          </div>

          {/* Common Family Phrases */}
          <div className="family-section">
            <h3 className="family-section-title">Common Family Phrases</h3>
            <div className="family-phrases-list">
              {familyVocabulary.phrases.map((phrase, idx) => (
                <div key={idx} className="family-phrase-card">
                  <button
                    className="family-phrase-btn"
                    onClick={() => speakSpanish(phrase.spanish, `phrase-q-${idx}`)}
                  >
                    <div className="family-phrase-text">
                      <div className="family-phrase-spanish">{phrase.spanish}</div>
                      <div className="family-phrase-english">{phrase.english}</div>
                      <div className="family-phrase-pronunciation">{phrase.pronunciation}</div>
                    </div>
                    <Volume2 size={18} className="family-phrase-icon" />
                  </button>

                  {!revealedFamily[idx] ? (
                    <button
                      className="reveal-family-btn"
                      onClick={() => toggleFamily(idx)}
                    >
                      👁️ Show answer
                    </button>
                  ) : (
                    <div className="family-answer-revealed">
                      <button
                        className="family-answer-btn"
                        onClick={() => speakSpanish(phrase.answer, `phrase-a-${idx}`)}
                      >
                        <div className="family-answer-text">
                          <div className="family-answer-spanish">{phrase.answer}</div>
                          <div className="family-answer-english">{phrase.answerEnglish}</div>
                          <div className="family-answer-pronunciation">{phrase.answerPronunciation}</div>
                        </div>
                        <Volume2 size={16} />
                      </button>
                      <button
                        className="hide-family-btn"
                        onClick={() => toggleFamily(idx)}
                      >
                        Hide answer
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }

    // Body Parts & Health vocabulary reference view
    if (progressView === 'body') {
      return (
        <div className="progress-view">
          <div className="progress-subview-header">
            <button 
              className="back-to-progress-btn"
              onClick={() => setProgressView('main')}
            >
              ← Back
            </button>
            <h2 className="progress-subtitle">Body Parts & Health</h2>
          </div>

          <p className="vocab-subtitle">Tap any body part to hear pronunciation</p>

          {/* Head & Face */}
          <div className="body-section">
            <h3 className="body-section-title">Head & Face (Cabeza y Cara)</h3>
            <div className="body-grid">
              {bodyVocabulary.head.map((part, idx) => (
                <button
                  key={idx}
                  className="body-card head-card"
                  onClick={() => speakSpanish(part.spanish, `head-${idx}`)}
                >
                  <div className="body-spanish">{part.spanish}</div>
                  <div className="body-english">{part.english}</div>
                  <div className="body-pronunciation">{part.pronunciation}</div>
                  <Volume2 size={16} className="body-icon" />
                </button>
              ))}
            </div>
          </div>

          {/* Torso */}
          <div className="body-section">
            <h3 className="body-section-title">Torso (Torso)</h3>
            <div className="body-grid">
              {bodyVocabulary.torso.map((part, idx) => (
                <button
                  key={idx}
                  className="body-card torso-card"
                  onClick={() => speakSpanish(part.spanish, `torso-${idx}`)}
                >
                  <div className="body-spanish">{part.spanish}</div>
                  <div className="body-english">{part.english}</div>
                  <div className="body-pronunciation">{part.pronunciation}</div>
                  <Volume2 size={16} className="body-icon" />
                </button>
              ))}
            </div>
          </div>

          {/* Limbs */}
          <div className="body-section">
            <h3 className="body-section-title">Arms & Legs (Brazos y Piernas)</h3>
            <div className="body-grid">
              {bodyVocabulary.limbs.map((part, idx) => (
                <button
                  key={idx}
                  className="body-card limb-card"
                  onClick={() => speakSpanish(part.spanish, `limb-${idx}`)}
                >
                  <div className="body-spanish">{part.spanish}</div>
                  <div className="body-english">{part.english}</div>
                  <div className="body-pronunciation">{part.pronunciation}</div>
                  <Volume2 size={16} className="body-icon" />
                </button>
              ))}
            </div>
          </div>

          {/* Health Phrases */}
          <div className="body-section">
            <h3 className="body-section-title">Health & Pain Phrases</h3>
            <div className="health-phrases-list">
              {bodyVocabulary.healthPhrases.map((phrase, idx) => (
                <div key={idx} className="health-phrase-card">
                  <button
                    className="health-phrase-btn"
                    onClick={() => speakSpanish(phrase.spanish, `health-q-${idx}`)}
                  >
                    <div className="health-phrase-text">
                      <div className="health-phrase-spanish">{phrase.spanish}</div>
                      <div className="health-phrase-english">{phrase.english}</div>
                      <div className="health-phrase-pronunciation">{phrase.pronunciation}</div>
                    </div>
                    <Volume2 size={18} className="health-phrase-icon" />
                  </button>

                  {!revealedBody[idx] ? (
                    <button
                      className="reveal-health-btn"
                      onClick={() => toggleBody(idx)}
                    >
                      👁️ Show answer
                    </button>
                  ) : (
                    <div className="health-answer-revealed">
                      <button
                        className="health-answer-btn"
                        onClick={() => speakSpanish(phrase.answer, `health-a-${idx}`)}
                      >
                        <div className="health-answer-text">
                          <div className="health-answer-spanish">{phrase.answer}</div>
                          <div className="health-answer-english">{phrase.answerEnglish}</div>
                          <div className="health-answer-pronunciation">{phrase.answerPronunciation}</div>
                        </div>
                        <Volume2 size={16} />
                      </button>
                      <button
                        className="hide-health-btn"
                        onClick={() => toggleBody(idx)}
                      >
                        Hide answer
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }

    // Colors vocabulary reference view
    if (progressView === 'colors') {
      return (
        <div className="progress-view">
          <div className="progress-subview-header">
            <button 
              className="back-to-progress-btn"
              onClick={() => setProgressView('main')}
            >
              ← Back
            </button>
            <h2 className="progress-subtitle">Colors (Colores)</h2>
          </div>

          <p className="vocab-subtitle">Tap any color to hear pronunciation and see an example</p>

          {/* Basic Colors with Visual Swatches */}
          <div className="colors-section">
            <h3 className="colors-section-title">Basic Colors</h3>
            <div className="colors-grid">
              {colorsVocabulary.basicColors.map((color, idx) => (
                <div key={idx} className="color-card-wrapper">
                  <button
                    className="color-swatch-btn"
                    style={{ backgroundColor: color.hex }}
                    onClick={() => speakSpanish(color.spanish, `color-${idx}`)}
                  >
                    <Volume2 size={18} className="color-swatch-icon" />
                  </button>
                  <div className="color-info">
                    <div className="color-name-spanish">{color.spanish}</div>
                    <div className="color-name-english">{color.english}</div>
                    <div className="color-pronunciation">{color.pronunciation}</div>
                  </div>
                  {!revealedColors[idx] ? (
                    <button
                      className="reveal-color-example-btn"
                      onClick={() => toggleColors(idx)}
                    >
                      👁️ Show example
                    </button>
                  ) : (
                    <div className="color-example-revealed">
                      <button
                        className="color-example-btn"
                        onClick={() => speakSpanish(color.example, `color-ex-${idx}`)}
                      >
                        <div className="color-example-text">
                          <div className="color-example-spanish">{color.example}</div>
                          <div className="color-example-english">{color.exampleEnglish}</div>
                        </div>
                        <Volume2 size={14} />
                      </button>
                      <button
                        className="hide-color-example-btn"
                        onClick={() => toggleColors(idx)}
                      >
                        Hide
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Shades */}
          <div className="colors-section">
            <h3 className="colors-section-title">Shades (Tonos)</h3>
            <div className="shades-grid">
              {colorsVocabulary.shades.map((shade, idx) => (
                <button
                  key={idx}
                  className="shade-card"
                  onClick={() => speakSpanish(`${shade.example}`, `shade-${idx}`)}
                >
                  <div className="shade-spanish">{shade.spanish}</div>
                  <div className="shade-english">{shade.english}</div>
                  <div className="shade-example">{shade.example}</div>
                  <Volume2 size={16} className="shade-icon" />
                </button>
              ))}
            </div>
          </div>

          {/* Color Phrases */}
          <div className="colors-section">
            <h3 className="colors-section-title">Common Color Phrases</h3>
            <div className="color-phrases-list">
              {colorsVocabulary.phrases.map((phrase, idx) => {
                const phraseIdx = colorsVocabulary.basicColors.length + idx;
                return (
                  <div key={idx} className="color-phrase-card">
                    <button
                      className="color-phrase-btn"
                      onClick={() => speakSpanish(phrase.spanish, `color-phrase-q-${idx}`)}
                    >
                      <div className="color-phrase-text">
                        <div className="color-phrase-spanish">{phrase.spanish}</div>
                        <div className="color-phrase-english">{phrase.english}</div>
                        <div className="color-phrase-pronunciation">{phrase.pronunciation}</div>
                      </div>
                      <Volume2 size={18} className="color-phrase-icon" />
                    </button>

                    {!revealedColors[phraseIdx] ? (
                      <button
                        className="reveal-color-phrase-btn"
                        onClick={() => toggleColors(phraseIdx)}
                      >
                        👁️ Show answer
                      </button>
                    ) : (
                      <div className="color-phrase-answer-revealed">
                        <button
                          className="color-phrase-answer-btn"
                          onClick={() => speakSpanish(phrase.answer, `color-phrase-a-${idx}`)}
                        >
                          <div className="color-phrase-answer-text">
                            <div className="color-phrase-answer-spanish">{phrase.answer}</div>
                            <div className="color-phrase-answer-english">{phrase.answerEnglish}</div>
                            <div className="color-phrase-answer-pronunciation">{phrase.answerPronunciation}</div>
                          </div>
                          <Volume2 size={16} />
                        </button>
                        <button
                          className="hide-color-phrase-btn"
                          onClick={() => toggleColors(phraseIdx)}
                        >
                          Hide answer
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      );
    }
  };

  return (
    <div className="app">
      <header className="header">
        <h1 className="title">
          <span className="title-kebab">Kebab</span><span className="title-lingui">Lingui</span>
        </h1>
        <p className="subtitle">🌯 Learn Spanish, One Bite at a Time</p>
        <div className="tyrone-header-wrapper">
          <img src="data:image/png;base64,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" className="tyrone-mascot" alt="Tyrone the Duck" />
          <div className="tyrone-bubble">
            {activeTab === 'phrases' && "PRACTICE OR I EAT U 🔥🔥🔥"}
            {activeTab === 'conversation' && "HABLA ESPAÑOL NOW!! 🔥"}
            {activeTab === 'progress' && "COLLECT EM ALL! 💪"}
            {activeTab === 'achievements' && "THESE GAINS ARE YOURS! ⚡"}
          </div>
        </div>
      </header>

      <nav className="tabs">
        <button
          className={`tab ${activeTab === 'phrases' ? 'active' : ''}`}
          onClick={() => setActiveTab('phrases')}
        >
          <BookOpen size={22} />
          <span>Practice</span>
        </button>
        <button
          className={`tab ${activeTab === 'conversation' ? 'active' : ''}`}
          onClick={() => setActiveTab('conversation')}
        >
          <MessageCircle size={22} />
          <span>Converse</span>
        </button>
        <button
          className={`tab ${activeTab === 'progress' ? 'active' : ''}`}
          onClick={() => setActiveTab('progress')}
        >
          <Trophy size={22} />
          <span>Collection</span>
        </button>
        <button
          className={`tab ${activeTab === 'achievements' ? 'active' : ''}`}
          onClick={() => setActiveTab('achievements')}
        >
          <Award size={22} />
          <span>Achievements</span>
        </button>
      </nav>

      <main className="content">
        {activeTab === 'phrases' && renderPhrases()}
        {activeTab === 'conversation' && renderConversation()}
        {activeTab === 'progress' && renderProgress()}
        {activeTab === 'achievements' && renderAchievements()}
      </main>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Righteous&family=Nunito:wght@400;600;700;800&display=swap');

        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
          -webkit-tap-highlight-color: transparent;
        }

        .app {
          min-height: 100vh;
          background: linear-gradient(160deg, #1a1a2e 0%, #1a3a6e 35%, #0f4fa8 65%, #1565c0 100%);
          font-family: 'Nunito', sans-serif;
          padding-bottom: 20px;
        }

        .header {
          background: linear-gradient(135deg, #1a1a2e 0%, #1e2d5e 100%);
          padding: 22px 20px 18px;
          text-align: center;
          box-shadow: 0 4px 24px rgba(0, 0, 0, 0.4);
          position: relative;
          overflow: hidden;
        }

        .header::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 6px;
          background: linear-gradient(90deg, #f5c518, #e67e22, #ffd700, #e67e22, #f5c518);
          background-size: 300% 100%;
          animation: shimmerBar 2.5s linear infinite;
        }

        .header::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 2px;
          background: linear-gradient(90deg, transparent, #ffd700, transparent);
        }

        @keyframes shimmerBar {
          0% { background-position: 0% 0%; }
          100% { background-position: 300% 0%; }
        }

        .title {
          font-family: 'Righteous', cursive;
          font-size: 42px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 2px;
          margin-bottom: 6px;
          letter-spacing: -1px;
        }

        .title-kebab {
          color: #f5c518;
          text-shadow: 0 0 20px rgba(245, 197, 24, 0.6), 3px 3px 0 rgba(0,0,0,0.4);
        }

        .title-lingui {
          color: #e67e22;
          text-shadow: 0 0 20px rgba(230, 126, 34, 0.6), 3px 3px 0 rgba(0,0,0,0.4);
        }

        .subtitle {
          color: rgba(255, 255, 255, 0.75);
          font-size: 14px;
          font-weight: 700;
          letter-spacing: 0.5px;
          margin-bottom: 12px;
        }

        .tyrone-header-wrapper {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          margin-top: 6px;
        }

        .tyrone-mascot {
          width: 130px;
          height: 124px;
          object-fit: contain;
          flex-shrink: 0;
          animation: tyroneFloat 3s ease-in-out infinite;
          filter: drop-shadow(0 0 18px rgba(245, 197, 24, 0.7));
        }

        @keyframes tyroneFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-7px); }
        }

        .tyrone-bubble {
          background: linear-gradient(135deg, #1e2d5e, #162050);
          border: 2.5px solid #f5c518;
          border-radius: 18px 18px 18px 4px;
          padding: 10px 14px;
          font-size: 13px;
          font-weight: 900;
          color: #f5c518;
          max-width: 180px;
          line-height: 1.3;
          box-shadow: 0 3px 16px rgba(245, 197, 24, 0.3);
          position: relative;
          text-shadow: 0 0 8px rgba(245, 197, 24, 0.4);
        }

        .tabs {
          display: flex;
          gap: 8px;
          padding: 12px 12px;
          background: rgba(0, 0, 0, 0.3);
          backdrop-filter: blur(12px);
          border-bottom: 1px solid rgba(245, 197, 24, 0.2);
        }

        .tab {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 5px;
          padding: 12px 10px;
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(245, 197, 24, 0.2);
          border-radius: 14px;
          color: rgba(255, 255, 255, 0.7);
          font-size: 12px;
          font-weight: 800;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          touch-action: manipulation;
        }

        .tab:active {
          transform: scale(0.96);
        }

        .tab.active {
          background: linear-gradient(135deg, #f5c518, #e67e22);
          color: #1a1a2e;
          border-color: #f5c518;
          box-shadow: 0 4px 20px rgba(245, 197, 24, 0.5);
          transform: translateY(-2px);
          text-shadow: none;
        }

        .content {
          padding: 20px;
          max-width: 600px;
          margin: 0 auto;
        }

        /* Practice Tab */
        .practice-container {
          animation: slideIn 0.4s ease-out;
        }

        /* Category Selection */
        .category-select-container {
          animation: slideIn 0.4s ease-out;
          padding: 20px;
        }

        .category-select-title {
          font-size: 28px;
          font-weight: 900;
          color: white;
          text-align: center;
          margin-bottom: 8px;
          text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.2);
        }

        .category-select-subtitle {
          font-size: 16px;
          font-weight: 600;
          color: rgba(255, 255, 255, 0.9);
          text-align: center;
          margin-bottom: 24px;
        }

        .category-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
          gap: 16px;
          max-width: 800px;
          margin: 0 auto;
        }

        .category-select-card {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 24px 16px;
          background: white;
          border: none;
          border-radius: 20px;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
          min-height: 160px;
        }

        .category-select-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
        }

        .category-select-card:active {
          transform: scale(0.95);
        }

        .category-icon-large {
          font-size: 56px;
          margin-bottom: 12px;
          filter: drop-shadow(2px 2px 4px rgba(0, 0, 0, 0.1));
        }

        .category-name-large {
          font-size: 18px;
          font-weight: 800;
          color: #2d3436;
          text-align: center;
          margin-bottom: 6px;
        }

        .category-count {
          font-size: 13px;
          font-weight: 600;
          color: #636e72;
        }

        /* Practice Header with Back Button */
        .practice-header-with-back {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 16px;
        }

        .back-to-categories-btn {
          padding: 10px 16px;
          background: white;
          color: #1a4fa0;
          border: 2px solid #1a4fa0;
          border-radius: 12px;
          font-size: 14px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s;
        }

        .back-to-categories-btn:hover {
          background: #eaf0fb;
        }

        .back-to-categories-btn:active {
          transform: scale(0.97);
        }

        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .phrase-counter {
          text-align: center;
          color: white;
          font-size: 16px;
          font-weight: 700;
          margin-bottom: 4px;
          text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.2);
        }

        .practice-info-column {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
          margin-bottom: 16px;
        }

        .smart-mode-indicator {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 6px 12px;
          background: rgba(245, 197, 24, 0.15);
          backdrop-filter: blur(10px);
          border: 2px solid rgba(245, 197, 24, 0.4);
          border-radius: 20px;
          color: #f5c518;
          font-size: 12px;
          font-weight: 700;
        }

        .phrase-card-large {
          background: white;
          border-radius: 24px;
          padding: 32px 24px;
          box-shadow: 0 8px 32px rgba(26, 79, 160, 0.15), 0 0 0 1px rgba(26, 79, 160, 0.08);
          position: relative;
        }

        .phrase-category {
          position: absolute;
          top: 16px;
          right: 16px;
          background: #1a4fa0;
          color: white;
          padding: 6px 14px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .phrase-main {
          text-align: center;
          margin-bottom: 20px;
        }

        .phrase-spanish-large {
          font-size: 32px;
          font-weight: 800;
          color: #1a2e5e;
          margin-bottom: 12px;
          line-height: 1.2;
        }

        .phrase-pronunciation-large {
          font-size: 18px;
          color: #1a4fa0;
          font-weight: 700;
          font-style: italic;
          letter-spacing: 0.5px;
        }

        .phrase-english-large {
          text-align: center;
          font-size: 20px;
          color: #4a6080;
          font-weight: 600;
          margin-bottom: 24px;
        }

        .listen-btn {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          padding: 18px;
          background: white;
          color: #1a4fa0;
          border: 2.5px solid #1a4fa0;
          border-radius: 16px;
          font-size: 18px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s;
          box-shadow: 0 4px 16px rgba(26, 79, 160, 0.15);
          margin-bottom: 24px;
        }

        .listen-btn:active {
          transform: scale(0.97);
          background: #eaf0fb;
        }

        .recording-section {
          background: white;
          padding: 24px;
          border-radius: 16px;
          margin-bottom: 20px;
          border: 2px solid #e0e8f5;
          box-shadow: 0 4px 16px rgba(26, 79, 160, 0.08);
        }

        .recording-label {
          text-align: center;
          font-size: 16px;
          font-weight: 700;
          color: #1a2e5e;
          margin-bottom: 16px;
        }

        .record-btn {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          padding: 24px;
          background: #1a4fa0;
          color: white;
          border: none;
          border-radius: 16px;
          font-size: 20px;
          font-weight: 800;
          cursor: pointer;
          transition: all 0.3s;
          box-shadow: 0 6px 20px rgba(26, 79, 160, 0.35);
          position: relative;
          overflow: hidden;
        }

        .record-btn.recording {
          background: #0d3578;
          animation: pulse 1.5s infinite;
        }

        @keyframes pulse {
          0%, 100% { box-shadow: 0 6px 20px rgba(26, 79, 160, 0.35); }
          50% { box-shadow: 0 6px 36px rgba(26, 79, 160, 0.7); }
        }

        .recording-pulse {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 80px;
          height: 80px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.2);
          animation: ripple 1.5s infinite;
        }

        @keyframes ripple {
          0% { transform: translate(-50%, -50%) scale(1); opacity: 1; }
          100% { transform: translate(-50%, -50%) scale(2.5); opacity: 0; }
        }

        .playback-controls {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .playback-btn {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          padding: 20px;
          background: white;
          color: #1a4fa0;
          border: 2.5px solid #1a4fa0;
          border-radius: 16px;
          font-size: 18px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s;
          box-shadow: 0 4px 16px rgba(26, 79, 160, 0.1);
        }

        .playback-btn:active {
          transform: scale(0.98);
          background: #eaf0fb;
        }

        .playback-actions {
          display: flex;
          gap: 12px;
        }

        .retry-btn, .next-btn {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 14px;
          border-radius: 12px;
          font-size: 15px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s;
        }

        .retry-btn {
          background: white;
          color: #1a4fa0;
          border: 2px solid #d0ddf5;
        }

        .next-btn {
          background: #1a4fa0;
          color: white;
          border: none;
          box-shadow: 0 4px 12px rgba(26, 79, 160, 0.3);
        }

        .retry-btn:active, .next-btn:active {
          transform: scale(0.96);
        }

        .practice-count {
          text-align: center;
          color: #1a4fa0;
          font-size: 14px;
          font-weight: 700;
          margin-bottom: 16px;
        }

        .phrase-response-box {
          background: #eaf0fb;
          padding: 16px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          gap: 12px;
          border: 1px solid #d0ddf5;
        }

        .response-header {
          font-size: 13px;
          font-weight: 700;
          color: #1a4fa0;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          flex-shrink: 0;
        }

        .response-text {
          flex: 1;
          font-size: 16px;
          font-weight: 600;
          color: #1a2e5e;
        }

        .response-listen-btn {
          flex-shrink: 0;
          width: 36px;
          height: 36px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #48dbfb;
          color: white;
          border: none;
          border-radius: 50%;
          cursor: pointer;
          transition: all 0.2s;
        }

        .response-listen-btn:active {
          transform: scale(0.9);
        }

        .reveal-answer-btn {
          flex: 1;
          padding: 12px 16px;
          background: linear-gradient(135deg, #ffd93d 0%, #f6c23e 100%);
          color: #2d3436;
          border: 2px dashed #f39c12;
          border-radius: 10px;
          font-size: 15px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s;
        }

        .reveal-answer-btn:active {
          transform: scale(0.98);
          background: linear-gradient(135deg, #f6c23e 0%, #ffd93d 100%);
        }

        .response-revealed {
          flex: 1;
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .skip-phrase-btn {
          width: 100%;
          padding: 14px;
          background: rgba(102, 126, 234, 0.1);
          color: #667eea;
          border: 2px solid #667eea;
          border-radius: 12px;
          font-size: 15px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s;
          margin-top: 16px;
        }

        .skip-phrase-btn:active {
          transform: scale(0.98);
          background: rgba(102, 126, 234, 0.2);
        }

        /* Conversation Tab */
        .conversation-container {
          animation: slideIn 0.4s ease-out;
        }

        .scenarios-intro {
          text-align: center;
          color: white;
          margin-bottom: 24px;
        }

        .scenarios-intro h2 {
          font-size: 28px;
          font-weight: 800;
          margin-bottom: 8px;
          text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.2);
        }

        .scenarios-intro p {
          font-size: 16px;
          font-weight: 600;
        }

        .scenarios-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 16px;
        }

        .scenario-card {
          background: white;
          border: none;
          border-radius: 20px;
          padding: 24px 16px;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          text-align: center;
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
        }

        .scenario-card:active {
          transform: scale(0.95);
        }

        .scenario-emoji {
          font-size: 56px;
          margin-bottom: 12px;
          filter: drop-shadow(2px 2px 4px rgba(0, 0, 0, 0.1));
        }

        .scenario-title {
          font-size: 18px;
          font-weight: 800;
          color: #2d3436;
          margin-bottom: 8px;
        }

        .scenario-description {
          font-size: 13px;
          color: #636e72;
          font-weight: 600;
        }

        .conversation-active {
          background: white;
          border-radius: 24px;
          overflow: hidden;
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.15);
          display: flex;
          flex-direction: column;
          height: calc(100vh - 300px);
          max-height: 600px;
        }

        .conversation-header {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 20px;
          background: #f8f9fa;
          border-bottom: 2px solid #e9ecef;
        }

        .back-btn {
          background: #ff6b6b;
          color: white;
          border: none;
          padding: 10px 18px;
          border-radius: 12px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s;
        }

        .back-btn:active {
          transform: scale(0.95);
        }

        .conversation-title {
          font-size: 20px;
          font-weight: 800;
          color: #2d3436;
        }

        .conversation-messages {
          flex: 1;
          overflow-y: auto;
          padding: 20px;
          background: #f8f9fa;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .conversation-message {
          animation: messageSlide 0.3s ease-out;
        }

        @keyframes messageSlide {
          from {
            opacity: 0;
            transform: translateY(12px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .user-msg {
          align-self: flex-end;
          max-width: 80%;
        }

        .ai-msg {
          align-self: flex-start;
          max-width: 85%;
        }

        .user-voice-indicator {
          background: linear-gradient(135deg, #5f27cd, #341f97);
          color: white;
          padding: 16px 20px;
          border-radius: 20px;
          border-bottom-right-radius: 6px;
          display: flex;
          align-items: center;
          gap: 10px;
          font-weight: 700;
          box-shadow: 0 4px 12px rgba(95, 39, 205, 0.3);
        }

        .ai-response {
          background: white;
          padding: 18px 20px;
          border-radius: 20px;
          border-bottom-left-radius: 6px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
          display: flex;
          gap: 12px;
          align-items: flex-start;
        }

        .ai-text {
          flex: 1;
          font-size: 16px;
          line-height: 1.5;
          color: #2d3436;
          font-weight: 600;
        }

        .replay-btn {
          flex-shrink: 0;
          width: 36px;
          height: 36px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #48dbfb;
          color: white;
          border: none;
          border-radius: 50%;
          cursor: pointer;
          transition: all 0.2s;
        }

        .replay-btn:active {
          transform: scale(0.9);
        }

        .ai-thinking {
          background: white;
          padding: 16px 20px;
          border-radius: 20px;
          border-bottom-left-radius: 6px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
          display: flex;
          align-items: center;
          gap: 12px;
          color: #636e72;
          font-weight: 600;
        }

        .thinking-dots {
          display: flex;
          gap: 4px;
        }

        .thinking-dots span {
          width: 8px;
          height: 8px;
          background: #48dbfb;
          border-radius: 50%;
          animation: bounce 1.4s infinite;
        }

        .thinking-dots span:nth-child(2) {
          animation-delay: 0.2s;
        }

        .thinking-dots span:nth-child(3) {
          animation-delay: 0.4s;
        }

        @keyframes bounce {
          0%, 60%, 100% {
            transform: translateY(0);
          }
          30% {
            transform: translateY(-8px);
          }
        }

        .conversation-controls {
          padding: 20px;
          background: white;
          border-top: 2px solid #e9ecef;
        }

        .voice-btn {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          padding: 24px;
          background: linear-gradient(135deg, #ff6b6b, #ee5a6f);
          color: white;
          border: none;
          border-radius: 20px;
          font-size: 20px;
          font-weight: 800;
          cursor: pointer;
          transition: all 0.3s;
          box-shadow: 0 6px 20px rgba(255, 107, 107, 0.4);
          position: relative;
          overflow: hidden;
          margin-bottom: 12px;
        }

        .voice-btn:active {
          transform: scale(0.97);
        }

        .voice-btn.recording {
          background: linear-gradient(135deg, #eb3b5a, #fc5c65);
          animation: pulse 1.5s infinite;
        }

        .voice-btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .voice-pulse {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 100px;
          height: 100px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.3);
          animation: ripple 1.5s infinite;
        }

        .conversation-hint {
          text-align: center;
          color: #636e72;
          font-size: 14px;
          font-weight: 600;
        }

        /* Progress Tab */
        .progress-view {
          background: white;
          border-radius: 24px;
          padding: 28px 24px;
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.15);
          animation: slideIn 0.4s ease-out;
        }

        .progress-title {
          font-size: 28px;
          font-weight: 800;
          color: #2d3436;
          margin-bottom: 24px;
        }

        .progress-subtitle {
          font-size: 24px;
          font-weight: 800;
          color: #2d3436;
        }

        .progress-subview-header {
          display: flex;
          align-items: center;
          gap: 16px;
          margin-bottom: 24px;
        }

        .back-to-progress-btn {
          background: #ff6b6b;
          color: white;
          border: none;
          padding: 10px 18px;
          border-radius: 12px;
          font-weight: 700;
          font-size: 15px;
          cursor: pointer;
          transition: all 0.2s;
          flex-shrink: 0;
        }

        .back-to-progress-btn:active {
          transform: scale(0.95);
        }

        .progress-nav-buttons {
          display: flex;
          flex-direction: column;
          gap: 16px;
          margin-bottom: 24px;
        }

        .progress-nav-btn {
          display: flex;
          align-items: center;
          gap: 20px;
          padding: 24px;
          background: white;
          border: 3px solid transparent;
          border-radius: 20px;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
        }

        .progress-nav-btn:active {
          transform: scale(0.97);
        }

        .practice-count-btn {
          background: linear-gradient(135deg, #e8f5e9 0%, #c8e6c9 100%);
          border-color: #4caf50;
        }

        .practice-count-btn:hover {
          box-shadow: 0 6px 24px rgba(76, 175, 80, 0.3);
        }

        .vocabulary-btn {
          background: linear-gradient(135deg, #e3f2fd 0%, #bbdefb 100%);
          border-color: #2196f3;
        }

        .vocabulary-btn:hover {
          box-shadow: 0 6px 24px rgba(33, 150, 243, 0.3);
        }

        .nav-btn-icon {
          font-size: 48px;
          flex-shrink: 0;
          filter: drop-shadow(2px 2px 4px rgba(0, 0, 0, 0.1));
        }

        .nav-btn-text {
          flex: 1;
          text-align: left;
        }

        .nav-btn-title {
          font-size: 20px;
          font-weight: 800;
          color: #2d3436;
          margin-bottom: 4px;
        }

        .nav-btn-subtitle {
          font-size: 14px;
          color: #636e72;
          font-weight: 600;
          line-height: 1.4;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
          gap: 16px;
          margin-bottom: 28px;
        }

        .stat-card {
          background: linear-gradient(135deg, #ffeaa7, #fdcb6e);
          padding: 24px;
          border-radius: 16px;
          text-align: center;
          box-shadow: 0 4px 12px rgba(253, 203, 110, 0.3);
        }

        .stat-icon {
          font-size: 44px;
          margin-bottom: 8px;
          filter: drop-shadow(2px 2px 4px rgba(0, 0, 0, 0.1));
        }

        .stat-value {
          font-size: 32px;
          font-weight: 800;
          color: #2d3436;
          margin-bottom: 4px;
        }

        .stat-label {
          font-size: 13px;
          color: #2d3436;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .phrases-progress-list {
          margin-bottom: 24px;
        }

        .phrases-progress-list h3 {
          font-size: 18px;
          font-weight: 800;
          color: #2d3436;
          margin-bottom: 16px;
        }

        .phrase-progress-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 12px;
          background: #f8f9fa;
          border-radius: 12px;
          margin-bottom: 8px;
        }

        .phrase-progress-text {
          flex: 1;
        }

        .phrase-spanish-small {
          font-size: 15px;
          font-weight: 700;
          color: #2d3436;
          margin-bottom: 2px;
        }

        .phrase-english-small {
          font-size: 13px;
          color: #636e72;
          font-weight: 600;
        }

        .phrase-progress-count {
          font-size: 18px;
          font-weight: 800;
          color: #00b894;
          min-width: 40px;
          text-align: right;
        }

        /* Vocabulary Section */
        .vocabulary-section {
          /* No top margin needed since we have subtitle above */
        }

        .vocab-subtitle {
          font-size: 14px;
          color: #636e72;
          font-weight: 600;
          margin-bottom: 20px;
          text-align: center;
        }

        .vocab-card {
          background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%);
          border-radius: 16px;
          padding: 20px;
          margin-bottom: 16px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
        }

        .vocab-question {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 16px;
          background: white;
          border: 2px solid #48dbfb;
          border-radius: 12px;
          cursor: pointer;
          transition: all 0.2s;
          margin-bottom: 16px;
        }

        .vocab-question:active {
          transform: scale(0.98);
          background: #f0f9ff;
        }

        .vocab-q-text {
          flex: 1;
          text-align: left;
        }

        .vocab-q-spanish {
          font-size: 18px;
          font-weight: 800;
          color: #2d3436;
          margin-bottom: 4px;
        }

        .vocab-q-english {
          font-size: 14px;
          color: #636e72;
          font-weight: 600;
        }

        .vocab-icon {
          flex-shrink: 0;
          color: #48dbfb;
        }

        .vocab-responses {
          padding-left: 8px;
        }

        .vocab-response-label {
          font-size: 13px;
          font-weight: 700;
          color: #636e72;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-bottom: 10px;
        }

        .vocab-response-btn {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          padding: 12px 16px;
          background: rgba(255, 255, 255, 0.8);
          border: 1px solid #dfe6e9;
          border-radius: 10px;
          cursor: pointer;
          transition: all 0.2s;
          margin-bottom: 8px;
          font-size: 15px;
          font-weight: 700;
          color: #2d3436;
        }

        .vocab-response-btn:active {
          transform: scale(0.98);
          background: white;
          border-color: #00b894;
        }

        .vocab-response-btn svg {
          color: #00b894;
          flex-shrink: 0;
        }

        .reveal-responses-btn {
          width: 100%;
          padding: 16px;
          background: linear-gradient(135deg, #ffd93d 0%, #f6c23e 100%);
          color: #2d3436;
          border: 2px dashed #f39c12;
          border-radius: 10px;
          font-size: 16px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s;
          margin-bottom: 8px;
        }

        .reveal-responses-btn:active {
          transform: scale(0.98);
          background: linear-gradient(135deg, #f6c23e 0%, #ffd93d 100%);
        }

        .hide-responses-btn {
          width: 100%;
          padding: 12px;
          background: rgba(108, 117, 125, 0.1);
          color: #6c757d;
          border: 1px solid #dfe6e9;
          border-radius: 8px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
          margin-top: 4px;
        }

        .hide-responses-btn:active {
          transform: scale(0.98);
          background: rgba(108, 117, 125, 0.2);
        }

        /* Alphabet Section */
        .alphabet-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 20px;
        }

        .alphabet-card {
          background: white;
          border-radius: 20px;
          padding: 20px;
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
          transition: all 0.3s;
        }

        .alphabet-card:hover {
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
        }

        .alphabet-letter-btn {
          width: 100%;
          padding: 24px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border: none;
          border-radius: 16px;
          cursor: pointer;
          transition: all 0.3s;
          margin-bottom: 16px;
          position: relative;
          overflow: hidden;
        }

        .alphabet-letter-btn::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
          transition: left 0.5s;
        }

        .alphabet-letter-btn:hover::before {
          left: 100%;
        }

        .alphabet-letter-btn:active {
          transform: scale(0.97);
        }

        .alphabet-letter {
          font-size: 72px;
          font-weight: 900;
          color: white;
          text-shadow: 3px 3px 6px rgba(0, 0, 0, 0.3);
          margin-bottom: 8px;
          font-family: 'Righteous', cursive;
        }

        .alphabet-letter-name {
          font-size: 24px;
          font-weight: 700;
          color: rgba(255, 255, 255, 0.95);
          text-transform: lowercase;
          letter-spacing: 1px;
        }

        .reveal-alphabet-btn {
          width: 100%;
          padding: 18px;
          background: linear-gradient(135deg, #ffd93d 0%, #f6c23e 100%);
          color: #2d3436;
          border: 3px dashed #f39c12;
          border-radius: 14px;
          font-size: 17px;
          font-weight: 800;
          cursor: pointer;
          transition: all 0.3s;
        }

        .reveal-alphabet-btn:active {
          transform: scale(0.97);
          background: linear-gradient(135deg, #f6c23e 0%, #ffd93d 100%);
        }

        .alphabet-details {
          animation: revealDetails 0.4s ease-out;
        }

        @keyframes revealDetails {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .alphabet-pronunciation {
          background: linear-gradient(135deg, #e8f5e9 0%, #c8e6c9 100%);
          padding: 14px 18px;
          border-radius: 12px;
          margin-bottom: 12px;
          font-size: 16px;
          color: #2d3436;
          border-left: 4px solid #4caf50;
        }

        .alphabet-pronunciation strong {
          color: #2e7d32;
          font-weight: 800;
        }

        .alphabet-example-btn {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 16px 18px;
          background: linear-gradient(135deg, #fff3e0 0%, #ffe0b2 100%);
          border: 2px solid #ff9800;
          border-radius: 12px;
          cursor: pointer;
          transition: all 0.3s;
          margin-bottom: 12px;
        }

        .alphabet-example-btn:active {
          transform: scale(0.98);
          background: linear-gradient(135deg, #ffe0b2 0%, #fff3e0 100%);
        }

        .example-text {
          flex: 1;
          text-align: left;
        }

        .example-word {
          font-size: 18px;
          font-weight: 800;
          color: #2d3436;
          margin-bottom: 4px;
        }

        .example-pronunciation {
          font-size: 14px;
          font-weight: 600;
          color: #e65100;
          font-style: italic;
        }

        .alphabet-example-btn svg {
          color: #ff9800;
          flex-shrink: 0;
        }

        .hide-alphabet-btn {
          width: 100%;
          padding: 12px;
          background: rgba(108, 117, 125, 0.1);
          color: #6c757d;
          border: 1px solid #dfe6e9;
          border-radius: 10px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
        }

        .hide-alphabet-btn:active {
          transform: scale(0.98);
          background: rgba(108, 117, 125, 0.2);
        }

        .alphabet-btn {
          background: linear-gradient(135deg, #fff3e0 0%, #ffe0b2 100%);
          border-color: #ff9800;
        }

        .alphabet-btn:hover {
          box-shadow: 0 6px 24px rgba(255, 152, 0, 0.3);
        }

        /* Pronouns Section */
        .pronoun-section {
          margin-bottom: 32px;
        }

        .pronoun-section-title {
          font-size: 22px;
          font-weight: 800;
          color: #2d3436;
          margin-bottom: 16px;
          padding-left: 12px;
          border-left: 5px solid #667eea;
        }

        .pronouns-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
          gap: 16px;
        }

        .pronoun-card {
          background: white;
          border-radius: 16px;
          padding: 18px;
          box-shadow: 0 3px 12px rgba(0, 0, 0, 0.08);
          transition: all 0.3s;
        }

        .pronoun-card:hover {
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.12);
        }

        .pronoun-header-btn {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 16px;
          background: linear-gradient(135deg, #a29bfe 0%, #6c5ce7 100%);
          border: none;
          border-radius: 12px;
          cursor: pointer;
          transition: all 0.3s;
          margin-bottom: 12px;
        }

        .pronoun-header-btn:active {
          transform: scale(0.98);
        }

        .pronoun-spanish {
          flex: 1;
          text-align: left;
          font-size: 28px;
          font-weight: 900;
          color: white;
          font-family: 'Righteous', cursive;
        }

        .pronoun-english {
          flex: 2;
          text-align: left;
          font-size: 15px;
          font-weight: 600;
          color: rgba(255, 255, 255, 0.95);
        }

        .pronoun-icon {
          flex-shrink: 0;
          color: white;
        }

        .reveal-pronoun-btn {
          width: 100%;
          padding: 14px;
          background: linear-gradient(135deg, #ffeaa7 0%, #fdcb6e 100%);
          color: #2d3436;
          border: 2px dashed #e17055;
          border-radius: 10px;
          font-size: 15px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s;
        }

        .reveal-pronoun-btn:active {
          transform: scale(0.98);
          background: linear-gradient(135deg, #fdcb6e 0%, #ffeaa7 100%);
        }

        .pronoun-details {
          animation: revealDetails 0.3s ease-out;
        }

        .pronoun-pronunciation {
          background: linear-gradient(135deg, #dfe6e9 0%, #b2bec3 100%);
          padding: 12px 14px;
          border-radius: 10px;
          margin-bottom: 10px;
          font-size: 14px;
          color: #2d3436;
          border-left: 4px solid #636e72;
        }

        .pronoun-pronunciation strong {
          color: #2d3436;
          font-weight: 800;
        }

        .pronoun-example-btn {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 14px;
          background: linear-gradient(135deg, #74b9ff 0%, #0984e3 100%);
          border: none;
          border-radius: 10px;
          cursor: pointer;
          transition: all 0.3s;
          margin-bottom: 10px;
        }

        .pronoun-example-btn:active {
          transform: scale(0.98);
        }

        .pronoun-example-text {
          flex: 1;
          text-align: left;
        }

        .pronoun-example-spanish {
          font-size: 17px;
          font-weight: 800;
          color: white;
          margin-bottom: 4px;
        }

        .pronoun-example-english {
          font-size: 14px;
          font-weight: 600;
          color: rgba(255, 255, 255, 0.9);
          margin-bottom: 4px;
        }

        .pronoun-example-pronunciation {
          font-size: 12px;
          font-weight: 600;
          color: rgba(255, 255, 255, 0.75);
          font-style: italic;
        }

        .pronoun-example-btn svg {
          color: white;
          flex-shrink: 0;
        }

        .hide-pronoun-btn {
          width: 100%;
          padding: 10px;
          background: rgba(108, 117, 125, 0.1);
          color: #6c757d;
          border: 1px solid #dfe6e9;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
        }

        .hide-pronoun-btn:active {
          transform: scale(0.98);
          background: rgba(108, 117, 125, 0.2);
        }

        .pronouns-btn {
          background: linear-gradient(135deg, #e3e3ff 0%, #d5d5ff 100%);
          border-color: #6c5ce7;
        }

        .pronouns-btn:hover {
          box-shadow: 0 6px 24px rgba(108, 92, 231, 0.3);
        }

        /* Numbers Section */
        .number-section {
          margin-bottom: 32px;
        }

        .number-section-title {
          font-size: 22px;
          font-weight: 800;
          color: #2d3436;
          margin-bottom: 16px;
          padding-left: 12px;
          border-left: 5px solid #00b894;
        }

        .numbers-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
          gap: 14px;
        }

        .numbers-grid-large {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
          gap: 16px;
        }

        .number-card {
          background: white;
          border-radius: 14px;
          padding: 14px;
          box-shadow: 0 3px 10px rgba(0, 0, 0, 0.08);
          transition: all 0.3s;
        }

        .number-card:hover {
          box-shadow: 0 6px 18px rgba(0, 0, 0, 0.12);
          transform: translateY(-2px);
        }

        .number-header-btn {
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          padding: 16px 12px;
          background: linear-gradient(135deg, #00b894 0%, #00cec9 100%);
          border: none;
          border-radius: 12px;
          cursor: pointer;
          transition: all 0.3s;
          margin-bottom: 10px;
          position: relative;
          overflow: hidden;
        }

        .number-header-btn::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
          transition: left 0.5s;
        }

        .number-header-btn:hover::before {
          left: 100%;
        }

        .number-header-btn:active {
          transform: scale(0.97);
        }

        .number-digit {
          font-size: 42px;
          font-weight: 900;
          color: white;
          font-family: 'Righteous', cursive;
          text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.2);
        }

        .number-digit-large {
          font-size: 36px;
          font-weight: 900;
          color: white;
          font-family: 'Righteous', cursive;
          text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.2);
        }

        .number-spanish {
          font-size: 17px;
          font-weight: 700;
          color: rgba(255, 255, 255, 0.95);
          text-align: center;
        }

        .number-icon {
          color: white;
          margin-top: 4px;
        }

        .reveal-number-btn {
          width: 100%;
          padding: 12px;
          background: linear-gradient(135deg, #ffeaa7 0%, #fdcb6e 100%);
          color: #2d3436;
          border: 2px dashed #e17055;
          border-radius: 10px;
          font-size: 14px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s;
        }

        .reveal-number-btn:active {
          transform: scale(0.98);
          background: linear-gradient(135deg, #fdcb6e 0%, #ffeaa7 100%);
        }

        .number-details {
          animation: revealDetails 0.3s ease-out;
        }

        .number-pronunciation {
          background: linear-gradient(135deg, #dfe6e9 0%, #b2bec3 100%);
          padding: 10px 12px;
          border-radius: 8px;
          margin-bottom: 8px;
          font-size: 13px;
          color: #2d3436;
          border-left: 3px solid #636e72;
        }

        .number-pronunciation strong {
          color: #2d3436;
          font-weight: 800;
        }

        .number-example-btn {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 12px;
          background: linear-gradient(135deg, #81ecec 0%, #00cec9 100%);
          border: none;
          border-radius: 10px;
          cursor: pointer;
          transition: all 0.3s;
          margin-bottom: 8px;
        }

        .number-example-btn:active {
          transform: scale(0.98);
        }

        .number-example-text {
          flex: 1;
          text-align: left;
        }

        .number-example-spanish {
          font-size: 15px;
          font-weight: 800;
          color: #2d3436;
          margin-bottom: 3px;
        }

        .number-example-english {
          font-size: 13px;
          font-weight: 600;
          color: #636e72;
        }

        .number-example-btn svg {
          color: #00b894;
          flex-shrink: 0;
        }

        .hide-number-btn {
          width: 100%;
          padding: 8px;
          background: rgba(108, 117, 125, 0.1);
          color: #6c757d;
          border: 1px solid #dfe6e9;
          border-radius: 8px;
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
        }

        .hide-number-btn:active {
          transform: scale(0.98);
          background: rgba(108, 117, 125, 0.2);
        }

        .numbers-btn {
          background: linear-gradient(135deg, #d5f4e6 0%, #bfebd7 100%);
          border-color: #00b894;
        }

        .numbers-btn:hover {
          box-shadow: 0 6px 24px rgba(0, 184, 148, 0.3);
        }

        /* Verbs Section */
        .verb-section {
          margin-bottom: 32px;
        }

        .verb-section-title {
          font-size: 22px;
          font-weight: 800;
          color: #2d3436;
          margin-bottom: 16px;
          padding-left: 12px;
          border-left: 5px solid #e17055;
        }

        .verbs-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 18px;
        }

        .verb-card {
          background: white;
          border-radius: 16px;
          padding: 18px;
          box-shadow: 0 4px 14px rgba(0, 0, 0, 0.08);
          transition: all 0.3s;
        }

        .verb-card:hover {
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
          transform: translateY(-2px);
        }

        .verb-header-btn {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 18px;
          background: linear-gradient(135deg, #e17055 0%, #d63031 100%);
          border: none;
          border-radius: 14px;
          cursor: pointer;
          transition: all 0.3s;
          margin-bottom: 12px;
        }

        .verb-header-btn:active {
          transform: scale(0.98);
        }

        .verb-infinitive {
          flex: 1;
          text-align: left;
          font-size: 26px;
          font-weight: 900;
          color: white;
          font-family: 'Righteous', cursive;
        }

        .verb-english {
          flex: 1;
          text-align: left;
          font-size: 15px;
          font-weight: 600;
          color: rgba(255, 255, 255, 0.95);
        }

        .verb-icon {
          flex-shrink: 0;
          color: white;
        }

        .reveal-verb-btn {
          width: 100%;
          padding: 14px;
          background: linear-gradient(135deg, #ffeaa7 0%, #fdcb6e 100%);
          color: #2d3436;
          border: 2px dashed #e17055;
          border-radius: 12px;
          font-size: 15px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s;
        }

        .reveal-verb-btn:active {
          transform: scale(0.98);
          background: linear-gradient(135deg, #fdcb6e 0%, #ffeaa7 100%);
        }

        .verb-details {
          animation: revealDetails 0.3s ease-out;
        }

        .verb-pronunciation {
          background: linear-gradient(135deg, #fab1a0 0%, #ff7675 100%);
          padding: 12px 14px;
          border-radius: 10px;
          margin-bottom: 12px;
          font-size: 14px;
          color: white;
          border-left: 4px solid #d63031;
        }

        .verb-pronunciation strong {
          font-weight: 800;
        }

        .conjugation-table {
          background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
          padding: 16px;
          border-radius: 12px;
          margin-bottom: 12px;
          border: 2px solid #dee2e6;
        }

        .conjugation-row {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 8px;
        }

        .conjugation-row:last-child {
          margin-bottom: 0;
        }

        .pronoun-label {
          min-width: 80px;
          font-size: 14px;
          font-weight: 700;
          color: #495057;
        }

        .conjugation-btn {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 10px 14px;
          background: white;
          border: 2px solid #dee2e6;
          border-radius: 8px;
          font-size: 16px;
          font-weight: 700;
          color: #2d3436;
          cursor: pointer;
          transition: all 0.2s;
        }

        .conjugation-btn:hover {
          border-color: #e17055;
          background: #fff5f0;
        }

        .conjugation-btn:active {
          transform: scale(0.98);
        }

        .conjugation-btn svg {
          color: #e17055;
          flex-shrink: 0;
        }

        .verb-example-btn {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 14px;
          background: linear-gradient(135deg, #a29bfe 0%, #6c5ce7 100%);
          border: none;
          border-radius: 10px;
          cursor: pointer;
          transition: all 0.3s;
          margin-bottom: 10px;
        }

        .verb-example-btn:active {
          transform: scale(0.98);
        }

        .verb-example-text {
          flex: 1;
          text-align: left;
        }

        .verb-example-spanish {
          font-size: 16px;
          font-weight: 800;
          color: white;
          margin-bottom: 4px;
        }

        .verb-example-english {
          font-size: 14px;
          font-weight: 600;
          color: rgba(255, 255, 255, 0.9);
        }

        .verb-example-btn svg {
          color: white;
          flex-shrink: 0;
        }

        .hide-verb-btn {
          width: 100%;
          padding: 10px;
          background: rgba(108, 117, 125, 0.1);
          color: #6c757d;
          border: 1px solid #dfe6e9;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
        }

        .hide-verb-btn:active {
          transform: scale(0.98);
          background: rgba(108, 117, 125, 0.2);
        }

        .verbs-btn {
          background: linear-gradient(135deg, #ffeaa7 0%, #fdcb6e 100%);
          border-color: #e17055;
        }

        .verbs-btn:hover {
          box-shadow: 0 6px 24px rgba(225, 112, 85, 0.3);
        }

        /* Time Vocabulary Section */
        .time-section {
          margin-bottom: 32px;
        }

        .time-section-title {
          font-size: 22px;
          font-weight: 800;
          color: #2d3436;
          margin-bottom: 16px;
          padding-left: 12px;
          border-left: 5px solid #0984e3;
        }

        .time-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
          gap: 12px;
        }

        .time-grid-months {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
          gap: 12px;
        }

        .time-grid-seasons {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
          gap: 16px;
        }

        .time-card {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 16px;
          background: white;
          border: none;
          border-radius: 12px;
          cursor: pointer;
          transition: all 0.3s;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
          position: relative;
        }

        .time-card:active {
          transform: scale(0.97);
        }

        .day-card {
          background: linear-gradient(135deg, #74b9ff 0%, #0984e3 100%);
        }

        .day-card:hover {
          box-shadow: 0 4px 16px rgba(9, 132, 227, 0.3);
        }

        .month-card {
          background: linear-gradient(135deg, #a29bfe 0%, #6c5ce7 100%);
        }

        .month-card:hover {
          box-shadow: 0 4px 16px rgba(108, 92, 231, 0.3);
        }

        .time-spanish {
          font-size: 18px;
          font-weight: 800;
          color: white;
          margin-bottom: 4px;
        }

        .time-english {
          font-size: 14px;
          font-weight: 600;
          color: rgba(255, 255, 255, 0.9);
          margin-bottom: 6px;
        }

        .time-pronunciation {
          font-size: 12px;
          font-weight: 600;
          color: rgba(255, 255, 255, 0.75);
          font-style: italic;
        }

        .time-icon {
          position: absolute;
          top: 8px;
          right: 8px;
          color: rgba(255, 255, 255, 0.8);
        }

        .season-card {
          background: white;
          border-radius: 14px;
          padding: 16px;
          box-shadow: 0 3px 12px rgba(0, 0, 0, 0.08);
        }

        .season-header-btn {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 14px;
          background: linear-gradient(135deg, #55efc4 0%, #00b894 100%);
          border: none;
          border-radius: 10px;
          cursor: pointer;
          transition: all 0.3s;
          margin-bottom: 10px;
        }

        .season-header-btn:active {
          transform: scale(0.98);
        }

        .season-spanish {
          flex: 1;
          text-align: left;
          font-size: 22px;
          font-weight: 900;
          color: white;
          font-family: 'Righteous', cursive;
        }

        .season-english {
          flex: 1;
          text-align: left;
          font-size: 14px;
          font-weight: 600;
          color: rgba(255, 255, 255, 0.95);
        }

        .season-icon {
          color: white;
          flex-shrink: 0;
        }

        .season-example-btn {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 12px;
          background: linear-gradient(135deg, #dfe6e9 0%, #b2bec3 100%);
          border: none;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.2s;
        }

        .season-example-btn:active {
          transform: scale(0.98);
        }

        .season-example-text {
          flex: 1;
          text-align: left;
        }

        .season-example-spanish {
          font-size: 14px;
          font-weight: 700;
          color: #2d3436;
          margin-bottom: 3px;
        }

        .season-example-english {
          font-size: 12px;
          font-weight: 600;
          color: #636e72;
        }

        .season-example-btn svg {
          color: #00b894;
          flex-shrink: 0;
        }

        /* Questions Section */
        .questions-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .question-card {
          background: white;
          border-radius: 14px;
          padding: 16px;
          box-shadow: 0 3px 12px rgba(0, 0, 0, 0.08);
        }

        .question-btn {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 16px;
          background: linear-gradient(135deg, #fdcb6e 0%, #e17055 100%);
          border: none;
          border-radius: 12px;
          cursor: pointer;
          transition: all 0.3s;
          margin-bottom: 12px;
        }

        .question-btn:active {
          transform: scale(0.98);
        }

        .question-text {
          flex: 1;
          text-align: left;
        }

        .question-spanish {
          font-size: 18px;
          font-weight: 800;
          color: white;
          margin-bottom: 4px;
        }

        .question-english {
          font-size: 14px;
          font-weight: 600;
          color: rgba(255, 255, 255, 0.95);
          margin-bottom: 4px;
        }

        .question-pronunciation {
          font-size: 12px;
          font-weight: 600;
          color: rgba(255, 255, 255, 0.8);
          font-style: italic;
        }

        .question-icon {
          color: white;
          flex-shrink: 0;
        }

        .reveal-answer-btn-time {
          width: 100%;
          padding: 14px;
          background: linear-gradient(135deg, #ffeaa7 0%, #fdcb6e 100%);
          color: #2d3436;
          border: 2px dashed #e17055;
          border-radius: 10px;
          font-size: 15px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s;
        }

        .reveal-answer-btn-time:active {
          transform: scale(0.98);
        }

        .answer-revealed {
          animation: revealDetails 0.3s ease-out;
        }

        .answer-btn {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 14px;
          background: linear-gradient(135deg, #55efc4 0%, #00b894 100%);
          border: none;
          border-radius: 10px;
          cursor: pointer;
          transition: all 0.3s;
          margin-bottom: 8px;
        }

        .answer-btn:active {
          transform: scale(0.98);
        }

        .answer-text {
          flex: 1;
          text-align: left;
        }

        .answer-spanish {
          font-size: 16px;
          font-weight: 800;
          color: white;
          margin-bottom: 4px;
        }

        .answer-english {
          font-size: 14px;
          font-weight: 600;
          color: rgba(255, 255, 255, 0.95);
          margin-bottom: 3px;
        }

        .answer-pronunciation {
          font-size: 12px;
          font-weight: 600;
          color: rgba(255, 255, 255, 0.8);
          font-style: italic;
        }

        .answer-btn svg {
          color: white;
          flex-shrink: 0;
        }

        .hide-answer-btn {
          width: 100%;
          padding: 10px;
          background: rgba(108, 117, 125, 0.1);
          color: #6c757d;
          border: 1px solid #dfe6e9;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
        }

        .hide-answer-btn:active {
          transform: scale(0.98);
        }

        .time-btn {
          background: linear-gradient(135deg, #dfe6e9 0%, #b2bec3 100%);
          border-color: #0984e3;
        }

        .time-btn:hover {
          box-shadow: 0 6px 24px rgba(9, 132, 227, 0.3);
        }

        /* Food & Drinks Section */
        .food-section {
          margin-bottom: 32px;
        }

        .food-section-title {
          font-size: 22px;
          font-weight: 800;
          color: #2d3436;
          margin-bottom: 16px;
          padding-left: 12px;
          border-left: 5px solid #fd79a8;
        }

        .food-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
          gap: 12px;
        }

        .food-grid-meals {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
          gap: 12px;
        }

        .food-card {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 16px;
          background: white;
          border: none;
          border-radius: 12px;
          cursor: pointer;
          transition: all 0.3s;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
          position: relative;
        }

        .food-card:active {
          transform: scale(0.97);
        }

        .drink-card {
          background: linear-gradient(135deg, #74b9ff 0%, #0984e3 100%);
        }

        .drink-card:hover {
          box-shadow: 0 4px 16px rgba(9, 132, 227, 0.3);
        }

        .meal-card {
          background: linear-gradient(135deg, #ffeaa7 0%, #fdcb6e 100%);
        }

        .meal-card:hover {
          box-shadow: 0 4px 16px rgba(253, 203, 110, 0.3);
        }

        .food-item-card {
          background: linear-gradient(135deg, #fd79a8 0%, #e84393 100%);
        }

        .food-item-card:hover {
          box-shadow: 0 4px 16px rgba(253, 121, 168, 0.3);
        }

        .food-spanish {
          font-size: 18px;
          font-weight: 800;
          color: white;
          margin-bottom: 4px;
        }

        .food-english {
          font-size: 14px;
          font-weight: 600;
          color: rgba(255, 255, 255, 0.9);
          margin-bottom: 6px;
        }

        .food-pronunciation {
          font-size: 12px;
          font-weight: 600;
          color: rgba(255, 255, 255, 0.75);
          font-style: italic;
        }

        .food-icon {
          position: absolute;
          top: 8px;
          right: 8px;
          color: rgba(255, 255, 255, 0.8);
        }

        /* Ordering Section */
        .ordering-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .ordering-card {
          background: white;
          border-radius: 14px;
          padding: 16px;
          box-shadow: 0 3px 12px rgba(0, 0, 0, 0.08);
        }

        .ordering-question-btn {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 16px;
          background: linear-gradient(135deg, #ff7675 0%, #d63031 100%);
          border: none;
          border-radius: 12px;
          cursor: pointer;
          transition: all 0.3s;
          margin-bottom: 12px;
        }

        .ordering-question-btn:active {
          transform: scale(0.98);
        }

        .ordering-text {
          flex: 1;
          text-align: left;
        }

        .ordering-spanish {
          font-size: 18px;
          font-weight: 800;
          color: white;
          margin-bottom: 4px;
        }

        .ordering-english {
          font-size: 14px;
          font-weight: 600;
          color: rgba(255, 255, 255, 0.95);
          margin-bottom: 4px;
        }

        .ordering-pronunciation {
          font-size: 12px;
          font-weight: 600;
          color: rgba(255, 255, 255, 0.8);
          font-style: italic;
        }

        .ordering-icon {
          color: white;
          flex-shrink: 0;
        }

        .reveal-ordering-btn {
          width: 100%;
          padding: 14px;
          background: linear-gradient(135deg, #ffeaa7 0%, #fdcb6e 100%);
          color: #2d3436;
          border: 2px dashed #e17055;
          border-radius: 10px;
          font-size: 15px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s;
        }

        .reveal-ordering-btn:active {
          transform: scale(0.98);
        }

        .ordering-answer-revealed {
          animation: revealDetails 0.3s ease-out;
        }

        .ordering-answer-btn {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 14px;
          background: linear-gradient(135deg, #55efc4 0%, #00b894 100%);
          border: none;
          border-radius: 10px;
          cursor: pointer;
          transition: all 0.3s;
          margin-bottom: 8px;
        }

        .ordering-answer-btn:active {
          transform: scale(0.98);
        }

        .ordering-answer-text {
          flex: 1;
          text-align: left;
        }

        .ordering-answer-spanish {
          font-size: 16px;
          font-weight: 800;
          color: white;
          margin-bottom: 4px;
        }

        .ordering-answer-english {
          font-size: 14px;
          font-weight: 600;
          color: rgba(255, 255, 255, 0.95);
          margin-bottom: 3px;
        }

        .ordering-answer-pronunciation {
          font-size: 12px;
          font-weight: 600;
          color: rgba(255, 255, 255, 0.8);
          font-style: italic;
        }

        .ordering-answer-btn svg {
          color: white;
          flex-shrink: 0;
        }

        .hide-ordering-btn {
          width: 100%;
          padding: 10px;
          background: rgba(108, 117, 125, 0.1);
          color: #6c757d;
          border: 1px solid #dfe6e9;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
        }

        .hide-ordering-btn:active {
          transform: scale(0.98);
        }

        .food-btn {
          background: linear-gradient(135deg, #ffeef0 0%, #ffd7dc 100%);
          border-color: #fd79a8;
        }

        .food-btn:hover {
          box-shadow: 0 6px 24px rgba(253, 121, 168, 0.3);
        }

        /* Family & Relationships Section */
        .family-section {
          margin-bottom: 32px;
        }

        .family-section-title {
          font-size: 22px;
          font-weight: 800;
          color: #2d3436;
          margin-bottom: 16px;
          padding-left: 12px;
          border-left: 5px solid #a29bfe;
        }

        .family-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
          gap: 12px;
        }

        .family-member-card {
          background: white;
          border-radius: 12px;
          padding: 12px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
        }

        .family-main-btn {
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 14px;
          background: linear-gradient(135deg, #fab1a0 0%, #e17055 100%);
          border: none;
          border-radius: 10px;
          cursor: pointer;
          transition: all 0.3s;
          position: relative;
          margin-bottom: 8px;
        }

        .family-main-btn:active {
          transform: scale(0.97);
        }

        .family-alternate-btn {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 8px 12px;
          background: linear-gradient(135deg, #dfe6e9 0%, #b2bec3 100%);
          border: none;
          border-radius: 8px;
          font-size: 12px;
          font-weight: 600;
          color: #2d3436;
          cursor: pointer;
          transition: all 0.2s;
        }

        .family-alternate-btn:active {
          transform: scale(0.98);
        }

        .family-card {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 16px;
          background: white;
          border: none;
          border-radius: 12px;
          cursor: pointer;
          transition: all 0.3s;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
          position: relative;
        }

        .family-card:active {
          transform: scale(0.97);
        }

        .extended-card {
          background: linear-gradient(135deg, #81ecec 0%, #00cec9 100%);
        }

        .extended-card:hover {
          box-shadow: 0 4px 16px rgba(0, 206, 201, 0.3);
        }

        .relationship-card {
          background: linear-gradient(135deg, #a29bfe 0%, #6c5ce7 100%);
        }

        .relationship-card:hover {
          box-shadow: 0 4px 16px rgba(108, 92, 231, 0.3);
        }

        .family-spanish {
          font-size: 18px;
          font-weight: 800;
          color: white;
          margin-bottom: 4px;
        }

        .family-english {
          font-size: 14px;
          font-weight: 600;
          color: rgba(255, 255, 255, 0.9);
          margin-bottom: 6px;
        }

        .family-pronunciation {
          font-size: 12px;
          font-weight: 600;
          color: rgba(255, 255, 255, 0.75);
          font-style: italic;
        }

        .family-icon {
          position: absolute;
          top: 8px;
          right: 8px;
          color: rgba(255, 255, 255, 0.8);
        }

        /* Family Phrases */
        .family-phrases-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .family-phrase-card {
          background: white;
          border-radius: 14px;
          padding: 16px;
          box-shadow: 0 3px 12px rgba(0, 0, 0, 0.08);
        }

        .family-phrase-btn {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 16px;
          background: linear-gradient(135deg, #fab1a0 0%, #e17055 100%);
          border: none;
          border-radius: 12px;
          cursor: pointer;
          transition: all 0.3s;
          margin-bottom: 12px;
        }

        .family-phrase-btn:active {
          transform: scale(0.98);
        }

        .family-phrase-text {
          flex: 1;
          text-align: left;
        }

        .family-phrase-spanish {
          font-size: 18px;
          font-weight: 800;
          color: white;
          margin-bottom: 4px;
        }

        .family-phrase-english {
          font-size: 14px;
          font-weight: 600;
          color: rgba(255, 255, 255, 0.95);
          margin-bottom: 4px;
        }

        .family-phrase-pronunciation {
          font-size: 12px;
          font-weight: 600;
          color: rgba(255, 255, 255, 0.8);
          font-style: italic;
        }

        .family-phrase-icon {
          color: white;
          flex-shrink: 0;
        }

        .reveal-family-btn {
          width: 100%;
          padding: 14px;
          background: linear-gradient(135deg, #ffeaa7 0%, #fdcb6e 100%);
          color: #2d3436;
          border: 2px dashed #e17055;
          border-radius: 10px;
          font-size: 15px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s;
        }

        .reveal-family-btn:active {
          transform: scale(0.98);
        }

        .family-answer-revealed {
          animation: revealDetails 0.3s ease-out;
        }

        .family-answer-btn {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 14px;
          background: linear-gradient(135deg, #55efc4 0%, #00b894 100%);
          border: none;
          border-radius: 10px;
          cursor: pointer;
          transition: all 0.3s;
          margin-bottom: 8px;
        }

        .family-answer-btn:active {
          transform: scale(0.98);
        }

        .family-answer-text {
          flex: 1;
          text-align: left;
        }

        .family-answer-spanish {
          font-size: 16px;
          font-weight: 800;
          color: white;
          margin-bottom: 4px;
        }

        .family-answer-english {
          font-size: 14px;
          font-weight: 600;
          color: rgba(255, 255, 255, 0.95);
          margin-bottom: 3px;
        }

        .family-answer-pronunciation {
          font-size: 12px;
          font-weight: 600;
          color: rgba(255, 255, 255, 0.8);
          font-style: italic;
        }

        .family-answer-btn svg {
          color: white;
          flex-shrink: 0;
        }

        .hide-family-btn {
          width: 100%;
          padding: 10px;
          background: rgba(108, 117, 125, 0.1);
          color: #6c757d;
          border: 1px solid #dfe6e9;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
        }

        .hide-family-btn:active {
          transform: scale(0.98);
        }

        .family-btn {
          background: linear-gradient(135deg, #e8d4f8 0%, #d5bfea 100%);
          border-color: #a29bfe;
        }

        .family-btn:hover {
          box-shadow: 0 6px 24px rgba(162, 155, 254, 0.3);
        }

        /* Body Parts & Health Section */
        .body-section {
          margin-bottom: 32px;
        }

        .body-section-title {
          font-size: 22px;
          font-weight: 800;
          color: #2d3436;
          margin-bottom: 16px;
          padding-left: 12px;
          border-left: 5px solid #00cec9;
        }

        .body-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
          gap: 12px;
        }

        .body-card {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 16px;
          background: white;
          border: none;
          border-radius: 12px;
          cursor: pointer;
          transition: all 0.3s;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
          position: relative;
        }

        .body-card:active {
          transform: scale(0.97);
        }

        .head-card {
          background: linear-gradient(135deg, #74b9ff 0%, #0984e3 100%);
        }

        .head-card:hover {
          box-shadow: 0 4px 16px rgba(9, 132, 227, 0.3);
        }

        .torso-card {
          background: linear-gradient(135deg, #55efc4 0%, #00b894 100%);
        }

        .torso-card:hover {
          box-shadow: 0 4px 16px rgba(0, 184, 148, 0.3);
        }

        .limb-card {
          background: linear-gradient(135deg, #ffeaa7 0%, #fdcb6e 100%);
        }

        .limb-card:hover {
          box-shadow: 0 4px 16px rgba(253, 203, 110, 0.3);
        }

        .body-spanish {
          font-size: 18px;
          font-weight: 800;
          color: white;
          margin-bottom: 4px;
        }

        .body-english {
          font-size: 14px;
          font-weight: 600;
          color: rgba(255, 255, 255, 0.9);
          margin-bottom: 6px;
        }

        .body-pronunciation {
          font-size: 12px;
          font-weight: 600;
          color: rgba(255, 255, 255, 0.75);
          font-style: italic;
        }

        .body-icon {
          position: absolute;
          top: 8px;
          right: 8px;
          color: rgba(255, 255, 255, 0.8);
        }

        /* Health Phrases */
        .health-phrases-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .health-phrase-card {
          background: white;
          border-radius: 14px;
          padding: 16px;
          box-shadow: 0 3px 12px rgba(0, 0, 0, 0.08);
        }

        .health-phrase-btn {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 16px;
          background: linear-gradient(135deg, #ff7675 0%, #d63031 100%);
          border: none;
          border-radius: 12px;
          cursor: pointer;
          transition: all 0.3s;
          margin-bottom: 12px;
        }

        .health-phrase-btn:active {
          transform: scale(0.98);
        }

        .health-phrase-text {
          flex: 1;
          text-align: left;
        }

        .health-phrase-spanish {
          font-size: 18px;
          font-weight: 800;
          color: white;
          margin-bottom: 4px;
        }

        .health-phrase-english {
          font-size: 14px;
          font-weight: 600;
          color: rgba(255, 255, 255, 0.95);
          margin-bottom: 4px;
        }

        .health-phrase-pronunciation {
          font-size: 12px;
          font-weight: 600;
          color: rgba(255, 255, 255, 0.8);
          font-style: italic;
        }

        .health-phrase-icon {
          color: white;
          flex-shrink: 0;
        }

        .reveal-health-btn {
          width: 100%;
          padding: 14px;
          background: linear-gradient(135deg, #ffeaa7 0%, #fdcb6e 100%);
          color: #2d3436;
          border: 2px dashed #e17055;
          border-radius: 10px;
          font-size: 15px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s;
        }

        .reveal-health-btn:active {
          transform: scale(0.98);
        }

        .health-answer-revealed {
          animation: revealDetails 0.3s ease-out;
        }

        .health-answer-btn {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 14px;
          background: linear-gradient(135deg, #55efc4 0%, #00b894 100%);
          border: none;
          border-radius: 10px;
          cursor: pointer;
          transition: all 0.3s;
          margin-bottom: 8px;
        }

        .health-answer-btn:active {
          transform: scale(0.98);
        }

        .health-answer-text {
          flex: 1;
          text-align: left;
        }

        .health-answer-spanish {
          font-size: 16px;
          font-weight: 800;
          color: white;
          margin-bottom: 4px;
        }

        .health-answer-english {
          font-size: 14px;
          font-weight: 600;
          color: rgba(255, 255, 255, 0.95);
          margin-bottom: 3px;
        }

        .health-answer-pronunciation {
          font-size: 12px;
          font-weight: 600;
          color: rgba(255, 255, 255, 0.8);
          font-style: italic;
        }

        .health-answer-btn svg {
          color: white;
          flex-shrink: 0;
        }

        .hide-health-btn {
          width: 100%;
          padding: 10px;
          background: rgba(108, 117, 125, 0.1);
          color: #6c757d;
          border: 1px solid #dfe6e9;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
        }

        .hide-health-btn:active {
          transform: scale(0.98);
        }

        .body-btn {
          background: linear-gradient(135deg, #d4f4f7 0%, #b8eef2 100%);
          border-color: #00cec9;
        }

        .body-btn:hover {
          box-shadow: 0 6px 24px rgba(0, 206, 201, 0.3);
        }

        /* Colors Section */
        .colors-section {
          margin-bottom: 32px;
        }

        .colors-section-title {
          font-size: 22px;
          font-weight: 800;
          color: #2d3436;
          margin-bottom: 16px;
          padding-left: 12px;
          border-left: 5px solid #fd79a8;
        }

        .colors-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
          gap: 16px;
        }

        .color-card-wrapper {
          background: white;
          border-radius: 14px;
          padding: 14px;
          box-shadow: 0 3px 12px rgba(0, 0, 0, 0.08);
          transition: all 0.3s;
        }

        .color-card-wrapper:hover {
          box-shadow: 0 5px 18px rgba(0, 0, 0, 0.12);
          transform: translateY(-2px);
        }

        .color-swatch-btn {
          width: 100%;
          height: 100px;
          border: 3px solid #dfe6e9;
          border-radius: 12px;
          cursor: pointer;
          transition: all 0.3s;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 10px;
          position: relative;
          overflow: hidden;
        }

        .color-swatch-btn:active {
          transform: scale(0.97);
        }

        .color-swatch-icon {
          color: rgba(0, 0, 0, 0.3);
          filter: drop-shadow(0 0 2px rgba(255, 255, 255, 0.8));
        }

        .color-info {
          text-align: center;
          margin-bottom: 10px;
        }

        .color-name-spanish {
          font-size: 20px;
          font-weight: 800;
          color: #2d3436;
          margin-bottom: 3px;
        }

        .color-name-english {
          font-size: 14px;
          font-weight: 600;
          color: #636e72;
          margin-bottom: 4px;
        }

        .color-pronunciation {
          font-size: 12px;
          font-weight: 600;
          color: #95a5a6;
          font-style: italic;
        }

        .reveal-color-example-btn {
          width: 100%;
          padding: 10px;
          background: linear-gradient(135deg, #ffeaa7 0%, #fdcb6e 100%);
          color: #2d3436;
          border: 2px dashed #e17055;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s;
        }

        .reveal-color-example-btn:active {
          transform: scale(0.98);
        }

        .color-example-revealed {
          animation: revealDetails 0.3s ease-out;
        }

        .color-example-btn {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 10px;
          background: linear-gradient(135deg, #dfe6e9 0%, #b2bec3 100%);
          border: none;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.2s;
          margin-bottom: 6px;
        }

        .color-example-btn:active {
          transform: scale(0.98);
        }

        .color-example-text {
          flex: 1;
          text-align: left;
        }

        .color-example-spanish {
          font-size: 13px;
          font-weight: 700;
          color: #2d3436;
          margin-bottom: 2px;
        }

        .color-example-english {
          font-size: 11px;
          font-weight: 600;
          color: #636e72;
        }

        .color-example-btn svg {
          color: #636e72;
          flex-shrink: 0;
        }

        .hide-color-example-btn {
          width: 100%;
          padding: 6px;
          background: rgba(108, 117, 125, 0.1);
          color: #6c757d;
          border: 1px solid #dfe6e9;
          border-radius: 6px;
          font-size: 11px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
        }

        .hide-color-example-btn:active {
          transform: scale(0.98);
        }

        /* Shades */
        .shades-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
          gap: 12px;
        }

        .shade-card {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 16px;
          background: linear-gradient(135deg, #a29bfe 0%, #6c5ce7 100%);
          border: none;
          border-radius: 12px;
          cursor: pointer;
          transition: all 0.3s;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
          position: relative;
        }

        .shade-card:active {
          transform: scale(0.97);
        }

        .shade-spanish {
          font-size: 20px;
          font-weight: 800;
          color: white;
          margin-bottom: 4px;
        }

        .shade-english {
          font-size: 14px;
          font-weight: 600;
          color: rgba(255, 255, 255, 0.9);
          margin-bottom: 6px;
        }

        .shade-example {
          font-size: 13px;
          font-weight: 600;
          color: rgba(255, 255, 255, 0.8);
          font-style: italic;
        }

        .shade-icon {
          position: absolute;
          top: 10px;
          right: 10px;
          color: rgba(255, 255, 255, 0.8);
        }

        /* Color Phrases */
        .color-phrases-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .color-phrase-card {
          background: white;
          border-radius: 14px;
          padding: 16px;
          box-shadow: 0 3px 12px rgba(0, 0, 0, 0.08);
        }

        .color-phrase-btn {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 16px;
          background: linear-gradient(135deg, #fd79a8 0%, #e84393 100%);
          border: none;
          border-radius: 12px;
          cursor: pointer;
          transition: all 0.3s;
          margin-bottom: 12px;
        }

        .color-phrase-btn:active {
          transform: scale(0.98);
        }

        .color-phrase-text {
          flex: 1;
          text-align: left;
        }

        .color-phrase-spanish {
          font-size: 18px;
          font-weight: 800;
          color: white;
          margin-bottom: 4px;
        }

        .color-phrase-english {
          font-size: 14px;
          font-weight: 600;
          color: rgba(255, 255, 255, 0.95);
          margin-bottom: 4px;
        }

        .color-phrase-pronunciation {
          font-size: 12px;
          font-weight: 600;
          color: rgba(255, 255, 255, 0.8);
          font-style: italic;
        }

        .color-phrase-icon {
          color: white;
          flex-shrink: 0;
        }

        .reveal-color-phrase-btn {
          width: 100%;
          padding: 14px;
          background: linear-gradient(135deg, #ffeaa7 0%, #fdcb6e 100%);
          color: #2d3436;
          border: 2px dashed #e17055;
          border-radius: 10px;
          font-size: 15px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s;
        }

        .reveal-color-phrase-btn:active {
          transform: scale(0.98);
        }

        .color-phrase-answer-revealed {
          animation: revealDetails 0.3s ease-out;
        }

        .color-phrase-answer-btn {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 14px;
          background: linear-gradient(135deg, #55efc4 0%, #00b894 100%);
          border: none;
          border-radius: 10px;
          cursor: pointer;
          transition: all 0.3s;
          margin-bottom: 8px;
        }

        .color-phrase-answer-btn:active {
          transform: scale(0.98);
        }

        .color-phrase-answer-text {
          flex: 1;
          text-align: left;
        }

        .color-phrase-answer-spanish {
          font-size: 16px;
          font-weight: 800;
          color: white;
          margin-bottom: 4px;
        }

        .color-phrase-answer-english {
          font-size: 14px;
          font-weight: 600;
          color: rgba(255, 255, 255, 0.95);
          margin-bottom: 3px;
        }

        .color-phrase-answer-pronunciation {
          font-size: 12px;
          font-weight: 600;
          color: rgba(255, 255, 255, 0.8);
          font-style: italic;
        }

        .color-phrase-answer-btn svg {
          color: white;
          flex-shrink: 0;
        }

        .hide-color-phrase-btn {
          width: 100%;
          padding: 10px;
          background: rgba(108, 117, 125, 0.1);
          color: #6c757d;
          border: 1px solid #dfe6e9;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
        }

        .hide-color-phrase-btn:active {
          transform: scale(0.98);
        }

        .colors-btn {
          background: linear-gradient(135deg, #ffeaa7 0%, #fdcb6e 100%);
          border-color: #fd79a8;
        }

        .colors-btn:hover {
          box-shadow: 0 6px 24px rgba(253, 121, 168, 0.3);
        }

        /* Achievements Section */
        .achievements-container {
          padding: 20px;
          animation: slideIn 0.4s ease-out;
        }

        .achievements-header {
          text-align: center;
          margin-bottom: 24px;
        }

        .achievements-title {
          font-size: 32px;
          font-weight: 900;
          color: white;
          margin-bottom: 16px;
          text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.2);
        }

        .achievements-stats-summary {
          display: flex;
          justify-content: center;
          gap: 16px;
          margin-bottom: 20px;
        }

        .stat-bubble {
          background: rgba(255, 255, 255, 0.2);
          backdrop-filter: blur(10px);
          padding: 12px 24px;
          border-radius: 50px;
          border: 2px solid rgba(255, 255, 255, 0.3);
        }

        .stat-value {
          font-size: 24px;
          font-weight: 900;
          color: white;
          text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.2);
        }

        .stat-label {
          font-size: 12px;
          font-weight: 600;
          color: rgba(255, 255, 255, 0.9);
          margin-top: 2px;
        }

        .achievements-stats {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
          gap: 12px;
          margin-bottom: 24px;
        }

        .stat-card {
          background: white;
          border-radius: 16px;
          padding: 16px;
          display: flex;
          align-items: center;
          gap: 12px;
          box-shadow: 0 3px 12px rgba(0, 0, 0, 0.1);
          transition: all 0.3s;
        }

        .stat-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);
        }

        .stat-icon {
          font-size: 36px;
        }

        .stat-info {
          flex: 1;
        }

        .stat-number {
          font-size: 24px;
          font-weight: 900;
          color: #2d3436;
          line-height: 1;
        }

        .stat-text {
          font-size: 13px;
          font-weight: 600;
          color: #636e72;
          margin-top: 4px;
        }

        .achievements-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 16px;
        }

        .achievement-card {
          background: white;
          border-radius: 16px;
          padding: 20px;
          display: flex;
          align-items: flex-start;
          gap: 16px;
          box-shadow: 0 3px 12px rgba(0, 0, 0, 0.08);
          transition: all 0.3s;
        }

        .achievement-card.unlocked {
          transform: scale(1);
        }

        .achievement-card.unlocked:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
        }

        .achievement-card.locked {
          opacity: 0.6;
        }

        .achievement-icon {
          font-size: 48px;
          flex-shrink: 0;
          transition: all 0.3s;
        }

        .achievement-card.unlocked:hover .achievement-icon {
          transform: scale(1.1) rotate(5deg);
        }

        .achievement-content {
          flex: 1;
        }

        .achievement-title {
          font-size: 18px;
          font-weight: 800;
          color: #2d3436;
          margin-bottom: 6px;
        }

        .achievement-description {
          font-size: 14px;
          font-weight: 600;
          color: #636e72;
          line-height: 1.4;
          margin-bottom: 8px;
        }

        .achievement-unlocked-badge {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          padding: 4px 10px;
          background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);
          color: white;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 700;
          box-shadow: 0 2px 8px rgba(67, 233, 123, 0.3);
        }

        .reset-progress-btn {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 16px;
          background: #fee;
          color: #d63031;
          border: 2px solid #d63031;
          border-radius: 16px;
          font-size: 16px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s;
        }

        .reset-progress-btn:active {
          transform: scale(0.98);
        }

        /* Mobile optimizations */
        @media (max-width: 480px) {
          .title {
            font-size: 32px;
          }

          .phrase-spanish-large {
            font-size: 26px;
          }

          .scenarios-grid {
            grid-template-columns: 1fr;
          }

          .scenario-emoji {
            font-size: 64px;
          }
        }

        /* Accessibility */
        @media (prefers-reduced-motion: reduce) {
          * {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>
    </div>
  );
};

export default SpanishLearningApp;
