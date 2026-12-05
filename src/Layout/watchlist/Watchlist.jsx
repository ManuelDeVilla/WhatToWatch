import styles from "./css/Watchlist.module.css";

import SearchBar from "../../components/search_bar/Searchbar";
import SectionHeader from '../../components/section_header/SectionHeader';
import Form from "../../components/pop_ups/form/Form";

import AddIcon from '../../assets/icons/add.svg?react';

export default function Watchlist() {

  return (
    <div className={`pageContainer ${styles.compContainer}`}>
      <section className={styles.header}>
        <div className={styles.sectionHeader}>
          <SectionHeader title={"Discover other User's Watchgroups"} />
        </div>
        <div className={styles.interactionContainer}>
          <SearchBar
            textPlaceholder={"watchgroup title, author"}
          />
          <button className={styles.createBtn}>
            <AddIcon />
            Create Group
          </button>
          <Form />
        </div>    
      </section>

      <section className={styles.body}>
        <div className={styles.groupCard}>
          <h3 className={styles.cardHeader}>My Watchgroup</h3>
          <p className={styles.cardDesc}>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Iusto odio ut est similique vel delectus nam, unde itaque quae, et enim reprehenderit perferendis sequi. Officiis eaque velit iste ipsum adipisci?
          Voluptates aliquid dolores vitae vel saepe tempore. Doloremque odio assumenda reprehenderit, incidunt similique a officiis, aperiam deleniti obcaecati ratione et sapiente. Quos ad debitis earum, temporibus labore ab reprehenderit saepe.
          Doloribus sunt aperiam laborum, voluptate debitis, ex eligendi pariatur beatae provident non mollitia assumenda dicta nesciunt! Eius, at in illum maiores alias, ad nam nihil perferendis, asperiores vero vel cum.</p>
          <ul className={styles.cardFooter}>
            <li>x Shows</li>
            <li>&#183;</li>
            <li>Created by x</li>
          </ul>
        </div>

        <div className={styles.groupCard}>
          <h3 className={styles.cardHeader}>My Watchgroup</h3>
          <p className={styles.cardDesc}>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Iusto odio ut est similique vel delectus nam, unde itaque quae, et enim reprehenderit perferendis sequi. Officiis eaque velit iste ipsum adipisci?
          Voluptates aliquid dolores vitae vel saepe tempore. Doloremque odio assumenda reprehenderit, incidunt similique a officiis, aperiam deleniti obcaecati ratione et sapiente. Quos ad debitis earum, temporibus labore ab reprehenderit saepe.
          Doloribus sunt aperiam laborum, voluptate debitis, ex eligendi pariatur beatae provident non mollitia assumenda dicta nesciunt! Eius, at in illum maiores alias, ad nam nihil perferendis, asperiores vero vel cum.</p>
          <ul className={styles.cardFooter}>
            <li>x Shows</li>
            <li>&#183;</li>
            <li>Created by x</li>
          </ul>
        </div>

        <div className={styles.groupCard}>
          <h3 className={styles.cardHeader}>My Watchgroup</h3>
          <p className={styles.cardDesc}>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Iusto odio ut est similique vel delectus nam, unde itaque quae, et enim reprehenderit perferendis sequi. Officiis eaque velit iste ipsum adipisci?
          Voluptates aliquid dolores vitae vel saepe tempore. Doloremque odio assumenda reprehenderit, incidunt similique a officiis, aperiam deleniti obcaecati ratione et sapiente. Quos ad debitis earum, temporibus labore ab reprehenderit saepe.
          Doloribus sunt aperiam laborum, voluptate debitis, ex eligendi pariatur beatae provident non mollitia assumenda dicta nesciunt! Eius, at in illum maiores alias, ad nam nihil perferendis, asperiores vero vel cum.</p>
          <ul className={styles.cardFooter}>
            <li>x Shows</li>
            <li>&#183;</li>
            <li>Created by x</li>
          </ul>
        </div>
      </section>
    </div>
  )
}