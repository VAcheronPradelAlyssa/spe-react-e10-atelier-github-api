// == Import
import { useState, useEffect } from 'react';
import axios from 'axios';
import { Dimmer, Loader } from 'semantic-ui-react';

import './styles.scss';

// import du fichier CSS de semantic-ui => pas besoin de le faire dans d'autres fichiers
import 'semantic-ui-css/semantic.min.css';

import SearchBar from 'src/components/SearchBar';
import Message from 'src/components/Message';
import ReposResults from 'src/components/ReposResults';

/*
Objectif : afficher un loader en attendant la réponse de l'API
x stocker un booléen dans le state : initialement false
x un loader à afficher (semantic-ui-react)
x affichage conditionnel du loader en fonction du state
x changer la valeur à true quand on envoie la requête
x changer la valeur à false quand on reçoit la réponse (finally)
*/

/*
quand on utilise une image locale (stockée dans src), il faut l'importer pour que
Webpack puisse la traiter et la rendre disponible dans le dossier dist.
Webpack lui donnera un autre nom (éviter des problèmes de cache si on modifie l'image)
*/
import logo from 'src/assets/images/logo-github.png';

// == Composant
const App = () => {
  // valeur de l'input de recherche
  const [search, setSearch] = useState('');

  // repositories à afficher
  const [results, setResults] = useState([]);

  // nombre de résultats
  const [nbResults, setNbResults] = useState(0);

  // indique s'il faut afficher le loader
  const [loading, setLoading] = useState(false);

  /*
  une fonction qui a pour seul rôle d'en appeler une autre avec les mêmes paramètres
  n'est pas forcément => on pourrait utiliser directement la deuxième fonction
  */
  // const updateSearch = (newValue) => {
  //   setSearch(newValue);
  // };

  // rechercher les repositories depuis l'API
  const searchRepos = () => {
    // console.log(`on va envoyer la requête pour : ${search}`);

    // on déclenche l'affichage du loader
    setLoading(true);

    axios.get(`https://api.github.com/search/repositories?q=${search}`)
      .then((response) => {
        // console.log(response);

        // console.log(response.data.items);

        // on modifie les infos dans le state
        setResults(response.data.items);
        setNbResults(response.data.total_count);
      })
      .catch((error) => {
        console.log(error);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  /* useEffect (hook d'effet) : permet d'appliquer un effet, de faire un traitement
  à un moment précis de la vie du composant (sorte d'équivalent de componentDidMount/
  componentDidUpdate/componentWillUpdate)
  Deux paramètres :
    - une callback dans laquelle on place le traitement
    - (facultatif) le paramétrage des moments d'application de l'effet
       - si pas indiqué : l'effet est exécuté après chaque rendu du composant
        (équivalent de cDM + cDU) => boucle infinie si le traitement
        provoque un changement de state
       - si [] : l'effet est exécuté seulement après le premier rendu du composant
        (équivalent de cDM)
       - si tableau non vide : effet exécuté après le premier rendu, et pour les
       rendus suivants il sera appliqué seulement si l'une des dépendances du tableau
       a changé de valeur
       => les dépendances c'est ce qui peut provoquer l'application de l'effet sur
       les rendus autres que le rendu initial (donc si tableau vide, rien ne peut
        relancer l'effet)
  */
  useEffect(
    () => {
      console.log('application de l\'effet du titre');

      // on change le titre de l'onglet
      document.title = `Github search - ${search}`;
    },
    // on veut appliquer l'effet seulement quand les résultats de recherche changent
    [results],
  );

  // ce qui provoque un nouveau rendu d'un composant, c'est un changement de ses
  // props ou de son state
  console.log('rendu du composant App');

  return (
    <div className="app">
      <header className="logo-github">
        <img src={logo} alt="" />
      </header>
      <SearchBar value={search} setValue={setSearch} handleSubmit={searchRepos} />
      <Message nbResults={nbResults} />
      <ReposResults results={results} />

      {loading && (
        <Dimmer active>
          <Loader />
        </Dimmer>
      )}
    </div>
  );
};

// == Export
export default App;
