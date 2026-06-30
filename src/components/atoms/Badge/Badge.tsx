import {Component} from "react";
import styles from "./Badge.module.css";

interface Props {
  label: string;
}

export default class Badge extends Component<Props> {
  render() {
    return (
      <span className={styles.badge}>
        {this.props.label}
      </span>
    );
  }
}