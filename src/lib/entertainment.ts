export type EntertainmentItem = {
  name: string;
  japanese: string;
  description: string;
  example?: string;
  url: string;
};

export type EntertainmentCategory = {
  id: "musica" | "pantalla" | "videojuegos" | "libros";
  title: string;
  japanese: string;
  introduction: string;
  items: EntertainmentItem[];
};

export const entertainmentCategories: EntertainmentCategory[] = [
  {
    id: "musica", title: "Música", japanese: "音楽",
    introduction: "Las letras acercan el japonés a las emociones: vocabulario, expresiones y pronunciación a través del pop, el rock y las bandas sonoras.",
    items: [
      { name: "Hikaru Utada", japanese: "宇多田ヒカル", description: "Una voz emblemática del pop japonés, con letras íntimas y canciones para cine y videojuegos.", example: "First Love", url: "https://www.utadahikaru.jp/" },
      { name: "Kenshi Yonezu", japanese: "米津玄師", description: "Pop y rock con imágenes poéticas; sus canciones también forman parte de series y películas.", example: "Lemon", url: "https://reissuerecords.net/" },
      { name: "YOASOBI", japanese: "ヨアソビ", description: "El dúo convierte relatos en canciones: un encuentro entre literatura, música y animación.", example: "アイドル · Idol", url: "https://www.yoasobi-music.jp/" },
      { name: "Aimer", japanese: "エメ", description: "Una voz singular entre baladas y rock, conocida también por sus temas para anime.", example: "残響散歌 · Zankyō Sanka", url: "https://www.aimer-web.jp/" },
    ],
  },
  {
    id: "pantalla", title: "Animación / Películas / J-Drama", japanese: "アニメ・映画・ドラマ",
    introduction: "El anime, el cine y las series japonesas dan contexto a las palabras: conversaciones, gestos y distintas formas de hablar. El lenguaje de ficción no siempre coincide con el cotidiano.",
    items: [
      { name: "Naruto", japanese: "ナルト", description: "Amistad y perseverancia en un mundo ninja. Diálogos expresivos y vocabulario de acción.", url: "https://naruto-official.com/" },
      { name: "One Piece", japanese: "ワンピース", description: "Una aventura de piratas con humor, compañerismo y una gran variedad de personajes y voces.", url: "https://one-piece.com/" },
      { name: "Demon Slayer", japanese: "鬼滅の刃", description: "Fantasía ambientada en la era Taishō: vínculos familiares, fórmulas de cortesía y lenguaje dramático.", url: "https://kimetsu.com/" },
      { name: "Your Name", japanese: "君の名は。", description: "La película de Makoto Shinkai combina conversaciones juveniles, vida cotidiana y tradiciones japonesas.", url: "https://www.kiminona.com/" },
    ],
  },
  {
    id: "videojuegos", title: "Videojuegos", japanese: "ゲーム",
    introduction: "Historias, menús y conversaciones permiten leer japonés a tu ritmo. Las opciones de idioma y las ayudas de lectura dependen del título y de su edición.",
    items: [
      { name: "Pokémon", japanese: "ポケットモンスター", description: "Criaturas, objetos y aventuras: un universo familiar para descubrir vocabulario y conversaciones breves.", url: "https://www.pokemon.co.jp/" },
      { name: "Animal Crossing: New Horizons", japanese: "あつまれ どうぶつの森", description: "Vida en una isla, vecinos y pequeños encargos: palabras sobre naturaleza, hogar y actividades cotidianas.", url: "https://www.nintendo.com/jp/switch/acbaa/" },
      { name: "The Legend of Zelda: Breath of the Wild", japanese: "ゼルダの伝説 ブレス オブ ザ ワイルド", description: "Exploración y aventuras con descripciones de objetos, instrucciones y relatos del mundo de Hyrule.", url: "https://www.nintendo.com/jp/zelda/botw/" },
      { name: "Persona 5 Royal", japanese: "ペルソナ５ ザ・ロイヤル", description: "Un juego de rol con abundantes diálogos, vida escolar y relaciones sociales en un Tokio ficticio.", url: "https://p5r.jp/" },
    ],
  },
  {
    id: "libros", title: "Libros / Literatura", japanese: "本・文学",
    introduction: "La edición japonesa abarca mucho más que manga: narrativa, estudio, guías y libros especializados para leer sobre lo que más te interesa.",
    items: [
      { name: "Novelas y novelas ligeras", japanese: "小説・ライトノベル", description: "Narrativa de todos los géneros, incluidas historias vinculadas a manga y anime. Un espacio para descubrir estilos y voces.", url: "https://www.kadokawa.co.jp/" },
      { name: "Libros académicos", japanese: "学術書・参考書", description: "Manuales, libros de texto y obras de investigación para profundizar en la lengua y en otras disciplinas.", url: "https://www.utp.or.jp/" },
      { name: "Guías de videojuegos", japanese: "ゲーム攻略本", description: "Mapas, estrategias y explicaciones de sistemas de juego: lectura práctica con vocabulario especializado.", url: "https://www.kadokawa.co.jp/" },
      { name: "Libros sobre temas diversos", japanese: "実用書・専門書", description: "Cocina, viajes, arte, historia o ciencia: lecturas para conectar tus aficiones con el japonés.", url: "https://www.shogakukan.co.jp/" },
    ],
  },
];