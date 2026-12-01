import SearchIcon from '/src/assets/icons/search.svg?react';
import styles from './css/Searchbar.module.css';

export default function searchbar({handleSearchChange, textPlaceholder}) {

  return (
    <div className={ styles.searchbar }>
      <input onChange={(e) => handleSearchChange(e)} type="text" placeholder={`Search ${textPlaceholder}...`} />
      <SearchIcon />
    </div>
  )
}
