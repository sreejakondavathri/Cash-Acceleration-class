import { Component } from "react";
import styles from "./LoadingSkeleton.module.css";

export default class LoadingSkeleton extends Component {
  render() {
    return (
      <div className={styles.container}>
        {[1, 2, 3, 4, 5].map((item) => (
          <div key={item} className={styles.row}></div>
        ))}
      </div>
    );
  }
}