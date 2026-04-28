import React, { useState, useEffect } from 'react';

export default function CardFichaTecnica({ ficha, onAtualizar }) {
  const [traducoes, setTraducoes] = useState({});

  const traduzirTexto = async (texto, campo) => {
    if (!texto) return '';
    try {
      const response = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(texto)}&langpair=en|pt`);
      const data = await response.json();
      return data.responseData?.translatedText || texto;
    } catch (error) {
      console.error('Erro ao traduzir:', error);
      return texto;
    }
  };

  useEffect(() => {
    const carregarTraducoes = async () => {
      console.log('Iniciando tradução para:', ficha.name);
      const novasTraducoes = {};
      novasTraducoes.descricao = await traduzirTexto(ficha.description, 'descricao');
      novasTraducoes.temperamento = await traduzirTexto(ficha.temperament, 'temperamento');
      novasTraducoes.origem = await traduzirTexto(ficha.origin, 'origem');
      console.log('Traduções concluídas:', novasTraducoes);
      setTraducoes(novasTraducoes);
    };
    carregarTraducoes();
  }, [ficha]);

  const racaPortugues = racasValidas[ficha.name] || ficha.name;

  return (
    <div className="card-ficha">
      <h3>{racaPortugues}</h3>
      <p><strong>Descrição:</strong> {traducoes.descricao || 'Traduzindo...'}</p>
      <p><strong>Temperamento:</strong> {traducoes.temperamento || 'Traduzindo...'}</p>
      <p><strong>Origem:</strong> {traducoes.origem || 'Traduzindo...'}</p>
      <p><strong>Peso:</strong> {ficha.weight?.metric} kg</p>
      <p><strong>Expectativa de Vida:</strong> {ficha.life_span} anos</p>
      <p><strong>Nível de Energia:</strong> {ficha.energy_level}/5</p>
      <p><strong>Afinidade com Crianças:</strong> {ficha.child_friendly}/5</p>
      <p><strong>Afinidade com Cães:</strong> {ficha.dog_friendly}/5</p>
      <button className="btn-adotar" onClick={onAtualizar}>Atualizar Informações</button>
    </div>
  );
}

const racasValidas = {
  'Persian': 'Persa',
  'Maine Coon': 'Maine Coon',
  'Siamese': 'Siamês',
  'Bengal': 'Bengal',
  'British Shorthair': 'British Shorthair',
  'Ragdoll': 'Ragdoll',
  'Sphynx': 'Sphynx',
  'Russian Blue': 'Russian Blue',
  'Abyssinian': 'Abissínio',
  'Scottish Fold': 'Scottish Fold',
  'Birman': 'Birman',
  'Oriental Shorthair': 'Oriental Shorthair',
  'Manx': 'Manx',
  'Norwegian Forest Cat': 'Norueguês da Floresta',
  'Devon Rex': 'Devon Rex',
  'American Shorthair': 'American Shorthair',
  'Egyptian Mau': 'Mau Egípcio',
  'Burmese': 'Birmanês',
  'Tonkinese': 'Tonquinês',
  'Balinese': 'Balinese',
  'Himalayan': 'Himalaio',
  'Somali': 'Somali',
  'Ocicat': 'Ocicat',
  'Chartreux': 'Chartreux',
  'Japanese Bobtail': 'Bobtail Japonês',
  'Turkish Angora': 'Angorá Turco',
  'Turkish Van': 'Van Turco',
  'Singapura': 'Singapura',
  'Korat': 'Korat',
  'LaPerm': 'LaPerm',
  'Selkirk Rex': 'Selkirk Rex',
  'American Bobtail': 'Bobtail Americano',
  'Bombay': 'Bombay',
  'Exotic Shorthair': 'Exótico de Pelo Curto',
  'Munchkin': 'Munchkin',
  'Pixie-bob': 'Pixie-bob',
  'Tonkinese': 'Tonquinês',
  'York Chocolate': 'York Chocolate',
  'Aegean': 'Egeu',
  'American Curl': 'American Curl',
  'American Wirehair': 'American Wirehair',
  'Arabian Mau': 'Mau Árabe',
  'Asian': 'Asiático',
  'Australian Mist': 'Mist Australiano',
  'Bambino': 'Bambino',
  'Bengal': 'Bengal',
  'Burmilla': 'Burmilla',
  'California Spangled': 'California Spangled',
  'Chantilly-Tiffany': 'Chantilly-Tiffany',
  'Colorpoint Shorthair': 'Pelo Curto Colorpoint',
  'Cornish Rex': 'Cornish Rex',
  'Cymric': 'Cymric',
  'Donskoy': 'Donskoy',
  'Dragon Li': 'Dragão Li',
  'European Shorthair': 'Europeu de Pelo Curto',
  'Foldex': 'Foldex',
  'German Rex': 'Rex Alemão',
  'Havana Brown': 'Havana Brown',
  'Highlander': 'Highlander',
  'Javanese': 'Javanês',
  'Khao Manee': 'Khao Manee',
  'Kurilian Bobtail': 'Bobtail Kuriliano',
  'Lambkin': 'Lambkin',
  'Lykoi': 'Lykoi',
  'Maine Coon': 'Maine Coon',
  'Minuet': 'Minuet',
  'Mojave Spotted': 'Mojave Spotted',
  'Nebelung': 'Nebelung',
  'Ojos Azules': 'Ojos Azules',
  'Peterbald': 'Peterbald',
  'Ragamuffin': 'Ragamuffin',
  'Savannah': 'Savannah',
  'Siberian': 'Siberiano',
  'Snowshoe': 'Snowshoe',
  'Sokoke': 'Sokoke',
  'Suphalak': 'Suphalak',
  'Thai': 'Tailandês',
  'Tibetan': 'Tibetano',
  'Toyger': 'Toyger',
  'Ukrainian Levkoy': 'Levkoy Ucraniano',
  'Wila Krungthep': 'Wila Krungthep',
  'Yakutian': 'Yakutian',
};