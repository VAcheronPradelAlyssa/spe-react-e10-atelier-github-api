import PropTypes from 'prop-types';

// on importe le composant Message, mais on lui donne un autre nom pour son
// utilisation dans ce fichier
import { Message as MessageSemantic } from 'semantic-ui-react';

const Message = ({ nbResults }) => (
  <MessageSemantic>
    {nbResults} résultats
  </MessageSemantic>
);

Message.propTypes = {
  nbResults: PropTypes.number.isRequired,
};

export default Message;
