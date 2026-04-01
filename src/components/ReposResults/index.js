import PropTypes from 'prop-types';

import { Card } from 'semantic-ui-react';

import Repo from './Repo';

const ReposResults = ({ results }) => (
  <Card.Group itemsPerRow={3}>
    {results.map((item) => (
      <Repo
        key={item.id}
        {...item}
      />
    ))}
  </Card.Group>
);

ReposResults.propTypes = {
  results: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
    }).isRequired,
  ).isRequired,
};

/*
validateur si on n'a pas de sous-composant
results: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      name: PropTypes.string.isRequired,
      owner: PropTypes.shape({
        login: PropTypes.string.isRequired,
        avatar_url: PropTypes.string.isRequired,
      }).isRequired,
    }).isRequired,
  ).isRequired,
*/

export default ReposResults;
