import PropTypes from 'prop-types';

import { Input, Form, Segment } from 'semantic-ui-react';

const SearchBar = ({ value, setValue, handleSubmit }) => (
  <Segment>
    <Form onSubmit={() => {
      // pas besoin de event.preventDefault ici, semantic-ui-react l'a géré pour nous

      handleSubmit();
    }}
    >
      <Form.Field>
        <Input
          iconPosition="left"
          icon="search"
          placeholder="Rechercher..."
          value={value}
          onChange={(event) => {
            // console.log(event.target.value);
            setValue(event.target.value);
          }}
        />
      </Form.Field>
    </Form>
  </Segment>
);

SearchBar.propTypes = {
  value: PropTypes.string.isRequired,
  setValue: PropTypes.func.isRequired,
  handleSubmit: PropTypes.func.isRequired,
};

export default SearchBar;
