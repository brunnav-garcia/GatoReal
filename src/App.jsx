import { useState, useEffect } from 'react';
import CardGato from './componentes/cardgato.jsx';
import CardFichaTecnica from './componentes/cardfichatecnica.jsx';
import './index.css';

const nomesGatos = [
  'Mingau',
  'Xaulin',
  'Luna',
  'Nina',
  'Bolinha',
  'Godofredo',
  'Neco',
  'Milu',
  'Arigato',
  'Zóio',
];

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

export default function App() {
  const [gatos, setGatos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [fichaTecnica, setFichaTecnica] = useState(null);

  const buscarFichaTecnica = () => {
    fetch('https://api.thecatapi.com/v1/breeds')
      .then((res) => res.json())
      .then((breeds) => {
        if (Array.isArray(breeds) && breeds.length > 0) {
          const randomBreed = breeds[Math.floor(Math.random() * breeds.length)];
          setFichaTecnica(randomBreed);
        }
      })
      .catch((err) => console.error('Erro ao buscar ficha técnica:', err));
  };

  useEffect(() => {
    fetch('https://api.thecatapi.com/v1/images/search?limit=4&has_breeds=1')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setGatos(
            data.map((gato, index) => {
              const racaApi = gato.breeds && gato.breeds.length > 0 ? gato.breeds[0].name : null;
              const racaValida = racasValidas[racaApi] || 'SRD (sem raça definida)';
              return {
                id: gato.id || `cat-${index}`,
                url: gato.url || gato.image?.url,
                nome: nomesGatos[index] || `Gato ${index + 1}`,
                raca: racaValida,
              };
            })
          );
        } else {
          setGatos([]);
        }
      })
      .catch((err) => {
        console.error('Erro ao buscar gatos:', err);
        setGatos([]);
      })
      .finally(() => setLoading(false));
      
    buscarFichaTecnica();
  }, []);

  return (
    <>
      <header className="header">
        <div className="logo"><h1>GatoReal</h1></div>
        <nav>
          <a href="#inicio">Início</a>
          <a href="#doacao">Doação</a>
          <a href="#contato">Contato</a>
        </nav>
      </header>

      <main>
        <section id="inicio" className="section">
          <h2>Bem-vindo ao GatoReal</h2>
          <p>Não é você quem escolhe o gato, ele escolhe você!</p>
        </section>

        <section id="doacao" className="container-gatos">
          {loading ? (
            <p>Carregando amiguinhos...</p>
          ) : (
            gatos.map((gato) => (
              <CardGato
                key={gato.id}
                imagem={gato.url}
                nome={gato.nome}
              />
            ))
          )}
        </section>

        <section id="ficha-tecnica" className="section">
          <h2>Saiba mais sobre os miaumigos</h2>
          {fichaTecnica ? (
            <CardFichaTecnica ficha={fichaTecnica} onAtualizar={buscarFichaTecnica} />
          ) : (
            <p>Carregando ficha técnica...</p>
          )}
        </section>

        <section id="contato" className="contato">
          <h3>Entre em contato</h3>
          <p>Telefone: (21) 4002-8922</p>
          <p>E-mail: adotegatoreal@gmail.com</p>
        </section>
      </main>
    </>
  );
}