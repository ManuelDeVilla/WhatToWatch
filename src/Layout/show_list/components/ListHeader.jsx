import Select from 'react-select';
import Searchbar from '../../../components/search_bar/Searchbar.jsx';
import { selectCustomStyle } from '../../../utils/designs.js';
import styles from '../css/ShowLists.module.css';
import { PLACEHOLDER_MAP, SHOW_TYPE, LIST_TYPE, GENRE_OPTIONS } from '../../../utils/variables.js';

export default function ListHeader({stateSetters, type, filter_data}) {
  const {
    handleFilterChange,
    handleSearchChange
  } = stateSetters;

  const genreValue = GENRE_OPTIONS.find((value) => value.value === filter_data.genre);
  const listTypeValue = LIST_TYPE.find((value) => value.value === filter_data.list_type);
  const showTypeValue = SHOW_TYPE.find((value) => value.value === filter_data.show_type);

  const textPlaceholder = PLACEHOLDER_MAP[filter_data.show_type] || '';

  return (
    <section className={ styles.listHeader }>
      <div className={ styles.headerTextContent }>
        <h1>WhatToWatch</h1>
        <p>{`Explore amazing ${textPlaceholder} around the world.`}</p>
      </div>
      <div className={ styles.inputContainer }>
        <Searchbar
          handleSearchChange={handleSearchChange}
          textPlaceholder={textPlaceholder} 
        />

        {
          type != 'person' &&
          <>
            <Select
              onChange={(option) => handleFilterChange('genre', option)}
              styles={selectCustomStyle}
              options={GENRE_OPTIONS}
              value={genreValue}
            />
            <Select
              onChange={(option) => handleFilterChange('list_type', option)}
              styles={selectCustomStyle}
              options={LIST_TYPE}
              value={listTypeValue}
            />
            <Select
              onChange={(option) => handleFilterChange('show_type', option)}
              styles={selectCustomStyle}
              options={SHOW_TYPE}
              value={showTypeValue}
            />
          </>
        }
      </div>
    </section>
  )
}
